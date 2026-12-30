# ING.SISTEMAS.VET

**Mapa Clickeable General**

Atlas de anatomía de perro, gato, vaca y caballo en 3D, con usuarios, notas, favoritos y avance.

## Publicar en GitHub Pages

1. Crea un repositorio y sube todos los archivos de esta carpeta a la raíz, sin subcarpetas.
2. En Settings > Pages elige "Deploy from a branch", rama `main`, carpeta `/ (root)`.
3. Abre `https://TU-USUARIO.github.io/TU-REPOSITORIO/`.

No funciona abriendo `index.html` con doble clic: necesita estar en un servidor.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Interfaz, login y lógica de la app |
| `visor3d.js` | Motor 3D (incluye three.js, camera-controls, three-mesh-bvh y Fuse.js, con sus licencias al final del archivo) |
| `asistente.js` | Asistente: voz, preguntas, quiz y conexión opcional con Claude |
| `datos.json` | Especies, sistemas, estructuras, patologías, imágenes y fuentes |
| `secciones.js` | Secciones Reforzamiento y Buscador |
| `reforzamiento.json` | Banco de preguntas de los quizzes |
| `version.txt` | Número de la versión publicada |
| `textos.json` | Textos completos de las fichas |
| `bioquimica.html` y `bioquimica.json` | Mapa Bioquímica 3D: ruta de estudio, cuerpo, célula, conceptos y calculadora |
| `canino.html` y `canino.json` | Mapa Anatomía canina 3D: ruta de estudio, huesos, músculos, órganos, conceptos y galería |
| `mapas3d.js` | Motor de esos dos mapas (three.js y meshoptimizer) |
| `conceptos.json` | Conceptos de los dos mapas para el Buscador y el asistente |
| `modelo-*.glb` | 16 modelos 3D: 4 especies por 4 sistemas |

## Al publicar un cambio

Cambia el número en `version.txt` y en la constante `VERSION` de `index.html` (deben ser iguales). Así los navegadores cargan solos la versión nueva.

## Asistente

- Lee en voz alta cada pieza al tocarla (se puede apagar), desde un texto seleccionado o desde un subtítulo.
- Sin clave responde con los textos del atlas, controla el visor y arma quizzes.
- Con una clave de la API de Claude responde preguntas abiertas de veterinaria. Cada persona pega la suya en Ajustes y queda solo en su navegador. **Nunca escribas una clave en estos archivos: el repositorio es público.**

## Sobre el login

Los usuarios son fijos y están definidos en `index.html` (constante `USUARIOS`); desde la app no se pueden crear. Las notas y el avance se guardan en el navegador de cada persona y no se sincronizan entre equipos.

El login separa a los usuarios, pero no es seguridad real: el repositorio es público y los archivos se pueden descargar sin iniciar sesión.

## Créditos y licencias

Reconstrucción de [Vet Atlas](https://github.com/Ketbome/vet-atlas), de Ketbome y colaboradores. No es el sitio oficial. Se rehízo la interfaz y se agregaron usuarios, notas, favoritos y avance.

- Código original: MIT, ver `LICENSE`.
- Textos: CC BY-SA 4.0, ver `LICENSE-CONTENT.md`.
- Modelos e imágenes: cada uno conserva su licencia, indicada en la app. Algunos huesos del perro son CC BY-NC: **uso no comercial solamente**.

Material de estudio. No reemplaza el diagnóstico ni la consulta veterinaria.
