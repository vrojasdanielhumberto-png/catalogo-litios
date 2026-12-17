const $ = s => document.querySelector(s);
const pesos = n => "$" + String(n).replace(/\B(?=(\d{3})+$)/g, ".");
// Dólares con la TRM oficial del día (datos.gov.co, Superintendencia Financiera)
let trm = null;   // { valor, dia }
const cambio = () => trm.valor + AJUSTE_DOLAR;
const enDolares = n => Math.round(n / cambio() * 100) / 100;
const conComa = n => n.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+,)/g, ".");
const usd = n => trm ? "USD " + conComa(n) : "USD …";
const cop = n => pesos(n) + " COP";
const doble = n => `<b>${usd(trm && enDolares(n))}</b><span class="cop">${cop(n)}</span>`;
const hoyColombia = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const textoCambio = () => `1 dólar = $${conComa(cambio())} pesos, cambio del ${new Date(trm.dia + "T12:00:00Z").toLocaleDateString("es-CO", { day: "numeric", month: "long", timeZone: "UTC" })}`;
const muestra = i => i.hex2 ? `linear-gradient(90deg, ${i.hex} 50%, ${i.hex2} 50%)` : i.hex;
const estado = {};   // por colección: { t: tamaño elegido, i: color elegido o null }

// Cada código apunta a su producto, color y tamaño
const PIEZAS = {};
CATALOGO.forEach(f => f.items.forEach(i => i.ref.forEach((r, t) => PIEZAS[r] = { f, i, t, precio: f.tallas[t].precio })));

const nombreDe = ({ f, t }) => f.nombre + (f.tallas[t].n ? " " + f.tallas[t].n : "");

// Pedido: { código: cantidad }. Se guarda en el navegador del cliente.
let pedido = {};
try {
  const g = JSON.parse(localStorage.getItem("litios-pedido")) || {};
  Object.entries(g).forEach(([r, n]) => { if (PIEZAS[r] && n > 0) pedido[r] = Math.min(99, Math.floor(n)); });
} catch {}

// Tarjetas de la tienda
const tarjeta = f => {
  const [a, w, h] = f.fotos[0], menor = Math.min(...f.tallas.map(t => t.precio)), n = f.items.length;
  return `<li><a href="#${f.id}"><span class="cuadro" style="--tono:${f.tono}"><img src="img/${a}.webp" width="${w}" height="${h}" alt=""></span>
    <b>${f.nombre}</b>${f.nota ? `<span>${f.nota}</span>` : ""}<span class="v-precio">${f.tallas.length > 1 ? "Desde " : ""}${usd(trm && enDolares(menor))}</span><span class="v-cop">${cop(menor)}</span><span>Sin envío</span><span>${n > 1 ? n + " colores" : f.etiqueta || "Dragón bordado"}</span></a></li>`;
};

CATALOGO.forEach(f => {
  const uno = f.items.length === 1;
  estado[f.id] = { t: 0, i: uno ? 0 : null };
  const alta = f.fotos[0][2] > f.fotos[0][1];
  const s = document.createElement("section");
  s.id = f.id;
  s.className = "coleccion " + (uno ? "sola " : "") + (f.fotos.length > 1 ? "ancha doble" : alta ? "alta" : "ancha") + (f.grupo === "portales" && alta ? " inversa" : "");
  s.style.setProperty("--tono", f.tono); s.dataset.tono = f.tono;
  s.innerHTML = `<div class="fotos">${f.fotos.map(([a, w, h, alt]) =>
      `<button class="cuadro" style="--r:${(w / h).toFixed(4)}" aria-label="Ampliar foto: ${alt}"><span class="foto"><img src="img/${a}.webp" width="${w}" height="${h}" loading="lazy" alt="${alt}"><span class="luz"></span></span></button>`).join("")}</div>
    <div class="ficha"><h2>${f.nombre}</h2><p class="precio"><span class="valor"></span><span>Sin envío</span>${f.nota ? `<span class="medida">${f.nota}</span>` : ""}<span>Solo la funda, no incluye el cristal</span></p>
      <div class="tallas" role="group" aria-label="Tamaño">${f.tallas.length > 1 ? f.tallas.map(t => `<button>${t.n}</button>`).join("") : ""}</div>
      ${uno ? `${f.detalle ? `<p class="codigo-detalle">${f.detalle}</p>` : ""}<p class="codigo"></p><p class="ayuda">Toca + para agregar a tu pedido.</p>` : `<p class="ayuda">Toca + en cada color que quieras pedir.</p><ul class="colores">${f.items.map(i => `<li><button><i style="--c:${muestra(i)}"></i><span>${i.c}<small class="ref"></small></span></button><div class="poner"></div></li>`).join("")}</ul>`}
      ${uno ? `<div class="poner grande"></div>` : ""}</div>`;
  $("#catalogo").append(s);
  s.querySelectorAll(".tallas button").forEach((b, n) => b.onclick = () => { estado[f.id].t = n; pintar(f); });
  s.querySelectorAll(".colores li > button").forEach((b, n) => b.onclick = () => {
    const e = estado[f.id]; e.i = e.i === n ? null : n; pintar(f);
    avisarFoto(f);
  });
  s.querySelectorAll(".cuadro").forEach((b, n) => b.onclick = () => {
    $("#l-img").src = `img/${f.fotos[n][0]}.webp`; $("#l-img").alt = f.fotos[n][3]; $("#l-img").className = "";
    $("#lupa").showModal();
  });
  pintar(f);
});

