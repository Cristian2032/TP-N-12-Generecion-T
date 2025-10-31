import React from 'react';

const UserCard = ({ user }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-200">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
          {user.nombre.charAt(0)}
        </div>
        <div className="ml-4 flex-1">
          <h3 className="text-lg font-semibold text-gray-800">{user.nombre}</h3>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          Puntaje: {user.puntaje}
        </span>
        <span className="text-xs text-gray-400">ID: {user.id}</span>
      </div>
    </div>
  );
};

export default UserCard;