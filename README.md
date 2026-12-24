<div align="center">

# 🍝 Sugo

**Una página de restaurante que se mueve con el scroll. La mesa gira con todos los platos y la salsa chorrea hasta cambiar el color.**

Astro · TypeScript estricto · GSAP · Probada en computadora y celular

[Empieza aquí](#empieza-en-un-minuto) · [Hazla tuya](#hazla-tuya) · [Prompts](#prompts) · [Cómo funciona](#cómo-funciona) · [Código](#cómo-está-hecho-el-código) · [Publícala](#publícala)

<img src="screenshots/demo.webp" alt="Recorrido por la página Sugo" width="100%">

</div>

Es una página de ejemplo para un restaurante de pasta, hecha con Claude Code. Sirve también para cafeterías, panaderías o cualquier menú con varios platos. Aquí está todo: el código, las fotos y los prompts para hacer la tuya.

## Lo que trae

<table>
<tr>
<td width="50%"><img src="screenshots/1.jpg" alt="Portada"><br><b>Portada</b><br>La mesa gira y trae el plato siguiente mientras la salsa baja.</td>
<td width="50%"><img src="screenshots/2.jpg" alt="Carta"><br><b>Carta</b><br>Cada plato tapa al anterior, como hojas apiladas.</td>
</tr>
<tr>
<td width="50%"><img src="screenshots/3.jpg" alt="El salón"><br><b>El salón</b><br>El restaurante se abre dentro de un arco hasta llenar la pantalla.</td>
<td width="50%"><img src="screenshots/4.jpg" alt="El pedido"><br><b>El pedido</b><br>La mesa vista desde arriba. Tocas un plato y se suma a la cuenta.</td>
</tr>
<tr>
<td width="50%"><img src="screenshots/5.jpg" alt="La reserva"><br><b>La reserva</b><br>Un formulario que prepara el mensaje.</td>
<td width="50%"><img src="screenshots/6.jpg" alt="Cierre"><br><b>Cierre</b><br>El nombre gigante con los ingredientes flotando.</td>
</tr>
</table>

**En el celular** cada sección se reacomoda:

<img src="screenshots/mobile.jpg" alt="La página Sugo en el celular" width="100%">

## Empieza en un minuto

Necesitas [Node.js](https://nodejs.org) 22.12 o más nuevo.

```bash
git clone https://github.com/jhonreynoso/animated-pasta-restaurant-website.git
cd animated-pasta-restaurant-website
npm install
npm run dev
```

Abre `http://localhost:4321`. Cada cambio que guardes se ve al instante.

## Hazla tuya

### El camino corto: que lo haga la IA

Abre [Claude Code](https://claude.com/claude-code) dentro de la carpeta, pega [este prompt](prompts/3-your-brand.md) y dale tu marca, tus productos y tus fotos.

### El camino manual

**1. Haz tus fotos.** Usa [los prompts de imágenes](prompts/1-images.md) en Gemini o ChatGPT. Los platos van **a 45 grados, en el mismo tipo de plato y del mismo tamaño**. Por eso se piden en el mismo chat, copiando la primera foto.

**2. Quítales el fondo.** Pon tus fotos con fondo blanco en una carpeta `mis-fotos` y ejecuta:

```bash
pip install pillow numpy scipy
python3 tools/remove_background.py mis-fotos src/assets/images/dishes
```

El programa recorta un solo producto por foto, así que pide los ingredientes sueltos de uno en uno. Los ingredientes sueltos van en `src/assets/images/ingredients`. El salón no lleva recorte: guárdalo como `src/assets/images/scenery/dining-room.webp`.

**3. Cambia los datos.** Todo lo que se lee está en `src/data`. Los productos están en [`dishes.ts`](src/data/dishes.ts):

| Campo                                  | Qué es                                                             |
| -------------------------------------- | ------------------------------------------------------------------ |
| `id`                                   | Nombre de la foto en `src/assets/images/dishes`                    |
| `word`                                 | La palabra gigante detrás de la mesa                               |
| `name`, `description`, `price`         | Lo que se lee en la portada y en la carta                          |
| `colors`                               | Fondo (`background`), textos (`text`) y palabra gigante (`accent`) |
| `floatingIngredients`                  | Los cuatro ingredientes que flotan                                 |
| `blurredIngredient`, `tableIngredient` | El ingrediente borroso de adelante y el que va sobre la madera     |
| `startingQuantity`                     | Cuántos aparecen ya sumados en el pedido                           |

La mesa se reparte sola: si agregas o quitas un plato, los demás se acomodan. Los ingredientes están en [`ingredients.ts`](src/data/ingredients.ts) y el resto de los textos, en [`site.ts`](src/data/site.ts).

**4. Revísala en tu celular** antes de enseñarla.

## Prompts

| Prompt                                        | Para qué                                                 |
| --------------------------------------------- | -------------------------------------------------------- |
| [Imágenes](prompts/1-images.md)               | Hacer todas las fotos con la misma luz y el mismo ángulo |
| [Página desde cero](prompts/2-page.md)        | Pedir una página parecida, sección por sección           |
| [Adaptar a tu marca](prompts/3-your-brand.md) | Cambiar este código sin tocarlo tú                       |

## Cómo funciona

<details>
<summary><b>La mesa que gira</b></summary>

No es 3D. Los platos se mueven sobre un círculo aplastado: el del frente crece y los de atrás se achican. Así nunca se ven inclinados.

</details>

<details>
<summary><b>La salsa que chorrea</b></summary>

Es una capa que baja con chorros de distinto ancho y largo que se le adelantan, cada uno con la punta redonda.

</details>

<details>
<summary><b>Las hojas de la carta</b></summary>

Cada panel se queda quieto mientras el siguiente lo cubre. El de abajo se oscurece y sube más despacio.

</details>

<details>
<summary><b>El salón</b></summary>

Una sola foto recortada en forma de arco. El scroll agranda el recorte.

</details>

<details>
<summary><b>Las letras</b></summary>

Cada letra es una etiqueta aparte, para que entren y salgan una por una.

</details>

Si alguien tiene activado "reducir movimiento" en su equipo, la página muestra todo el contenido sin las animaciones.

## Cómo está hecho el código

Cada sección es un componente de [Astro](https://astro.build) con su HTML y sus estilos. El navegador recibe el HTML ya hecho y solo descarga el JavaScript de las animaciones.

```text
src/
  pages/        La página: solo une las secciones
  layouts/      Metadatos, tipografías y precarga
  components/   Una carpeta por sección
  data/         Productos, precios y textos, con tipos
  scripts/      Una carpeta por comportamiento
  assets/       Las fotos
  styles/       Variables y estilos generales
tests/          Pruebas en el navegador
tools/          Quitar el fondo de las fotos
prompts/        Los prompts, listos para copiar
```

| Comando            | Qué hace                                               |
| ------------------ | ------------------------------------------------------ |
| `npm run dev`      | Abre la página mientras trabajas                       |
| `npm run build`    | Revisa los tipos y crea la versión final en `dist/`    |
| `npm run check`    | Formato, ESLint, Stylelint, tipos y pruebas unitarias  |
| `npm run test:e2e` | Pruebas en el navegador, con revisión de accesibilidad |

La primera vez, instala el navegador de las pruebas con `npx playwright install chromium`. GitHub repite todas las revisiones en cada cambio.

## Publícala

**Con GitHub Pages:**

1. Entra a **Settings**, luego a **Pages**, y en **Source** elige **GitHub Actions**.
2. Entra a **Actions**, abre **Deploy to GitHub Pages** y presiona **Run workflow**.

Con una cuenta gratis, el repositorio debe ser público.

**Con Netlify:** corre `npm run build` y arrastra la carpeta `dist` a [Netlify Drop](https://app.netlify.com/drop).

## Si algo no sale bien

| Problema                            | Solución                                                                                                       |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| La página avisa que falta una foto  | Revisa que el archivo esté en `src/assets/images` y se llame igual que en los datos, con las mismas minúsculas |
| Queda sombra alrededor del producto | Agrega `--color 48` al comando que quita el fondo                                                              |
| El recorte se come un borde claro   | Agrega `--color 16`                                                                                            |
| La palabra gigante no cabe          | Usa una más corta                                                                                              |

## Antes de usarla con un cliente

- El pedido suma, pero no cobra ni envía nada.
- El formulario de reserva solo prepara un texto. No lo envía ni lo guarda.
- La marca, los textos y los precios son inventados. Cámbialos todos.
- Usa fotos reales del negocio cuando las tengas. Una foto de IA no debe prometer un plato distinto al que se sirve.

## Más páginas como esta

- 🍕 [Brasa, una pizzería](https://github.com/jhonreynoso/animated-pizza-website)
- 🍊 [Pulpa, una barra de jugos](https://github.com/jhonreynoso/animated-juice-bar-website)

## Créditos

Hecha por [@jhonreynoso.ai](https://www.instagram.com/jhonreynoso.ai/) con Claude Code. Las fotos se generaron con Gemini. Está construida con [Astro](https://astro.build) y las animaciones usan [GSAP](https://gsap.com), que tiene [su propia licencia](https://gsap.com/standard-license).
