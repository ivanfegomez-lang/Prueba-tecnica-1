# 🚀 User Management API

API RESTful desarrollada para la gestión de usuarios, que permite registro, autenticación y operaciones CRUD completas. Este proyecto forma parte de una prueba técnica enfocada en backend, implementando buenas prácticas de desarrollo y seguridad básica.

---

## 📌 Descripción

Este proyecto consiste en una API construida con Node.js y MongoDB que permite:

- Registrar usuarios con contraseña encriptada
- Autenticarse mediante JWT
- Gestionar usuarios (crear, consultar, actualizar y eliminar)

Está diseñada bajo una arquitectura modular, separando responsabilidades en controladores, servicios y modelos.

---

## 🛠️ Tecnologías utilizadas

### 🔙 Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- nodemon

### 🎨 Frontend
- ⚠️ No implementado (fuera del alcance final por entorno)

---

## ✅ Funcionalidades principales

- ✔ Registro de usuario
- ✔ Login con autenticación JWT
- ✔ Encriptación de contraseñas
- ✔ Obtener todos los usuarios
- ✔ Obtener usuario por ID
- ✔ Actualizar usuario
- ✔ Eliminar usuario
- ✔ Protección de datos sensibles (password no visible)

---

## 🧠 Arquitectura y características clave

- API RESTful estructurada
- Separación por capas:
  - Controllers
  - Services
  - Models
  - Routes
- Autenticación basada en JWT
- Manejo de errores centralizado
- Uso de variables de entorno
- Conexión a base de datos en la nube (MongoDB Atlas)

---

## 📁 Estructura del proyecto


PT1/
│
├── backend/
│ ├── src/
│ │ ├── config/
│ │ │ └── db.js
│ │ ├── controllers/
│ │ │ └── user.controller.js
│ │ ├── models/
│ │ │ └── user.model.js
│ │ ├── routes/
│ │ │ └── user.routes.js
│ │ ├── services/
│ │ │ └── user.service.js
│ │ └── app.js
│ │
│ ├── .env
│ ├── package.json
│ └── node_modules/
│
└── README.md


---

## ⚙️ Instalación

### 🔙 Backend

```bash
# Clonar repositorio
git clone <url-del-repositorio>

# Entrar al proyecto
cd PT1/backend

# Instalar dependencias
npm install

# Ejecutar servidor
npm run dev

Servidor disponible en:

http://localhost:3000
🔐 Variables de entorno

Crear un archivo .env en la raíz del backend:

PORT=3000
MONGO_URI=mongodb+srv://usuario:password@cluster.mongodb.net/testDB
JWT_SECRET=mi_secreto_super_seguro

🔒 Seguridad
Contraseñas encriptadas con bcrypt
Autenticación mediante JWT
Exclusión del campo password en respuestas (.select("-password"))
Uso de variables de entorno para datos sensibles
⚠️ Notas importantes
Se recomienda usar herramientas como Thunder Client o Postman para probar los endpoints
El proyecto está enfocado en backend, el frontend no fue implementado
Se utilizó MongoDB Atlas, por lo que se requiere conexión a internet
Para evitar errores en Windows, se recomienda trabajar fuera de OneDrive
👨‍💻 Autor

Ivan Felipe Gomez Montaña
Desarrollador en formación 