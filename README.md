# prueba-tecnica-fullstack-diego
## Referencias consultadas

**SECCIÓN 1: EJERCICIOS LÓGICO - MATEMÁTICO**
**EJERCICIO 1:**
Para desarrollar el ejercicio 1 se consultó la documentación de JavaScript:

- [MDN – String.prototype.split()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/String/split)
- [MDN – Array.prototype.map()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/map)
- [MDN – Array.prototype.reverse()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/reverse)
- [MDN – Array.prototype.join()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/join)


**EJERCICIO 2:**
Para desarrollar el ejercicio 2 se consultó la documentación de JavaScript:

- [MDN – Set](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Set)
- [MDN – Array.prototype.filter()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)


# Declaración de uso de Inteligencia Artificial

Durante el desarrollo de la prueba técnica se utilizó ChatGPT (OpenAI) como herramienta de apoyo para aclarar conceptos de JavaScript, comprender el funcionamiento de los métodos `split()`, `map()`, `filter()` y `Set`, así como recibir orientación para revisar la lógica de las soluciones.

La documentación técnica de los métodos utilizados también fue consultada mediante MDN Web Docs.

El desarrollo, comprensión y validación de las soluciones fueron realizados por el autor.


# API de Gestión de Tareas

## Descripción
API REST desarrollada con NestJS, TypeORM y PostgreSQL para administrar tareas.

## Tecnologías
- Node.js
- NestJS
- TypeScript
- PostgreSQL
- TypeORM

## Instalación

```bash
npm install
```

## Configuración
Configurar la conexión a PostgreSQL en `src/app.module.ts`.

Crear una base de datos llamada `api_tareas`.

## Ejecutar el proyecto

```bash
npm run start:dev
```

## Endpoints

Todas las rutas requieren el encabezado `x-token`.

| Método | Ruta | Descripción |
|---|---|---|
| POST | /tasks | Crear tarea |
| GET | /tasks | Listar tareas |
| GET | /tasks/:id | Consultar tarea |
| PATCH | /tasks/:id | Actualizar tarea |
| DELETE | /tasks/:id | Eliminar tarea |

## Autenticación

Agregar el encabezado:

`x-token: mi-token-secreto`

Las peticiones sin token válido reciben `401 Unauthorized`.

## Campos de una tarea

- id
- titulo
- descripcion
- completado
- fechaCreacion

# Aplicación de Lista de Tareas

## Descripción

Aplicación web desarrollada con Vue y Nuxt 3 que consume la API del Ejercicio 1. Permite crear, consultar, editar, actualizar el estado y eliminar tareas.

## Tecnologías

- Node.js
- Vue 3
- Nuxt 3
- TypeScript
- Pinia
- Bootstrap 5
- PostgreSQL (mediante la API del Ejercicio 1)

## Instalación

```bash
npm install
```

## Ejecutar el proyecto

```bash
npx nuxt dev --port=3001
```

La aplicación estará disponible en:

http://localhost:3001

## Conexión con la API

La aplicación consume la API del Ejercicio 1, disponible en:

http://localhost:3000

Las peticiones utilizan el encabezado de autenticación `x-token`.

## Referencias consultadas – Frontend

- [Nuxt 3 – Documentación oficial](https://nuxt.com/docs/3.x): estructura y configuración de la aplicación.
- [Vue.js – Documentación oficial](https://vuejs.org/guide/introduction.html): componentes, directivas y reactividad.
- [Pinia – Documentación oficial](https://pinia.vuejs.org/): administración del estado global.
- [Bootstrap 5 – Documentación oficial](https://getbootstrap.com/docs/5.3/): estilos y componentes de interfaz.
- [Bootstrap – Cards](https://getbootstrap.com/docs/5.3/components/card/): tarjetas para organizar las tareas.
- [Bootstrap – Badges](https://getbootstrap.com/docs/5.3/components/badge/): etiquetas visuales para identificar el estado de las tareas.
