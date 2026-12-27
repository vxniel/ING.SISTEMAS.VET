# ING.SISTEMAS.VET

**Atlas Veterinario 3D**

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
| `datos.json` | Especies, sistemas, estructuras, patologías, imágenes y fuentes |
| `textos.json` | Textos completos de las fichas |
| `modelo-*.glb` | 16 modelos 3D: 4 especies por 4 sistemas |

## Sobre el login

Los usuarios se guardan en el navegador de cada persona, con la contraseña cifrada (PBKDF2). Separa las notas y el avance de cada usuario, pero no sincroniza entre equipos ni impide que alguien descargue los archivos del repositorio.

## Créditos y licencias

Reconstrucción de [Vet Atlas](https://github.com/Ketbome/vet-atlas), de Ketbome y colaboradores. No es el sitio oficial. Se rehízo la interfaz y se agregaron usuarios, notas, favoritos y avance.

- Código original: MIT, ver `LICENSE`.
- Textos: CC BY-SA 4.0, ver `LICENSE-CONTENT.md`.
- Modelos e imágenes: cada uno conserva su licencia, indicada en la app. Algunos huesos del perro son CC BY-NC: **uso no comercial solamente**.

Material de estudio. No reemplaza el diagnóstico ni la consulta veterinaria.
