/* Para cambiar un precio: edita el número que sigue a "precio:" (pesos, sin envío). */
/* Número que recibe los pedidos, con indicativo y sin signos. Ej: "573001234567".
   Vacío = WhatsApp le pregunta al cliente a quién enviarle el mensaje. */
const WHATSAPP = "";

const CATALOGO = [
  { id: "satin", grupo: "varas", nombre: "Vara 30 cm satín con cordón", foto: "g-satin",
    tallas: [{ n: "", precio: 120000 }],
    items: [
      { c: "Azul rey", hex: "#1c3fb4", img: "VA101", ref: ["VA101"] },
      { c: "Champaña", hex: "#dcc1a0", img: "VA102", ref: ["VA102"] },
      { c: "Verde petróleo", hex: "#0c5a63", img: "VA103", ref: ["VA103"] },
      { c: "Vinotinto", hex: "#8c1a30", img: "VA104", ref: ["VA104"] } ] },
  { id: "tela", grupo: "varas", nombre: "Vara 30 cm tela con cremallera", foto: "g-tela1",
    tallas: [{ n: "", precio: 110000 }],
    items: [
      { c: "Amarillo", hex: "#f0b41c", img: "VA201", ref: ["VA201"] },
      { c: "Azul cielo", hex: "#27a5d8", img: "VA202", ref: ["VA202"] },
      { c: "Menta", hex: "#45c9a9", img: "VA203", ref: ["VA203"] },
      { c: "Azul oscuro", hex: "#12296f", img: "VA204", ref: ["VA204"] },
      { c: "Ocre", hex: "#c0782f", img: "VA205", ref: ["VA205"], foto: "g-tela2" },
      { c: "Naranja", hex: "#f4481a", img: "VA206", ref: ["VA206"], foto: "g-tela2" },
      { c: "Beige", hex: "#cdbba6", img: "VA207", ref: ["VA207"], foto: "g-tela2" } ] },
  { id: "diosas", grupo: "varas", nombre: "Vara Diosas", foto: "g-diosas",
    tallas: [{ n: "", precio: 100000 }],
    items: [
      { c: "Verde limón y fucsia", hex: "#a5cf1e", hex2: "#d5187f", img: "VA301", ref: ["VA301"] },
      { c: "Verde y fucsia", hex: "#0f6a45", hex2: "#d5187f", img: "VA302", ref: ["VA302"] },
      { c: "Azul y fucsia", hex: "#23479b", hex2: "#d5187f", img: "VA303", ref: ["VA303"] },
      { c: "Azul noche y lila", hex: "#2f3a57", hex2: "#8da5e0", img: "VA304", ref: ["VA304"] } ] },
  { id: "portal", grupo: "portales", nombre: "Portal", foto: "g-portal",
    tallas: [{ n: "Grande", precio: 140000 }, { n: "Pequeño", precio: 120000 }],
    items: [
      { c: "Lila", hex: "#8a9de0", img: "P01", ref: ["PO101", "PO201"] },
      { c: "Menta", hex: "#45c9a9", img: "P02", ref: ["PO102", "PO202"] },
      { c: "Amarillo", hex: "#f0b41c", img: "P03", ref: ["PO103", "PO203"] },
      { c: "Fucsia", hex: "#d5187f", img: "P04b", ref: ["PO104", "PO204"] },
      { c: "Azul cielo", hex: "#27a5d8", img: "P05", ref: ["PO105", "PO205"] },
      { c: "Beige", hex: "#cfc3aa", img: "P06", ref: ["PO106", "PO206"] },
      { c: "Ciruela", hex: "#4c1d33", img: "P07", ref: ["PO107", "PO207"] },
      { c: "Camel", hex: "#bf8a44", img: "P08", ref: ["PO108", "PO208"] } ] },
  { id: "portal-dragon", grupo: "portales", nombre: "Portal Dragón", foto: "g-dragon",
    tallas: [{ n: "Grande", precio: 165000 }, { n: "Pequeño", precio: 130000 }],
    items: [{ c: "Rojo con dragón bordado", hex: "#b51226", img: "DP", ref: ["PO301", "PO401"] }] },
  { id: "esfera", grupo: "esferas", nombre: "Bolsa Esfera", foto: "g-esfera",
    tallas: [{ n: "6mm", precio: 120000 }, { n: "8mm", precio: 130000 }, { n: "10mm", precio: 135000 }],
    items: [
      { c: "Menta", hex: "#45c9bd", img: "E01", ref: ["ES101", "ES201", "ES301"] },
      { c: "Fucsia", hex: "#d5187f", img: "E02", ref: ["ES102", "ES202", "ES302"] },
      { c: "Amarillo", hex: "#f0a81c", img: "E03", ref: ["ES103", "ES203", "ES303"] },
      { c: "Azul cielo", hex: "#3ea6dc", img: "E04", ref: ["ES104", "ES204", "ES304"] },
      { c: "Rojo", hex: "#a81220", img: "E05", ref: ["ES105", "ES205", "ES305"] } ] },
  { id: "esfera-dragon", grupo: "esferas", nombre: "Bolsa Esfera Dragón", foto: "g-bolsadragon",
    tallas: [{ n: "6mm", precio: 140000 }, { n: "8mm", precio: 150000 }, { n: "10mm", precio: 155000 }],
    items: [{ c: "Rojo con dragón bordado", hex: "#b51226", img: "ED1", ref: ["ES401", "ES501", "ES601"] }] }
];
