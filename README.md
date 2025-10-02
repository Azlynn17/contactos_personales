# 📒 Aplicación de Gestión de Contactos Personales

Una aplicación full-stack para gestionar contactos personales desarrollada con React, Node.js, Express y MongoDB.

## 🚀 Características
- ✅ Crear nuevos contactos
- ✅ Listar todos los contactos
- ✅ Eliminar contactos existentes
- ✅ Interfaz responsive y amigable
- ✅ Validación de campos
- ✅ Confirmación antes de eliminar

## 🛠️ Tecnologías Utilizadas
- **Frontend**: React 18, Axios, CSS
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Herramientas**: Git, GitHub, dotenv

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js (v14 o superior)
- MongoDB (local o Atlas)
- Git

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/contactos_personales.git
cd contactos_personales
```

### 2. Configurar el Backend
```bash
cd backend
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus configuraciones

# Ejecutar en modo desarrollo
npm run dev
```

### 3. Configurar el Frontend
```bash
cd frontend
npm install

# Ejecutar la aplicación
npm start
```

### 🔧 Configuración de Variables de Entorno
Crear archivo `.env` en la carpeta backend:

```env
MONGODB_URI=mongodb://localhost:27017/contactosdb
PORT=4000
NODE_ENV=development
```

### 🎯 Endpoints del API
- `GET /api/contactos` - Obtener todos los contactos
- `POST /api/contactos` - Crear nuevo contacto
- `DELETE /api/contactos/:id` - Eliminar contacto
- `GET /api/health` - Verificar estado del servidor

### 👥 Equipo de Desarrollo
- Cesar Guerrero Hernández
- Sharol Aline Garduño Salinas

### 📋 Estructura del Proyecto
```
contactos_personales/
├── backend/          # Servidor Node.js/Express
├── frontend/         # Aplicación React
└── README.md
```

### 🚀 Despliegue
#### Backend (Heroku/Railway)
```bash
# Configurar variables de entorno en la plataforma
MONGODB_URI=tu_url_de_mongodb_atlas
```
#### Frontend (Vercel/Netlify)
```bash
npm run build
```

### 📄 Licencia
MIT License
