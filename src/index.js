const jsonResponse = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store" },
  });

const methodNotAllowed = (allowed) =>
  new Response(JSON.stringify({ error: "Método no permitido." }), {
    status: 405,
    headers: {
      Allow: allowed,
      "Cache-Control": "no-store",
      "Content-Type": "application/json",
    },
  });

async function handleVisits(env) {
  const result = await env.DB.prepare(
    "UPDATE site_stats SET visits = visits + 1 WHERE id = 1 RETURNING visits",
  ).first();

  if (!result) throw new Error("No existe la fila del contador en D1.");

  return jsonResponse({ visits: result.visits });
}

async function handleGuestbookGet(env) {
  const { results } = await env.DB.prepare(
    `SELECT id, name, message, created_at
     FROM guestbook_comments
     ORDER BY id DESC
     LIMIT 100`,
  ).all();

  return jsonResponse({ comments: results });
}

async function handleGuestbookPost(request, env) {
  let data;
  try {
    data = await request.json();
  } catch {
    return jsonResponse({ error: "El cuerpo debe ser JSON válido." }, 400);
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return jsonResponse({ error: "El cuerpo debe contener un nombre y un mensaje." }, 400);
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (!name || name.length > 40) {
    return jsonResponse(
      { error: "El nombre es obligatorio y debe tener hasta 40 caracteres." },
      400,
    );
  }

  if (!message || message.length > 1000) {
    return jsonResponse(
      { error: "El mensaje es obligatorio y debe tener hasta 1000 caracteres." },
      400,
    );
  }

  const result = await env.DB.prepare(
    `INSERT INTO guestbook_comments (name, message)
     VALUES (?, ?)`,
  )
    .bind(name, message)
    .run();

  const comment = await env.DB.prepare(
    `SELECT id, name, message, created_at
     FROM guestbook_comments
     WHERE id = ?`,
  )
    .bind(result.meta.last_row_id)
    .first();

  if (!comment) throw new Error("No se pudo recuperar el comentario guardado.");

  return jsonResponse({ comment }, 201);
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/visits") {
      if (request.method !== "POST") return methodNotAllowed("POST");
      return handleVisits(env);
    }

    if (pathname === "/api/guestbook") {
      if (request.method === "GET") return handleGuestbookGet(env);
      if (request.method === "POST") return handleGuestbookPost(request, env);
      return methodNotAllowed("GET, POST");
    }

    if (pathname.startsWith("/api/")) {
      return jsonResponse({ error: "Ruta API no encontrada." }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
