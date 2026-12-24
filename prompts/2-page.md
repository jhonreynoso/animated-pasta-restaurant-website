# Prompt para hacer una página como Sugo

Cambia lo que está en MAYÚSCULAS, pégalo en Claude Code y pon tus fotos en `src/assets/images/`.

```text
Actúa como diseñador web y desarrollador front-end. Construye una página de una sola pantalla larga para MARCA, un RESTAURANTE que vende PRODUCTO.

IMÁGENES
En src/assets/images/ tengo NÚMERO fotos de mis platos a 45 grados, una mesa redonda vista desde arriba, un plato pintado visto de frente y varios ingredientes sueltos, todo con fondo transparente. También una foto horizontal del salón. Úsalas tal cual, sin deformarlas. Si te falta alguna y tienes un generador conectado, dime primero cuánto cuesta y espera mi aprobación.

TECNOLOGÍA
Astro con TypeScript estricto y GSAP con ScrollTrigger, instalados con npm. Sin React ni otros frameworks de interfaz.
- Un componente .astro por sección, con su HTML y sus estilos. La página solo los une.
- Los productos y los textos en src/data, con tipos, para que yo pueda cambiarlos sin tocar lo demás.
- Las animaciones en src/scripts, un módulo por comportamiento. Separa los cálculos puros de lo que toca la pantalla.
- Nombres de código en inglés, sin innerHTML, sin any y sin números mágicos.
- ESLint, Stylelint, Prettier, pruebas unitarias con Vitest y de navegador con Playwright en computadora y celular, y revisión de accesibilidad con axe.

SECCIÓN 1, LA MESA QUE GIRA
- Una mesa de madera en perspectiva, con todos los platos encima. El plato del frente se ve grande; los del fondo, pequeños y detrás.
- Al cambiar de plato, la mesa gira y trae el siguiente al frente. Los platos nunca se inclinan ni se ponen de cabeza.
- Al mismo tiempo, el color nuevo baja desde arriba como salsa que chorrea: chorros de distinto grosor y largo, con punta redonda, un brillo pequeño y una capa medio transparente que se adelanta. Termina cubriendo todo el fondo.
- Detrás de la mesa, de pie, el plato pintado, que gira con ella. Sobre la madera, entre plato y plato, ingredientes pequeños con su sombra.
- A un lado, la lista de ingredientes con su foto y el número del plato: 01 de 5.
- Detrás de la mesa, el nombre del plato en letras enormes, que entran una por una.
- Ingredientes flotando, uno de ellos borroso y muy cerca, para dar profundidad.
- Flechas, tocar un plato para traerlo, y cambio automático con botón de pausa.

SECCIÓN 2, LA CARTA
Un panel de pantalla completa por plato, cada uno de su color. Al bajar, cada panel tapa al anterior como hojas apiladas. El panel tapado se oscurece y sube más despacio. El plato entra girando un poco, con dos ingredientes que se mueven a otra velocidad y el nombre gigante solo en contorno.

SECCIÓN 3, EL SALÓN
La foto empieza dentro de un arco y, con el scroll, el arco se abre hasta llenar la pantalla. Luego se oscurece y aparece una FRASE CORTA palabra por palabra.

SECCIÓN 4, LA CINTA
Una fila de platos que pasa de lado sobre una banda, movida por el scroll.

SECCIÓN 5, EL PEDIDO
La pantalla se queda fija con la mesa vista desde arriba, cortada por el borde. Entra subiendo desde abajo, con un sol de rayos detrás. El scroll la hace girar y los platos se mantienen derechos. Al tocar un plato se suma al pedido, con botones para sumar y restar, y el total a la vista.

SECCIÓN 6, RESERVA Y CIERRE
Un formulario corto (nombre, personas, día y hora) que prepara el mensaje de la reserva. No lo envíes a ningún lado: muéstralo para copiarlo. Al final, el nombre de la marca gigante, con ingredientes que caen encima.

REGLAS
- El menú de arriba se convierte en una pastilla fija al bajar.
- Que se vea bien en celular (390 px) y en computadora (1366 px). Ninguna palabra cortada por el borde ni texto encima de un plato, también con el nombre más largo.
- Si la persona tiene activado "reducir movimiento", muestra todo sin animaciones.
- No inventes testimonios, premios ni cifras.
- Cuando termines, abre la página, toma capturas de cada sección en los dos tamaños, prueba el pedido y la reserva, y corrige lo que se vea mal antes de entregármela.
```
