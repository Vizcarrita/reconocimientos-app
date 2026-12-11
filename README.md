# HexaReconoce · Reconocimientos Hexagon

Aplicación web para que los trabajadores de Hexagon reconozcan públicamente el buen trabajo de su equipo.

## Contenido

1. [Tecnologías](#tecnologías)
2. [Instalación y uso](#instalación-y-uso)
3. [Estructura de carpetas](#estructura-de-carpetas)
4. [Estilos](#estilos)


## Tecnologías

- Angular 22 (componentes standalone, signals, formularios reactivos)
- Tailwind CSS 4
- Vitest para pruebas unitarias

## Instalación y uso

Requisitos: Node.js 22 o superior y npm.

```bash
npm install     # instalar dependencias
npm start       # servidor de desarrollo en http://localhost:4200
npm test        # pruebas unitarias
npm run build   # compilación de producción en dist/
```

## Estructura de carpetas

```
src/
  styles.css                 Tailwind y paleta de colores (@theme)
  app/
    app.routes.ts            rutas de la aplicación
    core/                    piezas únicas de la app
      layout/                menú lateral y barra móvil
      models/                tipos y catálogo de valores
      services/              estado y persistencia de reconocimientos
    features/                una carpeta por vista
      auth/                  login
      inicio/                muro de reconocimientos
      reconocer/             formulario
      ranking/               ranking
    shared/ui/               componentes reutilizables
```

## Estilos

Los colores de la marca están definidos como tokens de Tailwind en `src/styles.css`, así que se usan como cualquier clase: `bg-navy`, `text-cian`, `text-lima`, `border-linea`, `text-gris`, etc. No se usan archivos CSS por componente.