function pintar(f) {
  const s = document.getElementById(f.id), { t, i } = estado[f.id], it = i === null ? null : f.items[i];
  s.querySelector(".valor").innerHTML = doble(f.tallas[t].precio);
  s.querySelectorAll(".tallas button").forEach((b, n) => b.setAttribute("aria-pressed", n === t));
  s.querySelectorAll(".colores li > button").forEach((b, n) => {
    b.setAttribute("aria-pressed", n === i);
    b.querySelector(".ref").textContent = f.items[n].ref[t];
  });
  const cod = s.querySelector(".codigo");
  if (cod) cod.textContent = `${it.c}, código ${it.ref[t]}`;
  // la luz se posa sobre la pieza elegida; la foto nunca se recorta
  s.querySelectorAll(".luz").forEach((l, n) => {
    const hay = !!(it && it.luz), aqui = hay && (it.f || 0) === n;
    l.classList.toggle("apagada", hay && !aqui);   // la otra foto se oscurece pareja, sin punto de luz
    l.style.setProperty("--sombra", aqui ? 1 : 0);
    if (hay && !aqui) return;
    const [x, y, rx, ry] = aqui ? it.luz : [50, 50, 90, 90];
    l.style.setProperty("--x", x + "%"); l.style.setProperty("--y", y + "%");
    l.style.setProperty("--rx", rx * 1.35 + "%"); l.style.setProperty("--ry", ry * 1.35 + "%");
  });
  s.querySelectorAll(".poner").forEach((c, n) => ponerControl(c, f, n));
}

