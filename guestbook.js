(() => {
  const form = document.getElementById("guestbook-form");
  const formStatus = document.getElementById("guestbook-form-status");
  const listStatus = document.getElementById("guestbook-list-status");
  const commentsList = document.getElementById("guestbook-comments");

  if (!form || !formStatus || !listStatus || !commentsList) {
    throw new Error("Faltan elementos requeridos para el libro de visitas.");
  }

  const renderComments = (comments) => {
    commentsList.replaceChildren();

    if (comments.length === 0) {
      listStatus.textContent = "Todavía no hay mensajes. ¡Deja el primero!";
      return;
    }

    for (const comment of comments) {
      const item = document.createElement("li");
      item.className = "guestbook-entry";

      const heading = document.createElement("h3");
      heading.textContent = comment.name;

      const date = document.createElement("time");
      date.dateTime = comment.created_at;
      const parsedDate = new Date(`${comment.created_at.replace(" ", "T")}Z`);
      date.textContent = Number.isNaN(parsedDate.getTime())
        ? comment.created_at
        : new Intl.DateTimeFormat("es", {
            dateStyle: "medium",
            timeStyle: "short",
          }).format(parsedDate);

      const message = document.createElement("p");
      message.textContent = comment.message;

      item.append(heading, date, message);
      commentsList.append(item);
    }

    listStatus.textContent = `mostrando ${comments.length} mensaje${comments.length === 1 ? "" : "s"}`;
  };

  const loadComments = async () => {
    try {
      const response = await fetch("/api/guestbook");
      if (!response.ok) {
        throw new Error(`El libro de visitas respondió ${response.status}.`);
      }

      const { comments } = await response.json();
      if (!Array.isArray(comments)) {
        throw new Error("El libro de visitas devolvió una respuesta inválida.");
      }
      renderComments(comments);
    } catch (error) {
      console.error("No se pudieron cargar los mensajes del libro de visitas.", error);
      listStatus.textContent = "No se pudieron cargar los mensajes. Inténtalo de nuevo más tarde.";
    }
  };

  loadComments();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    if (!(submitButton instanceof HTMLButtonElement)) {
      throw new Error("No se encontró el botón para firmar el libro.");
    }

    submitButton.disabled = true;
    formStatus.textContent = "guardando tu mensaje...";

    try {
      const formData = new FormData(form);
      const response = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          message: formData.get("message"),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || `El libro de visitas respondió ${response.status}.`);
      }

      form.reset();
      formStatus.textContent = "¡gracias por dejar tu mensaje!";
      await loadComments();
    } catch (error) {
      console.error("No se pudo guardar el mensaje del libro de visitas.", error);
      formStatus.textContent = "No se pudo guardar tu mensaje. Inténtalo de nuevo.";
    } finally {
      submitButton.disabled = false;
    }
  });
})();
