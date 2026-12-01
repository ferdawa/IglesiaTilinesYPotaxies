(() => {
  const cabecera = document.getElementById("cabecera");
  const menu = document.getElementById("menu");
  const decoracion = document.getElementById("decoracion");
  const spriteStrip = document.getElementById("sprite-strip");
  const backButton = document.getElementById("back-button");

  if (!cabecera || !menu || !decoracion || !spriteStrip || !backButton) {
    throw new Error("Faltan contenedores requeridos para el diseño del sitio.");
  }

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const links = [
    ["index.html", "Religión", true],
    ["sobre-la-iglesia.html", "sobre la iglesia Bv"],
    ["clipazos.html", "Clipazos"],
    ["miembros.html", "Miembros"],
    ["recuerdos.html", "Recuerdos"],
  ];

  const rows = links
    .map(([href, label, flashing]) => {
      const activeClass = href === currentPage ? ' class="destacado"' : "";
      const link = `<a href="${href}"${activeClass}>${label}</a>`;
      const content = flashing
        ? `<img class="new-gif" src="gifs/th_flashing_tilin.gif" width="28" height="11" alt="flashing new!" />${link}<img class="new-gif" src="gifs/th_flashing_tilin.gif" width="28" height="11" alt="flashing new!" />`
        : link;
      return `<li>${content}</li>`;
    })
    .join("");

  cabecera.innerHTML = `
    <img class="header-beluga" src="gifs/luce.gif" alt="" />
    <h1 class="site-title">tilines y potaxies</h1>
    <p class="header-real">real</p>
    <div id="marquee"><marquee behavior="alternate">iglesia!!!!</marquee></div>
  `;

  menu.innerHTML = `<ul>${rows}</ul>`;
  backButton.insertAdjacentHTML(
    "afterbegin",
    '<img src="gifs/wayneback.gif" alt="ir atras" />',
  );

  const spriteSet = `
    <div class="sprite-set">
      <img src="gifs/beluga.gif" alt="" />
      <img src="gifs/th_flashing_tilin.gif" alt="" />
      <img src="gifs/beluga_ugly.gif" alt="" />
      <img src="gifs/th_flashing_tilin.gif" alt="" />
      <img src="gifs/beluga_glow.gif" alt="" />
      <img src="gifs/cross.gif" alt="" />
    </div>
  `;
  spriteStrip.innerHTML = `<div class="sprite-track">${spriteSet}${spriteSet}</div>`;

  decoracion.innerHTML = `
    <section class="lateral decor-box" aria-labelledby="buttons-title">
      <span class="etiqueta" id="buttons-title">botones</span>
      <div class="decor-content">
        <div class="marco button-placeholder"><!-- AGREGAR GIF AQUÍ --></div>
        <div class="marco button-placeholder"><!-- AGREGAR GIF AQUÍ --></div>
        <a class="blinkie guestbook-link" href="#libro-de-visitas">libro<br />de visitas</a>
      </div>
    </section>
    <section class="lateral decor-box" aria-labelledby="updates-title">
      <span class="etiqueta" id="updates-title">actualizaciones</span>
      <div class="decor-content scroll">
        <ul class="updates-list">
          <li><time datetime="2026-11-30">30/11/2026</time>: rediseño del sitio</li>
        </ul>
      </div>
    </section>
    <section class="lateral decor-box" aria-labelledby="pending-title">
      <span class="etiqueta" id="pending-title">pendientes</span>
      <div class="decor-content">
        <ul class="pending-list">
          <li><del>agregar decoración</del></li>
          <li><del>ordenar las páginas</del></li>
        </ul>
      </div>
    </section>
    <section class="lateral decor-box stickers-box" aria-labelledby="stickers-title">
      <span class="etiqueta" id="stickers-title">stickers</span>
      <div class="sticker-tray">
        <div class="sticker" aria-label="Espacio para sticker"><!-- AGREGAR GIF AQUÍ --></div>
        <div class="sticker" aria-label="Espacio para sticker"><!-- AGREGAR GIF AQUÍ --></div>
      </div>
    </section>
    <button class="deco crt-button" id="crt-button" type="button" aria-pressed="false">CRT: apagado</button>
  `;

  backButton.addEventListener("click", () => {
    if (window.history.length > 1) window.history.back();
    else window.location.href = "index.html";
  });

  const crtButton = document.getElementById("crt-button");
  if (!crtButton) throw new Error("No se pudo crear el control CRT.");

  const setCrt = (enabled) => {
    document.body.classList.toggle("crt", enabled);
    crtButton.setAttribute("aria-pressed", String(enabled));
    crtButton.textContent = `CRT: ${enabled ? "encendido" : "apagado"}`;
    window.localStorage.setItem("iglesia-crt", String(enabled));
  };

  setCrt(window.localStorage.getItem("iglesia-crt") === "true");
  crtButton.addEventListener("click", () => {
    setCrt(!document.body.classList.contains("crt"));
  });

  document.querySelectorAll(".sticker").forEach((sticker) => {
    let startX = 0;
    let startY = 0;
    let offsetX = 0;
    let offsetY = 0;

    sticker.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      startX = event.clientX;
      startY = event.clientY;
      offsetX = Number.parseFloat(sticker.dataset.x || "0");
      offsetY = Number.parseFloat(sticker.dataset.y || "0");
      sticker.setPointerCapture(event.pointerId);
    });

    sticker.addEventListener("pointermove", (event) => {
      if (!sticker.hasPointerCapture(event.pointerId)) return;
      const x = offsetX + event.clientX - startX;
      const y = offsetY + event.clientY - startY;
      sticker.dataset.x = String(x);
      sticker.dataset.y = String(y);
      sticker.style.setProperty("--drag-x", `${x}px`);
      sticker.style.setProperty("--drag-y", `${y}px`);
    });
  });
})();
