(() => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const links = [
    ["index.html", "mrrp meow nya"],
    ["sobre-la-iglesia.html", "sobre la iglesia Bv"],
    ["clipazos.html", "clipazos"],
    ["miembros.html", "Miembros"],
    ["iglesia.html", "Religión", true],
  ];

  const rows = links
    .map(([href, label, flashing]) => {
      const activeClass = href === currentPage ? ' class="destacado"' : "";
      const link = `<a href="${href}"${activeClass}>${label}</a>`;
      const content = flashing
        ? `<img src="gifs/th_flashing_tilin.gif" width="28" height="11" alt="flashing new!" />${link}<img src="gifs/th_flashing_tilin.gif" width="28" height="11" alt="flashing new!" />`
        : link;
      return `<tr><td>${content}</td></tr>`;
    })
    .join("");

  document.body.insertAdjacentHTML(
    "afterbegin",
    `<div id="sidebar">
      <div id="header">IGLESIA</div>
      <img alt width="300" height="220" src="gifs/beluga.gif" />
      <br />
      real
      <br />
      <br />
      <div id="navbox">
        <table>${rows}</table>
      </div>
      <br />
      <a href="/inicio.html"><img src="gifs/wayneback.gif" alt="ir atras" /></a>
    </div>`,
  );
})();
