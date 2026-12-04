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

  spriteStrip.innerHTML = `
    <div class="sprite-track">
      <div class="sprite-set">
        <img src="gifs/beluga.gif" alt="" />
        <img src="gifs/th_flashing_tilin.gif" alt="" />
        <img src="gifs/beluga_ugly.gif" alt="" />
        <img src="gifs/th_flashing_tilin.gif" alt="" />
        <img src="gifs/beluga_glow.gif" alt="" />
        <img src="gifs/cross.gif" alt="" />
      </div>
    </div>
  `;
  decoracion.innerHTML = `
    <section class="lateral decor-box" aria-labelledby="buttons-title">
      <span class="etiqueta" id="buttons-title">botones</span>
      <div class="decor-content">
        <div class="marco button-placeholder"><!-- AGREGAR GIF AQUÍ --></div>
        <div class="marco button-placeholder"><!-- AGREGAR GIF AQUÍ --></div>
        <a class="blinkie guestbook-link" href="#libro-de-visitas">libro<br />de visitas</a>
      </div>
    </section>
    <section class="lateral decor-box" aria-labelledby="placeholder-one-title">
      <span class="etiqueta" id="placeholder-one-title">placeholder</span>
      <div class="decor-content placeholder-content">próximamente</div>
    </section>
    <section class="lateral decor-box" aria-labelledby="visits-title">
      <span class="etiqueta" id="visits-title">visitas</span>
      <div class="decor-content visit-counter">
        <span id="visits-counter" aria-live="polite"></span>
        <small>en este navegador</small>
      </div>
    </section>
    <section class="lateral decor-box" aria-label="Espacio para contenido futuro">
      <span class="etiqueta">placeholder</span>
      <div class="decor-content placeholder-content">próximamente</div>
    </section>
    <button class="deco crt-button" id="crt-button" type="button" aria-pressed="false">CRT: apagado</button>
  `;

  const visitsCounter = document.getElementById("visits-counter");
  if (!visitsCounter) throw new Error("No se pudo crear el contador de visitas.");

  const previousVisits = Number(window.localStorage.getItem("iglesia-visits"));
  const visits =
    Number.isSafeInteger(previousVisits) && previousVisits >= 0
      ? previousVisits + 1
      : 1;
  window.localStorage.setItem("iglesia-visits", String(visits));
  visitsCounter.textContent = String(visits);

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
})();
