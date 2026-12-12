const $ = s => document.querySelector(s);
const pesos = n => "$" + String(n).replace(/\B(?=(\d{3})+$)/g, ".");
const muestra = i => i.hex2 ? `linear-gradient(90deg, ${i.hex} 50%, ${i.hex2} 50%)` : i.hex;
const estado = {};   // por colección: { t: tamaño elegido, i: color elegido o null }

CATALOGO.forEach((f, orden) => {
  const uno = f.items.length === 1;
  estado[f.id] = { t: 0, i: uno ? 0 : null };
  const alta = f.fotos[0][2] > f.fotos[0][1];
  const s = document.createElement("section");
  s.id = f.id;
  s.className = "coleccion " + (f.fotos.length > 1 ? "ancha doble" : alta ? "alta" : "ancha") + (f.grupo === "portales" && alta ? " inversa" : "");
  s.style.setProperty("--tono", f.tono); s.dataset.tono = f.tono;
  s.innerHTML = `<div class="fotos">${f.fotos.map(([a, w, h, alt]) =>
      `<button class="cuadro" style="aspect-ratio:${w}/${h}" aria-label="Ampliar foto: ${alt}"><img src="img/${a}.webp" width="${w}" height="${h}" loading="${orden ? "lazy" : "eager"}" alt="${alt}"><span class="luz"></span></button>`).join("")}</div>
    <div class="ficha"><h2>${f.nombre}</h2><p class="precio"><b></b>sin envío</p>
      <div class="tallas" role="group" aria-label="Tamaño">${f.tallas.length > 1 ? f.tallas.map(t => `<button>${t.n}</button>`).join("") : ""}</div>
      ${uno ? `<p class="codigo"></p>` : `<ul class="colores">${f.items.map(i => `<li><button><i style="--c:${muestra(i)}"></i><span>${i.c}</span><span class="ref"></span></button></li>`).join("")}</ul>`}
      <a class="pedir" target="_blank" rel="noopener"></a></div>`;
  $("#catalogo").append(s);
  s.querySelectorAll(".tallas button").forEach((b, n) => b.onclick = () => { estado[f.id].t = n; pintar(f); });
  s.querySelectorAll(".colores button").forEach((b, n) => b.onclick = () => {
    const e = estado[f.id]; e.i = e.i === n ? null : n; pintar(f);
    // en celular, muestra la foto donde cayó la luz si quedó fuera de la pantalla
    if (e.i !== null) {
      const c = s.querySelectorAll(".cuadro")[f.items[n].f || 0], r = c.getBoundingClientRect();
      if (r.bottom < innerHeight * .35 || r.top > innerHeight * .75) c.scrollIntoView({ block: "center" });
    }
  });
  s.querySelectorAll(".cuadro").forEach((b, n) => b.onclick = () => {
    $("#l-img").src = `img/${f.fotos[n][0]}.webp`; $("#l-img").alt = f.fotos[n][3]; $("#l-img").className = "";
    $("#lupa").showModal();
  });
  pintar(f);
});

function pintar(f) {
  const s = document.getElementById(f.id), { t, i } = estado[f.id], it = i === null ? null : f.items[i];
  const precio = pesos(f.tallas[t].precio), tam = f.tallas[t].n;
  s.querySelector(".precio b").textContent = precio;
  s.querySelectorAll(".tallas button").forEach((b, n) => b.setAttribute("aria-pressed", n === t));
  s.querySelectorAll(".colores button").forEach((b, n) => {
    b.setAttribute("aria-pressed", n === i);
    b.querySelector(".ref").textContent = f.items[n].ref[t];
  });
  const cod = s.querySelector(".codigo");
  if (cod) cod.textContent = `${it.c}, código ${it.ref[t]}`;
  // la luz se posa sobre la pieza elegida; la foto nunca se recorta
  s.querySelectorAll(".luz").forEach((l, n) => {
    const aqui = it && it.luz && (it.f || 0) === n;
    const [x, y, rx, ry] = aqui ? it.luz : it && it.luz ? [50, 50, 1, 1] : [50, 50, 90, 90];
    l.style.setProperty("--x", x + "%"); l.style.setProperty("--y", y + "%");
    l.style.setProperty("--rx", rx * 1.35 + "%"); l.style.setProperty("--ry", ry * 1.35 + "%");
    l.style.setProperty("--sombra", it && it.luz ? 1 : 0);
  });
  const a = s.querySelector(".pedir");
  a.textContent = it && f.items.length > 1 ? `Pedir en ${it.c.toLowerCase()}` : "Pedir por WhatsApp";
  const msg = `Hola, me interesa ${f.nombre}${tam ? " " + tam : ""}${it ? `, ${it.c.toLowerCase()} (código ${it.ref[t]})` : ""}, de ${precio} sin envío.`;
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

// El fondo toma el tono de la colección que está en pantalla
const ojo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.body.style.backgroundColor = e.target.dataset.tono || "#0b1b22"; }), { rootMargin: "-50% 0px -50% 0px" });
document.querySelectorAll(".coleccion, .portada").forEach(s => ojo.observe(s));

// Video de portada
const v = $("#video"), vertical = matchMedia("(max-aspect-ratio: 4/5)");
function elegirVideo() {
  const n = vertical.matches ? "v" : "h";
  v.poster = `img/portada-${n}.webp`; v.src = `img/portada-${n}.mp4`;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) v.removeAttribute("autoplay"); else v.play().catch(() => {});
}
const marcarPausa = () => { $("#pausa").setAttribute("aria-pressed", v.paused); $("#pausa").setAttribute("aria-label", v.paused ? "Reproducir el video" : "Pausar el video"); };
v.onplay = v.onpause = marcarPausa;
$("#pausa").onclick = () => v.paused ? v.play() : v.pause();
vertical.onchange = elegirVideo; elegirVideo(); marcarPausa();

// Foto ampliada
$("#l-cerrar").onclick = () => $("#lupa").close();
$("#l-img").onclick = e => { e.stopPropagation(); e.target.classList.toggle("cerca"); };
$(".l-marco").onclick = () => $("#lupa").close();
