# Login Users 👤

Una **aplicación web interactiva** diseñada para simular el proceso de autenticación de usuarios, permitiendo explorar datos de perfil y publicaciones en tiempo real. 

## 👀 Vistas

* **Login (`/`):** Botón de acceso que selecciona un usuario de forma aleatoria por su ID para simular el inicio de sesión y desbloquear las demás vistas.

* **Posts (`/posts`):** Explora la lista de publicaciones con su título y contenido.

* **Comentarios (`/comentarios/:id`):** Muestra la lista de comentarios asociados a una publicación específica.

* **Perfil (`/perfil`):** Visualización de los datos personales e información general del usuario.

## 🛠️ Tecnologias
- **[React](https://react.dev/) v19.2** — Biblioteca de UI.
- **[Vite](https://vite.dev/) v8.1** — Empaquetador y entorno de desarrollo rápido.
- **[Bootstrap](https://getbootstrap.com/docs/5.0/getting-started/introduction/) v5** — Framework de estilos utilitarios.

- **[React Router](https://reactrouter.com/) v8.2** — Enrutamiento y navegación entre vistas.

- **[React Redux](https://react-redux.js.org/) v9.3** — Gestión del estado global del proyecto.

- **[{JSON} Placeholder](https://jsonplaceholder.typicode.com/)** API REST externa para la simulación y obtención de datos ficticios.

## 🚀 Instalación y Configuración Local

### 1. Clonar el repositorio 
    git clone https://github.com/tu-usuario/login-users.git

### 2. npm install ( instalar dependencias)  
    npm install

### 3.  Iniciar servidor de desarrollo
    npm run dev
