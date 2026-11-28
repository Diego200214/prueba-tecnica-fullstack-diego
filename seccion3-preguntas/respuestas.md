1) PREGUNTA 1: ARQUITECTURA DE BACKEND
Las principales diferencias entre Express y NestJS se encuentran en la organización y en su estructura.
NestJS tiene una estructura más organizada dividida por módulos, controladores y servicios. Esto ayuda a tener el código organizado y mantenerlo en control. Sus aplicaciones son mayor parte en sistemas empresariales y aplicaciones a gran escala o con mayor dificultad.
Mientras que, Express es flexible permite al desarrollador decidir su organización. Por lo tanto es una buena opción para api pequeñas, microservidores o servidores web donde se requiere menos estructura inicial.
Mi recomendación es usar Express en proyectos sencillos y/o pequeños donde se busca rapidez de desarrollo y mientras NetJS sería una alternativa para proyectos complicados o grandes para una mejor organización.

2) PREGUNTA 2: BASE DE DATOS
La principal diferencia entre una base de datos relacional y no relacional se encuentra la la forma de almacenar y organizar la información o los datos.
Las bases de datos relacionales, organiza los datos mediante tablas, columnas y filas, las cuales permiten relaciones entre diferentes tablas. Esto facilita mantener la información y organizada.
Mientras las bases de datos no relacionales utilizan documentos para almacenar información y ofrece una estructura más flexible, ya que no requiere organizar todos los documentos o datos.
Para elegir una base de datos para aplicación de tareas a gran escala tomaría la cantidad o el volumen de la información, las relaciones entre los datos, los tipos de consultas y el crecimiento esperado de la aplicación.
En mi caso, elegiría PostgreSQL si se requiere manejar relaciones entre usuarios y permisos, aunque MongoDB también es una buena alternativa si se requiere mayor flexibilidad de los documentos.


3) PREGUNTA 3: SEGURIDAD Y MIDDLEWARE
Un middleware es una función de autenticación que verifica el token de una petición HTTP antes de dar el acceso a una ruta. Si es válido permite continuar, de lo contrario manda un error.
JWT (JSON Web token) permite autenticar usuarios mediante token, que el cliente envía en cada petición. Se usa API REST porque permite validar usuarios

4) PREGUNTA 4: GESTION DEL ESTADO GLOBAL EN FRONTEND
Pinia es un estado global que permite enfocar y compartir información en diferentes componentes de una aplicación. Mientras props evita tener que pasar información entre múltiples componentes, facilitando la organización y mantenimiento del código.

5) PREGUNTA 5: ESTRATEGIAS DE RENDERIZADO
SPA es una aplicación que carga una página inicial y actualiza su contenido.
SSR genera el contenido HTML desde el servidor antes de enviarlo al navegador.
En Nuxt 3, SSR ofrece ventajas como facilitar los motores de búsqueda y mejoras su potencial, porque el navegador recibe contenido HTML.


