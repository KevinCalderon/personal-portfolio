# Portfolio de Kevin Calderón Maceda

Portfolio personal en Angular con proyectos de desarrollo de software, IA generativa y sistemas embebidos. Incluye formación, habilidades técnicas, idiomas y contacto.

## Desarrollo local

Necesitas Node.js 24 y npm.

```bash
npm ci
npm start
```

Abre [http://localhost:4200/](http://localhost:4200/). El servidor recarga la página cuando cambias el código.

## Compilación de producción

```bash
npm run build
```

Los archivos que puedes servir desde un alojamiento estático se generan en `dist/portfolio/browser/`.

## Cómo editar el contenido

- `src/main.ts` contiene los proyectos, sus enlaces, las tecnologías y la formación.
- `src/portfolio.html` contiene la presentación, los idiomas y el contacto.
- `src/styles.css` contiene los estilos y el diseño adaptable.
- `src/index.html` contiene el título y la descripción de la página.

El CV de referencia está en la raíz del proyecto. La compilación solo incluye los archivos de la web.
