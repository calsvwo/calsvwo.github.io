(function () {
  // Sort pages by textbook order; intro has order 0, glossary 999.
  const pages = window.PAGES.slice().sort((a, b) => a.order - b.order);
  const $ = (id) => document.getElementById(id);
  let idx = 0;

  // Build the jump menu, grouped by chapter.
  const groups = {};
  pages.forEach((p, i) => {
    const g = p.group || "Other";
    if (!groups[g]) {
      groups[g] = document.createElement("optgroup");
      groups[g].label = g;
      $("jump").appendChild(groups[g]);
    }
    const o = document.createElement("option");
    o.value = i;
    o.textContent = (p.book ? "p." + p.book + " – " : "") + p.title;
    groups[g].appendChild(o);
  });

  function show(i, pushHash) {
    idx = Math.max(0, Math.min(pages.length - 1, i));
    const p = pages[idx];

    document.body.classList.toggle("noimage", !p.img);
    if (p.img) {
      $("pageimg").src = p.img;
      $("booklabel").textContent = p.book ? ((window.BOOK || {}).sourceLabel || "Textbook") + " – page " + p.book : "";
    }
    $("imgwrap").classList.remove("zoomed");
    $("title").textContent = p.title;
    $("content").innerHTML = p.html;
    $("jump").value = idx;
    $("counter").textContent = idx + 1 + " / " + pages.length;
    ["prev", "prev2"].forEach((b) => ($(b).disabled = idx === 0));
    ["next", "next2"].forEach((b) => ($(b).disabled = idx === pages.length - 1));

    const answers = $("content").querySelectorAll("details.answer");
    $("revealall").style.display = answers.length ? "" : "none";
    $("revealall").textContent = "Show all answers";

    $("right").scrollTop = 0;
    $("imgwrap").scrollTop = 0;
    if (pushHash !== false) history.replaceState(null, "", "#" + p.id);

    // Preload the next image so flipping feels instant.
    const n = pages[idx + 1];
    if (n && n.img) new Image().src = n.img;
  }

  const go = (d) => show(idx + d);
  $("prev").onclick = $("prev2").onclick = () => go(-1);
  $("next").onclick = $("next2").onclick = () => go(1);
  $("jump").onchange = (e) => show(+e.target.value);

  const toggleZoom = () => $("imgwrap").classList.toggle("zoomed");
  $("zoom").onclick = toggleZoom;
  $("pageimg").onclick = toggleZoom;

  $("revealall").onclick = () => {
    const all = [...$("content").querySelectorAll("details.answer")];
    const open = !all.every((d) => d.open);
    all.forEach((d) => (d.open = open));
    $("revealall").textContent = open ? "Hide all answers" : "Show all answers";
  };

  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "SELECT" || e.target.tagName === "INPUT") return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { go(1); e.preventDefault(); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { go(-1); e.preventDefault(); }
    else if (e.key === "z" || e.key === "Z") toggleZoom();
  });

  // Start at the page in the URL hash, if any.
  const start = pages.findIndex((p) => "#" + p.id === location.hash);
  show(start >= 0 ? start : 0, false);
})();