// Pestañas: #todas, #varas, #portales, #esferas muestran tarjetas; #satin, #portal... muestran un solo producto
const GRUPOS = { todas: "Todas las fundas", varas: "Varas", portales: "Portales", esferas: "Esferas", avatares: "Avatares" };
function mostrarVista(mover) {
  const h = location.hash.slice(1), f = CATALOGO.find(x => x.id === h), g = f ? f.grupo : GRUPOS[h] ? h : "todas";
  cerrarGuia();
  $(".portada").hidden = !!f || g !== "todas";
  $(".tienda").hidden = !!f;
  CATALOGO.forEach(x => document.getElementById(x.id).hidden = x !== f);
  document.querySelectorAll("#pestanas a").forEach(a => a.hash === "#" + g ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  const hermanos = CATALOGO.filter(x => x.grupo === g);
  $("#hermanos").hidden = !f || hermanos.length < 2;
  if (f) $("#hermanos").innerHTML = hermanos.map(x => `<a href="#${x.id}"${x === f ? ' aria-current="true"' : ""}>${x.corto}</a>`).join("");
  else {
    $("#t-tienda").textContent = GRUPOS[g];
    $("#vitrina").innerHTML = (g === "todas" ? CATALOGO : hermanos).map(tarjeta).join("");
  }
  document.body.style.backgroundColor = f ? f.tono : "#0b1b22";
  if (mover) scrollTo({ top: $(".portada").hidden ? 0 : $(".portada").offsetHeight, behavior: "instant" });
}
addEventListener("hashchange", () => mostrarVista(true));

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

function sumar(r, n) {
  pedido[r] = Math.min(99, (pedido[r] || 0) + n);
  if (pedido[r] < 1) delete pedido[r];
  try { localStorage.setItem("litios-pedido", JSON.stringify(pedido)); } catch {}
  pintarPedido(); CATALOGO.forEach(pintar);
}
// Unidades de cada pieza: − cantidad +, siempre a la vista
function ponerControl(c, f, n) {
  const i = f.items[n], r = i.ref[estado[f.id].t], hay = pedido[r] || 0, que = `${nombreDe(PIEZAS[r])}, ${i.c.toLowerCase()}`;
  if (!c.firstChild) {
    c.innerHTML = `<div class="cantidad"><button class="menos">−</button><output></output><button class="mas">+</button></div>`;
    c.querySelectorAll("button").forEach((b, k) => b.onclick = () => {
      const e = estado[f.id];
      if (f.items.length > 1) e.i = n;   // la luz va a la pieza que se agrega
      sumar(i.ref[e.t], k ? 1 : -1);
      avisarFoto(f);
    });
  }
  c.classList.toggle("con", hay > 0);
  c.querySelector("output").textContent = hay;
  c.querySelector(".menos").disabled = !hay;
  c.querySelector(".menos").setAttribute("aria-label", "Quitar uno: " + que);
  c.querySelector(".mas").setAttribute("aria-label", "Agregar uno: " + que);
}

// La página nunca se mueve sola: si la foto quedó arriba, una flecha ofrece ir a verla y volver
let guia = null, relojGuia;
function cerrarGuia() { guia = null; clearTimeout(relojGuia); $("#flecha").hidden = true; }
const tapada = c => c.getBoundingClientRect().bottom < innerHeight * .3;
function avisarFoto(f) {
  const i = estado[f.id].i, foto = i !== null && document.querySelectorAll(`#${f.id} .cuadro`)[f.items[i].f || 0];
  // si hay varias fotos en fila (celular), pasa a la del color elegido sin mover la página
  const fila = foto && foto.parentElement;
  if (fila && fila.scrollWidth > fila.clientWidth + 2) fila.scrollTo({ left: foto.offsetLeft - (fila.clientWidth - foto.offsetWidth) / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  if (f.items.length === 1 || !foto || !tapada(foto)) return cerrarGuia();
  guia = { foto };
  $("#flecha").textContent = "↑ Mira el color aquí arriba"; $("#flecha").hidden = false;
  clearTimeout(relojGuia); relojGuia = setTimeout(cerrarGuia, 7000);
}
$("#flecha").onclick = () => {
  if (guia.volver !== undefined) { scrollTo({ top: guia.volver }); return cerrarGuia(); }
  clearTimeout(relojGuia);
  guia.volver = scrollY;
  guia.foto.scrollIntoView({ block: "center" });
  $("#flecha").textContent = "↓ Volver a los colores";
};
addEventListener("scroll", () => {
  if (!guia) return;
  const fuera = tapada(guia.foto);
  if (guia.volver === undefined) { if (!fuera) cerrarGuia(); }
  else if (!fuera) guia.llego = true;
  else if (guia.llego) cerrarGuia();
}, { passive: true });

function pintarPedido() {
  const l = Object.entries(pedido);
  const cuantas = l.reduce((s, [, n]) => s + n, 0), total = l.reduce((s, [r, n]) => s + n * PIEZAS[r].precio, 0);
  const totalUsd = trm && l.reduce((s, [r, n]) => s + n * enDolares(PIEZAS[r].precio), 0);
  $("#barra").hidden = !cuantas;
  $("#b-cuantas").textContent = cuantas === 1 ? "1 producto" : `${cuantas} productos`;
  $("#b-total").innerHTML = `${usd(totalUsd)}<small>${cop(total)}</small>`;
  $("#p-vacio").hidden = !!cuantas; $("#p-final").hidden = !cuantas;
  $("#p-total").innerHTML = `${usd(totalUsd)}<small>${cop(total)}</small>`;
  $("#p-lista").replaceChildren(...l.map(([r, n]) => {
    const p = PIEZAS[r], li = document.createElement("li"), que = `${nombreDe(p)}, ${p.i.c.toLowerCase()}`;
    li.innerHTML = `<i style="--c:${muestra(p.i)}"></i>
      <div><b>${nombreDe(p)}</b><span>${p.i.c}</span><span>Código ${r}</span></div>
      <strong>${usd(trm && n * enDolares(p.precio))}<small>${cop(n * p.precio)}</small></strong>
      <div class="cantidad"><button aria-label="Quitar uno: ${que}">−</button><output>${n}</output><button aria-label="Agregar uno: ${que}">+</button></div>`;
    li.querySelectorAll("button").forEach((b, k) => b.onclick = () => {
      sumar(r, k ? 1 : -1);
      const pos = l.findIndex(x => x[0] === r), filas = $("#p-lista").children;
      (filas[Math.min(pos, filas.length - 1)]?.querySelectorAll("button")[k] || $("#p-cerrar")).focus();
    });
    return li;
  }));
  const lineas = l.map(([r, n], k) => {
    const p = PIEZAS[r];
    return `${k + 1}. *${nombreDe(p)}*\nColor: ${p.i.c}\nCódigo: ${r}\nCantidad: ${n}\nPrecio: ${trm ? usd(n * enDolares(p.precio)) + " / " : ""}${cop(n * p.precio)}${n > 1 ? ` (${trm ? usd(enDolares(p.precio)) + " / " : ""}${cop(p.precio)} cada uno)` : ""}`;
  });
  const msg = `Hola, quiero hacer este pedido de Litios:\n\n${lineas.join("\n\n")}\n\n*Total: ${trm ? usd(totalUsd) + " / " : ""}${cop(total)}*\nSolo fundas, sin envío.${trm ? "\n" + textoCambio() + "." : ""}`;
  $("#p-enviar").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}
$("#abrir-pedido").onclick = () => $("#pedido").showModal();
$("#p-cerrar").onclick = $("#p-seguir").onclick = () => $("#pedido").close();
$("#pedido").onclick = e => { if (e.target.id === "pedido") e.target.close(); };
$("#p-vaciar").onclick = () => { pedido = {}; try { localStorage.removeItem("litios-pedido"); } catch {} pintarPedido(); CATALOGO.forEach(pintar); $("#p-cerrar").focus(); };
pintarPedido(); CATALOGO.forEach(pintar);

mostrarVista(!!location.hash);

// Trae la TRM una vez por día; si la fuente falla usa la última conocida y muestra su fecha
let pidiendo = false, revisada = "";
function usarTrm(v) {
  trm = v;
  document.querySelectorAll(".cambio").forEach(e => { e.textContent = textoCambio(); e.hidden = false; });
  CATALOGO.forEach(pintar); pintarPedido();
  const h = location.hash.slice(1);
  if (!CATALOGO.some(x => x.id === h)) $("#vitrina").innerHTML = CATALOGO.filter(x => !GRUPOS[h] || h === "todas" || x.grupo === h).map(tarjeta).join("");
}
async function revisarTrm() {
  const hoy = hoyColombia();
  if (pidiendo || revisada === hoy) return;
  let guardada = null;
  try { guardada = JSON.parse(localStorage.getItem("litios-trm")); } catch {}
  if (!(guardada && guardada.valor > 0 && guardada.dia)) guardada = null;
  if (guardada && guardada.dia === hoy) { revisada = hoy; return usarTrm(guardada); }
  pidiendo = true;
  const corte = new AbortController(), reloj = setTimeout(() => corte.abort(), 6000);
  try {
    const q = new URLSearchParams({ $where: `vigenciadesde <= '${hoy}T00:00:00.000'`, $order: "vigenciadesde DESC", $limit: "1" });
    const r = await fetch("https://www.datos.gov.co/resource/32sa-8pi3.json?" + q, { signal: corte.signal, cache: "no-store" });
    const [f] = await r.json(), valor = +f.valor, hasta = f.vigenciahasta.slice(0, 10);
    if (!(valor > 1000 && valor < 20000)) throw 0;
    // en fines de semana y festivos la misma TRM rige varios días
    const nueva = { valor, dia: hasta >= hoy ? hoy : hasta };
    if (nueva.dia === hoy) { revisada = hoy; try { localStorage.setItem("litios-trm", JSON.stringify(nueva)); } catch {} }
    usarTrm(nueva);
  } catch {
    if (!trm) usarTrm(guardada && guardada.dia > TRM_RESPALDO.dia ? guardada : TRM_RESPALDO);
  } finally { clearTimeout(reloj); pidiendo = false; }
}
revisarTrm();
document.addEventListener("visibilitychange", () => { if (!document.hidden) revisarTrm(); });

// Si el celular tenía guardada una versión vieja, carga la nueva
const VERSION = document.documentElement.dataset.v;
function revisarVersion() {
  fetch("version.txt", { cache: "no-store" }).then(r => r.ok ? r.text() : "").then(n => {
    n = n.trim();
    if (/^\d+$/.test(n) && +n > +VERSION && !location.search.includes("v=" + n)) location.replace("?v=" + n + location.hash);
  }).catch(() => {});
}
revisarVersion();
addEventListener("pageshow", e => { if (e.persisted) revisarVersion(); });
