import React, { useEffect, useState, useCallback } from 'react';
import { userApi } from '../services/api';
import type { User } from '../types';
import { Link } from 'react-router-dom';

export const UserList = () => {
    const [users, setUsers] = useState<User[]>([]);

    const loadUsers = useCallback(async () => {
        try {
            const response = await userApi.getAll();
            setUsers(response.data);
        } catch (error) {
            console.error('Error loading users', error);
        }
    }, []);

    useEffect(() => {
        // eslint-disable-next-line
        loadUsers();
    }, [loadUsers]);

    const handleDelete = async (id: string) => {
        if (confirm('¿Eliminar usuario?')) {
            await userApi.delete(id);
            loadUsers();
        }
    };

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Usuarios</h1>
                <Link to="/users/new" className="bg-blue-500 text-white px-4 py-2 rounded">
                    Agregar Usuario
                </Link>
            </div>
            <div className="bg-white shadow rounded-lg overflow-hidden">
                <table className="min-w-full leading-normal">
                    <thead>
                        <tr>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Usuario
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Estado
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Acciones
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-gray-900">
                                            {user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : 'Sin Nombre'}
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            {user.email}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    <span
                                        className={`relative inline-block px-3 py-1 font-semibold leading-tight ${user.isActive ? 'text-green-900' : 'text-red-900'
                                            }`}
                                    >
                                        <span
                                            aria-hidden
                                            className={`absolute inset-0 opacity-50 rounded-full ${user.isActive ? 'bg-green-200' : 'bg-red-200'
                                                }`}
                                        ></span>
                                        <span className="relative">{user.isActive ? 'Activo' : 'Inactivo'}</span>
                                    </span>
                                </td>

                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    <div className="flex gap-2">
                                        <Link
                                            to={`/users/edit/${user.id}`}
                                            className="text-blue-600 hover:text-blue-900"
                                        >
                                            Editar
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(user.id)}
                                            className="text-red-600 hover:text-red-900"
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
