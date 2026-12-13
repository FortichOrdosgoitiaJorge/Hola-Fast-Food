/* ==========================================================================
   HOLA FAST FOOD · CONFIGURACIÓN Y CARTA
   Este es el ÚNICO archivo que normalmente hay que editar.
   - Precios: cambia el número después de  p:   (sin puntos: 22000 = $22.000)
   - Opciones con precio distinto: v:[...] son las opciones y pr:[...] sus precios, en el mismo orden
   - Elegir varias opciones (ej. 2 proteínas): agrega  k:2  dentro de o:{...}
   - Plato destacado en "Para antojarse": agrega  f:1
   - Foto de un plato: sube la imagen a la carpeta public/ y agrega  img:"nombre.jpg"
   Revisa que cada línea termine en coma y que no se borren llaves { } ni corchetes [ ].
   ========================================================================== */

window.CONFIG = {
  // WhatsApp que recibe los pedidos: 57 + celular, sin espacios ni "+"
  // Vacío = WhatsApp deja escoger el chat (solo para el demo)
  WHATSAPP: "",
  // Llave o número de cuenta para transferencias (se muestra junto al QR de pago)
  llavePago: "LLAVE O NÚMERO DE LA CUENTA",
  // true = muestra la etiqueta "Versión demo" arriba. Ponlo en false al entregar.
  demo: true
};

/* Proteínas a elegir (las que el restaurante ofrece como adición; confirmar con ellos) */
const PROT = ["Solomito","Cerdo","Filete de pollo","Desmechada","Chicharrón","Barriguero"];

