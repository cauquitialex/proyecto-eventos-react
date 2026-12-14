# Plataforma Web de Gestión de Eventos Universitarios

Aplicación académica desarrollada con React 18, Vite, React Router, Axios, Bootstrap 5 y una API REST local simulada con json-server.

## Requisitos
- Node.js 18 o superior
- npm

## Instalación
```bash
npm install
```

## Ejecución
Abre tres terminales dentro de esta carpeta:

**Terminal 1 - API REST (puerto 3001):**
```bash
npm run server
```

**Terminal 2 - Aplicación React (puerto 5173):**
```bash
npm run dev
```

**Terminal 3 - Pruebas automatizadas:**
```bash
npm test
```

La aplicación estará disponible en http://localhost:5173 y la API en http://localhost:3001.

## Funcionalidades
- CRUD de eventos: registrar, listar, editar y eliminar.
- Búsqueda de eventos por título o tipo.
- Registro de participantes con nombre, correo y rol.
- Inscripción de participantes a eventos.
- Filtro de participantes por evento.
- Pruebas con Jest y React Testing Library.

## Estructura
```text
src/
  components/
    Navbar.jsx
    EventForm.jsx
    EventList.jsx
    ParticipantManager.jsx
  services/
    api.js
  __tests__/
    App.test.jsx
  App.jsx
  main.jsx
  setupTests.js
  styles.css
 db.json
```

Los datos de ejemplo se encuentran en `db.json`. La API simulada utiliza json-server y guarda los cambios en ese archivo.
