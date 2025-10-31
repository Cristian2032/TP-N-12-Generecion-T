import React from 'react';
import UserList from './components/UserList';
import Header from './components/Header';

const App = () => {
const users = [
  { id: 1, nombre: 'José', puntaje: 58 },
  { id: 15, nombre: 'María', puntaje: 28 },
  { id: 14, nombre: 'Juan', puntaje: 90 },
  { id: 2, nombre: 'Lucía', puntaje: 3 },
  { id: 3, nombre: 'Carlos', puntaje: 80 },
  { id: 4, nombre: 'Ana', puntaje: 42 },
  { id: 5, nombre: 'Pedro', puntaje: 67 },
  { id: 6, nombre: 'Laura', puntaje: 71 },
  { id: 7, nombre: 'Andrés', puntaje: 53 },
  { id: 8, nombre: 'Camila', puntaje: 46 },
  { id: 9, nombre: 'Felipe', puntaje: 88 },
  { id: 10, nombre: 'Valentina', puntaje: 77 },
  { id: 11, nombre: 'Mateo', puntaje: 64 },
  { id: 12, nombre: 'Isabella', puntaje: 50 },
  { id: 13, nombre: 'Sofía', puntaje: 82 },
  { id: 16, nombre: 'Diego', puntaje: 47 },
  { id: 17, nombre: 'Manuela', puntaje: 51 },
  { id: 18, nombre: 'Daniel', puntaje: 38 },
];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Lista de Usuarios</h2>
          <UserList users={users} />
        </section>
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>Proyecto creado con React + Vite</p>
        </footer>
      </div>
    </div>
  );
};

export default App;