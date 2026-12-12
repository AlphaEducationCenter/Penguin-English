# Penguin English · sitio web

Sitio de una sola página para Penguin English, escuela de inglés para niños y jóvenes en Monterrey (parte de ALPHA Education Center). Está pensado para papás e hijos y muestra lo que ofrece la escuela.

Es un sitio estático: no necesita servidor, base de datos ni instalación.

## Qué tiene

- Portada con el pingüino, tarjetas de palabras que se voltean y botón directo a WhatsApp.
- Nosotros y los 3 pasos: examen de nivel, programa y certificado.
- Niveles: el pingüino salta por los 10 bloques según la experiencia del alumno.
- Método: explorador de las 8 inteligencias múltiples, se recorre una por una sin repetir.
- Lo que ofrecemos, con fotos reales.
- Zona de juego: Adivina y Spelling Bee, con voz en inglés.
- Preguntas de papás.
- 10 planteles con buscador, WhatsApp y "Cómo llegar".
- Formulario que abre WhatsApp con el mensaje listo para el plantel elegido.

## Estructura

```
index.html        la página
css/styles.css    estilos
js/main.js        interacciones y datos (planteles, inteligencias, juego)
img/              fotos y logo, guardados en el repositorio
```

Las tipografías (Baloo 2 y Lexend) se cargan desde Google Fonts. Todo lo demás es local.

## Verlo en tu computadora

Abre `index.html` con doble clic en el navegador. Si prefieres un servidor local:

```
python3 -m http.server 8000
```

y entra a `http://localhost:8000`.

## Publicarlo con GitHub Pages

1. Sube estos archivos a la raíz de un repositorio.
2. En el repositorio entra a **Settings > Pages**.
3. En **Source** elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`, y guarda.
4. En uno o dos minutos GitHub muestra la dirección del sitio en esa misma pantalla.

En una cuenta gratuita, GitHub Pages solo funciona con repositorios públicos.

## Qué revisar antes de usarlo en serio

- **WhatsApp por plantel:** los números vienen del sitio de muestra. Cinco planteles (Florida, Tauro, Medicina, Santa Catarina y Cumbres) usan el número general. Para cambiarlos, edita la constante `B` al inicio de la sección de WhatsApp en `js/main.js`; el último dato de cada plantel es su número con 52 al inicio.
- **Número general:** constante `GEN` en `js/main.js`.
- **Precios y horarios:** todavía no están en el sitio; la pregunta frecuente manda a pedirlos por WhatsApp.
- **Movimiento reducido:** si el dispositivo pide menos animaciones, el sitio las acorta pero no las quita.
