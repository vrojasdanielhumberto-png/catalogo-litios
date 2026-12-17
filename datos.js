/* Para cambiar un precio: edita el número que sigue a "precio:" (pesos, sin envío). */
/* Número que recibe los pedidos, con indicativo y sin signos. */
const WHATSAPP = "573102485336";

/* Dólares: precio en pesos ÷ (TRM oficial del día + AJUSTE_DOLAR). La TRM se lee sola cada día.
   TRM_RESPALDO solo se usa si la fuente oficial no responde. */
const AJUSTE_DOLAR = 100;
const TRM_RESPALDO = { valor: 3476.11, dia: "2026-12-17" };

/* fotos: archivo en img/, ancho y alto, y qué muestra.
   luz: dónde está cada pieza en su foto, en % (x, y, medio ancho, medio alto). f = número de foto. */
const CATALOGO = [
  { id: "satin", corto: "Satín", grupo: "varas", tono: "#2b100b", nombre: "Vara 30 cm satín con cordón", nota: "Grande, para vara larga de 30 cm",
    fotos: [["g-satin", 1800, 1094, "Cuatro fundas de satín para vara: azul rey, champaña, verde petróleo y vinotinto"]],
    tallas: [{ n: "", precio: 120000 }],
    items: [
      { c: "Azul rey", hex: "#1c3fb4", ref: ["VA101"], luz: [21, 51, 24, 38] },
      { c: "Champaña", hex: "#dcc1a0", ref: ["VA102"], luz: [36, 42, 17, 41] },
      { c: "Verde petróleo", hex: "#0c5a63", ref: ["VA103"], luz: [64, 43, 18, 40] },
      { c: "Vinotinto", hex: "#8c1a30", ref: ["VA104"], luz: [78, 54, 25, 36] } ] },
  { id: "tela", corto: "Tela", grupo: "varas", tono: "#111b3d", nombre: "Vara 30 cm tela con cremallera", nota: "Grande, para vara larga de 30 cm",
    fotos: [["g-tela1", 1800, 1547, "Fundas de tela para vara en amarillo, azul cielo, menta y azul oscuro"],
            ["g-tela2", 1714, 1792, "Fundas de tela para vara en ocre, naranja y beige"]],
    tallas: [{ n: "", precio: 110000 }],
    items: [
      { c: "Amarillo", hex: "#f0b41c", ref: ["VA201"], luz: [29, 60, 14, 25] },
      { c: "Azul cielo", hex: "#27a5d8", ref: ["VA202"], luz: [39, 55, 11, 27] },
      { c: "Menta", hex: "#45c9a9", ref: ["VA203"], luz: [60, 54, 12, 29] },
      { c: "Azul oscuro", hex: "#1c3a8f", ref: ["VA204"], luz: [69, 55, 14, 27] },
      { c: "Ocre", hex: "#c0782f", ref: ["VA205"], f: 1, luz: [29, 62, 12, 38] },
      { c: "Naranja", hex: "#f4481a", ref: ["VA206"], f: 1, luz: [52, 62, 13, 32] },
      { c: "Beige", hex: "#cdbba6", ref: ["VA207"], f: 1, luz: [74, 66, 13, 40] } ] },
  { id: "diosas", corto: "Diosas", grupo: "varas", tono: "#0f2a22", nombre: "Vara Diosas 30 cm", nota: "Grande, para vara larga de 30 cm",
    fotos: [["g-diosas", 932, 1792, "Cuatro fundas Vara Diosas a dos colores, alrededor de una imagen de la Virgen"]],
    tallas: [{ n: "", precio: 100000 }],
    items: [
      { c: "Verde limón y fucsia", hex: "#a5cf1e", hex2: "#d5187f", ref: ["VA301"], luz: [23, 43, 18, 22] },
      { c: "Verde y fucsia", hex: "#0f6a45", hex2: "#d5187f", ref: ["VA302"], luz: [73, 43, 18, 22] },
      { c: "Azul y fucsia", hex: "#23479b", hex2: "#d5187f", ref: ["VA303"], luz: [23, 78, 21, 21] },
      { c: "Azul noche y lila", hex: "#3a4668", hex2: "#8da5e0", ref: ["VA304"], luz: [80, 78, 23, 21] } ] },
  { id: "vara15", corto: "15 cm", grupo: "varas", tono: "#12323f", nombre: "Vara 15 cm tela", nota: "Para vara de 15 cm",
    fotos: [["g-vara15", 900, 1600, "Dos fundas de tela para vara de 15 cm: azul cielo y amarillo"]],
    tallas: [{ n: "", precio: 100000 }],
    items: [
      { c: "Azul cielo", hex: "#3bb0d8", ref: ["VA401"], luz: [25, 53, 21, 38] },
      { c: "Amarillo", hex: "#f2a227", ref: ["VA402"], luz: [64, 55, 21, 36] } ] },
  { id: "portal", corto: "Colores", grupo: "portales", tono: "#0b2e2b", nombre: "Portal",
    fotos: [["g-portal", 1800, 1056, "Nueve fundas para portal en ocho colores, con dos portales de cristal al frente"]],
    tallas: [{ n: "Grande", precio: 140000 }, { n: "Pequeño", precio: 120000 }],
    items: [
      { c: "Lila", hex: "#8a9de0", ref: ["PO101", "PO201"], luz: [18, 59, 13, 26] },
      { c: "Menta", hex: "#45c9a9", ref: ["PO102", "PO202"], luz: [35, 60, 12, 24] },
      { c: "Amarillo", hex: "#f0b41c", ref: ["PO103", "PO203"], luz: [58, 59, 12, 25] },
      { c: "Fucsia", hex: "#d5187f", ref: ["PO104", "PO204"], luz: [49, 24, 13, 26] },
      { c: "Azul cielo", hex: "#27a5d8", ref: ["PO105", "PO205"], luz: [86, 35, 14, 31] },
      { c: "Beige", hex: "#cfc3aa", ref: ["PO106", "PO206"], luz: [65, 36, 13, 28] },
      { c: "Ciruela", hex: "#6a2c4a", ref: ["PO107", "PO207"], luz: [33, 32, 13, 28] },
      { c: "Camel", hex: "#bf8a44", ref: ["PO108", "PO208"], luz: [13, 33, 14, 31] } ] },
  { id: "portal-dragon", corto: "Dragón", grupo: "portales", tono: "#3d0912", nombre: "Portal Dragón",
    fotos: [["g-dragon", 1069, 1800, "Funda roja para portal con un dragón dorado bordado y una esfera de cristal"]],
    tallas: [{ n: "Grande", precio: 165000 }, { n: "Pequeño", precio: 130000 }],
    items: [{ c: "Rojo con dragón bordado", hex: "#b51226", ref: ["PO301", "PO401"] }] },
  { id: "esfera", corto: "Colores", grupo: "esferas", tono: "#143a40", nombre: "Bolsa Esfera",
    fotos: [["g-esfera", 1800, 984, "Seis fundas para esfera de distintos colores junto a tres esferas de cristal"]],
    tallas: [{ n: "6mm", precio: 120000 }, { n: "8mm", precio: 130000 }, { n: "10mm", precio: 135000 }],
    items: [
      { c: "Menta", hex: "#45c9bd", ref: ["ES101", "ES201", "ES301"], luz: [14, 43, 12, 41] },
      { c: "Fucsia", hex: "#d5187f", ref: ["ES102", "ES202", "ES302"], luz: [42, 41, 11, 39] },
      { c: "Amarillo", hex: "#f0a81c", ref: ["ES103", "ES203", "ES303"], luz: [55, 47, 10, 40] },
      { c: "Azul cielo", hex: "#3ea6dc", ref: ["ES104", "ES204", "ES304"], luz: [64, 47, 12, 48] },
      { c: "Rojo", hex: "#a81220", ref: ["ES105", "ES205", "ES305"], luz: [84, 58, 15, 44] } ] },
  { id: "esfera-dragon", corto: "Dragón", grupo: "esferas", tono: "#40101a", nombre: "Bolsa Esfera Dragón",
    fotos: [["g-bolsadragon", 1032, 1792, "Funda roja para esfera con un dragón dorado bordado y cordón dorado"]],
    tallas: [{ n: "6mm", precio: 140000 }, { n: "8mm", precio: 150000 }, { n: "10mm", precio: 155000 }],
    items: [{ c: "Rojo con dragón bordado", hex: "#b51226", ref: ["ES401", "ES501", "ES601"] }] },
  { id: "avatar", corto: "Juego de 8", grupo: "avatares", tono: "#2c1440", nombre: "Estuches para Set de Avatares", nota: "Juego de 8 estuches, tamaño grande", etiqueta: "8 colores en el juego",
    fotos: [["g-avatares", 1206, 1096, "Ocho estuches en forma de pirámide con llavero de corazón: morado, azul claro, amarillo, rojo, verde, azul rey, rosado y azul cielo"]],
    tallas: [{ n: "", precio: 840000 }],
    detalle: "El precio es por los 8: morado, azul claro, amarillo, rojo, verde, azul rey, rosado y azul cielo.",
    items: [{ c: "Juego de 8 colores", hex: "#6a1b8f", hex2: "#e2b51f", ref: ["AV101"] }] },
  { id: "avatar-individual", corto: "Individual", grupo: "avatares", tono: "#2c1440", nombre: "Estuche para Set de Avatares, individual", nota: "Precio por unidad, tamaño grande",
    fotos: [["g-avatares", 1206, 1096, "Estuches en forma de pirámide con llavero de corazón, en ocho colores"]],
    tallas: [{ n: "", precio: 120000 }],
    items: [
      { c: "Morado", hex: "#6f1a94", ref: ["AV201"], luz: [18, 26, 13, 17] },
      { c: "Azul claro", hex: "#bcd3ea", ref: ["AV202"], luz: [34, 18, 13, 17] },
      { c: "Amarillo", hex: "#e8b81f", ref: ["AV203"], luz: [57, 18, 13, 17] },
      { c: "Rojo", hex: "#cf1730", ref: ["AV204"], luz: [79, 25, 13, 17] },
      { c: "Verde", hex: "#0f7a55", ref: ["AV205"], luz: [83, 47, 13, 17] },
      { c: "Azul rey", hex: "#1636b0", ref: ["AV206"], luz: [81, 83, 13, 17] },
      { c: "Rosado", hex: "#dcbccb", ref: ["AV207"], luz: [36, 84, 13, 17] },
      { c: "Azul cielo", hex: "#1fa3dc", ref: ["AV208"], luz: [18, 52, 13, 17] } ] }
];
