# Hola Fast Food · Carta digital con pedidos por WhatsApp

Carta web de **Hola Fast Food** (Montelíbano, Córdoba). El cliente arma su pedido desde el celular y lo envía por WhatsApp al restaurante, completo y con el total sumado.

**Sitio:** https://hola-fast-food.vibrasgrill.workers.dev

---

## Qué hace

- Carta completa por categorías: Para compartir, Comida rápida, Adiciones y Bebidas.
- Cada categoría se desliza de forma horizontal, como en las apps de domicilios, para que la página no sea tan larga.
- Buscador, platos destacados ("Para antojarse") y accesos rápidos por categoría.
- Ficha de cada plato con opciones (combo o unidad, relleno, proteínas a elegir), cantidad y notas.
- Carrito con total automático, botón para vaciarlo y sugerencia de bebida.
- Horario de atención con aviso de abierto o cerrado (hora de Colombia).
- Entrega a **domicilio** o para **recoger**.
- Pago en **efectivo** o por **transferencia**, con QR y llave para copiar.
- Envía el pedido ordenado al WhatsApp del negocio.

### Reglas de pedido

| Entrega | Pago | Qué pasa |
|---|---|---|
| Domicilio | Efectivo | Paga al recibir. |
| Domicilio | Transferencia | Paga antes y envía el comprobante por WhatsApp. |
| Recoger | Efectivo | Se prepara cuando el cliente avisa que va en camino. |
| Recoger | Transferencia | Paga antes y envía el comprobante por WhatsApp. |

La página **no guarda datos** de los clientes ni procesa pagos. Todo llega por WhatsApp al restaurante.

---

## Estructura del proyecto

```
hola-fast-food/
├── public/              ← Lo que se publica en internet
│   ├── index.html       ← Diseño y funcionamiento (casi nunca se toca)
│   ├── menu.js          ← CARTA Y CONFIGURACIÓN (lo que se edita)
│   ├── logo.svg         ← Logo del restaurante (vector)
│   └── pago-qr.png      ← QR de pago por transferencia (de prueba)
├── marca/               ← Material de marca (no se publica)
│   ├── logo-hola-fast-food.svg
│   └── logo-hola-fast-food-HD.png
├── wrangler.jsonc       ← Configuración de Cloudflare
└── README.md
```

---

## Cómo hacer cambios

Casi todo se cambia en **`public/menu.js`**. Al guardar en GitHub, Cloudflare publica la nueva versión sola en uno o dos minutos (cuando el repositorio esté conectado).

### Cambiar un precio

Busca el plato y cambia el número después de `p:` (sin puntos ni signo de pesos):

```js
{n:"Sencilla", p:21000, ...}   // $21.000
{n:"Sencilla", p:23000, ...}   // $23.000
```

### Opciones con precios distintos

`v` son las opciones y `pr` sus precios, **en el mismo orden**:

```js
o:{t:"¿Combo o unidad?", v:["Combo de 3","Unidad"], pr:[15000,5000]}
```

### Elegir varias opciones

`k` es cuántas debe marcar el cliente:

```js
o:{t:"Elige 2 proteínas", v:PROT, k:2}
```

La lista de proteínas (`PROT`) está al inicio de la carta en `menu.js`.

### Agregar un plato

Copia una línea parecida dentro de la categoría y cambia los datos:

```js
{n:"Nombre del plato", p:20000, d:"Ingredientes o descripción."},
```

### Quitar un plato

Borra su línea completa, la que empieza con `{n:` y termina con `},`.

### Destacar un plato en "Para antojarse"

Agrega `f:1`:

```js
{n:"Hola", p:52000, d:"...", f:1},
```

### Poner foto a un plato

1. Sube la foto a la carpeta `public/`, por ejemplo `picada-hola.jpg`. Lo ideal es una foto cuadrada y que pese poco, menos de 300 KB.
2. Agrega `img:"picada-hola.jpg"` al plato:

```js
{n:"Hola", p:52000, d:"...", img:"picada-hola.jpg"},
```

### Cambiar el WhatsApp, la llave de pago o quitar la etiqueta de demo

Al inicio de `menu.js`:

```js
window.CONFIG = {
  WHATSAPP: "573001234567",     // 57 + celular, sin espacios ni "+"
  llavePago: "@holafastfood",   // llave o número de cuenta
  demo: false                   // false = sin etiqueta "Versión demo"
};
```

### Cambiar el QR de pago

Reemplaza `public/pago-qr.png` por el QR real del negocio, con el **mismo nombre de archivo**.

### Antes de guardar

- Cada plato termina en `},` (con coma).
- No se borraron llaves `{ }`, corchetes `[ ]` ni comillas `" "`.
- Los precios van sin puntos: `22000`, no `22.000`.

Si algo se daña, en GitHub puedes volver a la versión anterior desde el historial del archivo (**History**).

---

## Publicación

Se publica en **Cloudflare Workers** (plan gratis), igual que Vibras Grill.

- **Automática:** cada cambio guardado en la rama principal se publica solo (Worker `hola-fast-food`, conectado a este repositorio).
- **Manual (desde el PC):** con Node.js instalado, desde la carpeta del proyecto:
  ```
  npx wrangler deploy
  ```

### Probar antes de publicar (opcional)

```
npx wrangler dev
```

Abre la dirección local que aparece en la terminal.

---

## Pendientes antes de la entrega final

- [ ] Número de WhatsApp del negocio en `CONFIG.WHATSAPP`
- [ ] QR de pago real (`public/pago-qr.png`) y llave en `CONFIG.llavePago`
- [ ] `CONFIG.demo` en `false`
- [ ] Confirmar qué proteínas se pueden elegir en los platos "de tu preferencia"
- [ ] Dirección del local
- [ ] Tarifas o zonas de domicilio
- [ ] Festivos: la página no los detecta y puede mostrar "cerrado" después de las 11:30 p. m.
- [ ] Fotos de los platos
- [ ] Imagen para compartir el enlace (og.jpg)
- [ ] Revisar textos y precios con el dueño
- [ ] Pruebas en Android, iPhone y navegador de Instagram

---

## Seguridad

- Cuentas de Cloudflare y GitHub con contraseña fuerte y **verificación en dos pasos**.
- No subir contraseñas ni datos privados a este repositorio.
- Lo ideal es que el repositorio sea **privado**.

---

Desarrollado por **Jorge Andrés Fortich Ordosgoitia**, ingeniero de sistemas.