/* Grupos de la carta (g) y prefijo para el mensaje (pre) */
window.GROUPS = {inicio:"Para compartir", rapida:"Comida rápida", extras:"Adiciones", bebidas:"Bebidas"};
window.MENU = [
 {id:"picadas", t:"Picadas", g:"inicio", pre:"Picada", items:[
  {n:"Sencilla", p:21000, d:"Pollo, res, chicharrón, vegetales, salsas, jamón, queso, ripio, papa francesa."},
  {n:"Especial", p:24000, d:"Cerdo, pollo, butifarra, chorizo, jamón, gouda, tocineta, queso, vegetales, salsas, papa francesa."},
  {n:"Full", p:30000, d:"Pollo, res, chorizo, cerdo, jamón, gouda, tocineta, queso, vegetales, salsas, ripio, papa francesa."},
  {n:"Hola", p:52000, d:"Pollo, res, cerdo, barriguero, chicharrón, chorizo, butifarra, jamón, tocineta, gouda, queso, vegetales, salsas, ripio, maicitos, papa francesa.", f:1}]},
 {id:"barril", t:"Asados al barril", g:"inicio", items:[
  {n:"Asado Mixto", p:27000, d:"Cortes de solomito, barriguero, chorizo, guacamole, picante, patacones.", f:1}]},
 {id:"chicharronada", t:"Chicharronada tropical", g:"inicio", items:[
  {n:"Ceviche de Chicharrón", p:22000, d:"Chicharrón carnudo, vegetales frescos, guacamole, patacones."}]},
 {id:"combos", t:"Combos", g:"rapida", items:[
  {n:"Tres perros calientes", p:15000, d:"Salchicha, vegetales, salsas, ripio.", o:{t:"¿Combo o unidad?", v:["Combo de 3","Unidad"], pr:[15000,5000]}},
  {n:"Tres hamburguesas", p:15000, d:"Carne, salsas, vegetales, jamón, queso, ripio.", o:{t:"¿Combo o unidad?", v:["Combo de 3","Unidad"], pr:[15000,5000]}},
  {n:"Canasticas", p:15000, d:"Tres canasticas de plátano rellenas con tu proteína de preferencia.", o:{t:"Elige el relleno", v:["Ceviche de chicharrón","Pollo en salsa de queso","Carne desmechada"]}}]},
 {id:"hamburguesas", t:"Hamburguesas", g:"rapida", pre:"Hamburguesa", items:[
  {n:"Sencilla", p:16000, d:"Carne, salsas, vegetales, ripio, jamón y queso."},
  {n:"Carne Especial", p:22000, d:"Carne, vegetales, salsas, jamón, queso, gouda, tocinetas, ripio, huevo."},
  {n:"Doble Carne", p:27000, d:"Carne x2, jamón, gouda, queso, vegetales, salsas, ripio, papa francesa."},
  {n:"Filete de Pollo", p:20000, d:"Filete de pollo, vegetales, salsas, ripio, jamón, gouda, tocineta, papa a la francesa."},
  {n:"Pollo Crispy", p:22000, d:"Pollo apanado, vegetales, jamón, queso, tocineta, papa a la francesa."},
  {n:"Solomito", p:24000, d:"Solomito, vegetales, salsas, jamón, quesos, tocineta, ripio, papa francesa."},
  {n:"Mixta", p:27000, d:"2 proteínas, vegetales, salsas, ripio, jamón, gouda, tocineta, queso, papa francesa.", o:{t:"Elige 2 proteínas", v:PROT, k:2}},
  {n:"Trifásica", p:32000, d:"3 proteínas, vegetales, salsas, ripio, jamón, gouda, tocineta, queso, papa francesa.", o:{t:"Elige 3 proteínas", v:PROT, k:3}, f:1}]},
 {id:"perros", t:"Perros calientes", g:"rapida", pre:"Perro", items:[
  {n:"Sencillo", p:12000, d:"Salchicha, salsas, vegetales, ripio, queso."},
  {n:"Suizo", p:18000, d:"Suiza, queso fundido, maicitos, cebolla caramelizada, vegetales, tocinetas, ripio, salsas."},
  {n:"Especial", p:17000, d:"Vegetales, ripio, salsas, queso.", o:{t:"Elige la proteína", v:["Pollo desmechado","Solomito","Cerdo"]}},
  {n:"Pepito", p:38000, d:"Pollo, solomito, desmechada, chorizo, huevo cocido, jamón, quesos, tocineta, vegetales, salsas, maicitos, papas a la francesa.", f:1}]},
 {id:"salchipapas", t:"Salchipapas", g:"rapida", pre:"Salchipapa", items:[
  {n:"Sencilla", p:14000, d:"Vegetales, papa francesa, salchicha, tocineta, chorizo, queso fundido, maicitos, salsas."},
  {n:"Cerdo BBQ", p:17000, d:"Vegetales, papa francesa, salchicha, barriguero, chorizo, salsas, queso fundido.", f:1},
  {n:"Chicharrón", p:16000, d:"Vegetales, papa francesa, salchicha, queso fundido, chicharrón, ripio, madurito."},
  {n:"Pollo", p:17000, d:"Vegetales, papa francesa, salchicha, salsas, queso fundido, butifarra, pollo."}]},
 {id:"patacones", t:"Patacones", g:"rapida", pre:"Patacón", items:[
  {n:"Desmechada", p:18000, d:"Salsas, vegetales, carne desmechada, jamón, gouda, tocineta, queso, queso rallado."},
  {n:"Pollo", p:22000, d:"Salsas, vegetales, filete de pollo, jamón, gouda, tocineta, queso, queso rallado."},
  {n:"Solomito", p:24000, d:"Salsas, vegetales, solomito, jamón, gouda, tocineta, queso, queso rallado."},
  {n:"Cerdo", p:19000, d:"Salsas, vegetales, cerdo, jamón, gouda, tocineta, queso, queso rallado."},
  {n:"Mixto", p:30000, d:"2 proteínas de tu preferencia, vegetales, salsas, jamón, gouda, queso, tocineta, queso rallado.", o:{t:"Elige 2 proteínas", v:PROT, k:2}},
  {n:"Canoa", p:35000, d:"Solomito, filete, carne desmechada, chorizo, vegetales, salsas, jamón, gouda, queso.", o:{t:"¿Queso rallado o fundido?", v:["Queso rallado","Queso fundido"]}, f:1}]},
 {id:"arepas", t:"Arepas", g:"rapida", pre:"Arepa", items:[
  {n:"Solomito", p:23000, d:"Solomito, vegetales, salsas, jamón, gouda, tocineta, queso, queso rallado."},
  {n:"Cerdo", p:18000, d:"Cerdo al barril, vegetales, tocineta, salsas, queso frito."},
  {n:"Pollo", p:18000, d:"Filete de pollo, vegetales, salsas, jamón, gouda, tocineta, queso."},
  {n:"Carne Desmechada", p:18000, d:"Carne desmechada, vegetales, salsas, jamón, gouda, tocineta, queso."},
  {n:"Mixta", p:25000, d:"2 proteínas de tu preferencia, vegetales, salsas, queso, jamón, gouda.", o:{t:"Elige 2 proteínas", v:PROT, k:2}},
  {n:"Arepón", np:1, p:32000, d:"Pollo, res, desmechada, chorizo, salchicha, huevo cocido, vegetales, salsas, jamón, gouda, tocineta, queso, queso rallado."}]},
 {id:"enrollados", t:"Enrollados", g:"rapida", pre:"Enrollado", items:[
  {n:"Sencillo", p:20000, d:"1 proteína de tu preferencia, vegetales, salsas, papa francesa, jamón, gouda, tocineta, queso.", o:{t:"Elige la proteína", v:PROT}},
  {n:"Mixto", p:26000, d:"2 proteínas de tu preferencia, vegetales, salsas, papa francesa, jamón, gouda, tocineta, queso.", o:{t:"Elige 2 proteínas", v:PROT, k:2}}]},
 {id:"nuggets", t:"Nuggets", g:"rapida", items:[
  {n:"Nuggets de Pollo", p:11000, d:"Nuggets de pollo en cama de lechuga, papa francesa, salsas."}]},
 {id:"adiciones", t:"Adiciones", g:"extras", cp:1, pre:"Adición", items:[
  {n:"Papa francesa", p:5000},{n:"Solomito", p:8000},{n:"Cerdo", p:6000},{n:"Filete de pollo", p:6000},{n:"Queso gratinado", p:5000},
  {n:"Chicharrón", p:6000},{n:"Barriguero", p:8000},{n:"Desmechada", p:6000},{n:"Maíz", p:5000},{n:"Madurito", p:5000}]},
 {id:"bebidas", t:"Bebidas", g:"bebidas", cp:1, items:[
  {n:"Gaseosa 250 ml", p:3000},{n:"Gaseosa 400 ml", p:5000},{n:"Gaseosa 1 L", p:6000},{n:"Gaseosa 1.5 L", p:8000},
  {n:"Agua 600 ml", p:3000},{n:"Agua 1 L", p:4000},{n:"Jugo Hit", p:5000}]}
];
