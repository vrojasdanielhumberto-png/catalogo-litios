const $ = s => document.querySelector(s);
const pesos = n => "$" + String(n).replace(/\B(?=(\d{3})+$)/g, ".");
const precio = (f, t) => pesos(f.tallas[t].precio);
const color = i => i.hex2 ? `linear-gradient(90deg, ${i.hex} 50%, ${i.hex2} 50%)` : i.hex;
const talla = {};            // talla elegida por familia
let act = null;              // pieza abierta: { f, i }
let real = false;

function botonesTalla(caja, f) {
  caja.replaceChildren();
  if (f.tallas.length < 2) return;
  f.tallas.forEach((t, n) => {
    const b = document.createElement("button");
    b.textContent = t.n;
    b.setAttribute("aria-pressed", n === talla[f.id]);
    b.onclick = () => { talla[f.id] = n; pintar(f); if (act) mostrar(); };
    caja.append(b);
  });
}

function pintar(f) {
  const t = talla[f.id], s = document.getElementById(f.id);
  s.querySelector(".precio").textContent = precio(f, t);
  // conserva el foco al redibujar los botones
  const foco = s.querySelector(".tallas").contains(document.activeElement);
  botonesTalla(s.querySelector(".tallas"), f);
  if (foco) s.querySelectorAll(".tallas button")[t].focus();
  s.querySelectorAll(".pieza").forEach((b, n) => {
    b.querySelector(".ref").textContent = f.items[n].ref[t];
    b.querySelector(".val").textContent = precio(f, t);
  });
}

CATALOGO.forEach(f => {
  talla[f.id] = 0;
  const s = document.createElement("section");
  s.id = f.id; s.dataset.g = f.grupo;
  s.className = "familia" + (f.items.length === 1 ? " unica" : "");
  s.innerHTML = `<div class="cab"><h2>${f.nombre}</h2><p class="precio"></p><div class="tallas" role="group" aria-label="Tamaño"></div></div><div class="rejilla"></div>`;
  f.items.forEach((i, n) => {
    const b = document.createElement("button");
    b.className = "pieza"; b.style.setProperty("--c", i.hex);
    b.innerHTML = `<span class="marco"><img src="img/${i.img}.webp" width="960" height="1200" loading="lazy" alt="${f.nombre}, ${i.c.toLowerCase()}"></span>
      <span class="pie"><span class="col">${i.c}</span><span class="val"></span><span class="ref"></span></span>`;
    b.onclick = () => { act = { f, i: n }; real = false; mostrar(); $("#visor").showModal(); };
    s.querySelector(".rejilla").append(b);
  });
  $("#catalogo").append(s);
  pintar(f);
});

function mostrar() {
  const { f, i } = act, it = f.items[i], t = talla[f.id];
  const tam = f.tallas[t].n;
  const img = $("#v-img");
  img.src = `img/${real ? (it.foto || f.foto) : it.img}.webp`;
  img.alt = `${f.nombre}, ${it.c.toLowerCase()}`;
  img.className = real ? "real" : "";
  $("#v-real").textContent = real ? "Ver solo esta pieza" : "Ver foto original";
  $("#v-real").setAttribute("aria-pressed", real);
  $("#v-nombre").textContent = f.nombre;
  $("#v-color").textContent = it.c;
  $("#v-precio").textContent = precio(f, t);
  $("#v-ref").textContent = it.ref[t];
  botonesTalla($("#v-tallas"), f);
  const una = f.items.length === 1;
  $("#v-ant").hidden = $("#v-sig").hidden = una;
  $("#v-muestras").replaceChildren(...(una ? [] : f.items.map((x, n) => {
    const b = document.createElement("button");
    b.style.setProperty("--c", color(x)); b.setAttribute("aria-label", x.c); b.title = x.c;
    b.setAttribute("aria-pressed", n === i);
    b.onclick = () => { act.i = n; mostrar(); $("#v-muestras").children[n].focus(); };
    return b;
  })));
  const msg = `Hola, me interesa ${f.nombre}${tam ? " " + tam : ""}, color ${it.c.toLowerCase()} (código ${it.ref[t]}), de ${precio(f, t)} sin envío.`;
  $("#v-pedir").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}
const mover = d => { const n = act.f.items.length; if (n < 2) return; act.i = (act.i + d + n) % n; mostrar(); };
$("#v-ant").onclick = () => mover(-1);
$("#v-sig").onclick = () => mover(1);
$("#v-real").onclick = () => { real = !real; mostrar(); };
$("#v-cerrar").onclick = () => $("#visor").close();
$("#visor").onclick = e => { if (e.target.id === "visor") e.target.close(); };
$("#visor").onkeydown = e => { if (e.key === "ArrowLeft") mover(-1); if (e.key === "ArrowRight") mover(1); };
let x0 = null;
$(".v-foto").addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
$(".v-foto").addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) mover(d < 0 ? 1 : -1); });

document.querySelectorAll(".filtros button").forEach(b => b.onclick = () => {
  document.querySelectorAll(".filtros button").forEach(x => x.setAttribute("aria-pressed", x === b));
  document.querySelectorAll(".familia").forEach(s => s.hidden = b.dataset.g !== "todo" && s.dataset.g !== b.dataset.g);
  const y = $(".filtros").offsetTop;
  if (scrollY > y) scrollTo(0, y);
});
