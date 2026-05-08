# SENATI Blog API

API REST desarrollada con Node.js, Express y MongoDB para la gestión de autores y artículos de un blog personal.

---

# Descripción del proyecto

SENATI Blog API permite administrar:

- Autores
- Artículos
- Relación entre autores y publicaciones
- CRUD completo mediante REST API
- Validaciones con Mongoose
- Manejo de errores HTTP

La aplicación sigue una arquitectura organizada por modelos, controladores y rutas.

---

# Tecnologías utilizadas

| Tecnología | Descripción |
|---|---|
| Node.js | Entorno de ejecución JavaScript |
| Express.js | Framework backend |
| MongoDB | Base de datos NoSQL |
| Mongoose | Modelado y validación de datos |
| Nodemon | Reinicio automático del servidor |
| CORS | Permitir solicitudes externas |
| dotenv | Variables de entorno |
| Postman | Pruebas de endpoints REST |

---

# Estructura del proyecto

```bash
senati-blog-api/
│
├── src/
│   ├── controllers/
│   │   ├── authorController.js
│   │   └── postController.js
│   │
│   ├── models/
│   │   ├── Author.js
│   │   └── Post.js
│   │
│   ├── routes/
│   │   ├── authorRoutes.js
│   │   └── postRoutes.js
│   │
│   └── index.js
│
├── .env
├── package.json
├── README.md
└── .gitignore