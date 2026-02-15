import React, { useEffect, useState } from 'react';
import type { User, Action } from '../types';
import { userApi } from '../services/api';
import { useNavigate, useParams } from 'react-router-dom';

export const UserForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isActive, setIsActive] = useState(true);

    // User fields
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');

    // Profile/Permissions
    const [hasProfile, setHasProfile] = useState(false);
    const [availableActions, setAvailableActions] = useState<Action[]>([]);
    const [selectedActions, setSelectedActions] = useState<string[]>([]);

    const fetchActions = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:3000/profiles/actions', {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setAvailableActions(data);
            }
        } catch (error) {
            console.error('Error loading actions', error);
        }
    };

    const loadUser = async (userId: string) => {
        try {
            const { data }: { data: User } = await userApi.getOne(userId);
            setEmail(data.email);
            setIsActive(data.isActive);
            if (data.profile) {
                setHasProfile(true);
                // setFirstName(data.profile.firstName); // Moved to user
                // setLastName(data.profile.lastName); // Moved to user
                if (data.profile.actions) {
                    setSelectedActions(data.profile.actions.map((a: Action) => a.id));
                }
            }
            // Load names from user object (assuming backend sends them now)
            if (data.firstName) setFirstName(data.firstName);
            if (data.lastName) setLastName(data.lastName);
        } catch (error) {
            console.error('Error al cargar usuario', error);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line
        fetchActions();
        if (id) {
            // eslint-disable-next-line
            loadUser(id);
        }
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const userData = {
            email,
            password: password || undefined,
            isActive,
            firstName,
            lastName,
            profile: hasProfile ? {
                actions: selectedActions.map(id => ({ id }))
            } : null
        };

        try {
            if (id) {
                // Determine logic for updating profile if needed, sticking to basic for now
                await userApi.update(id, userData);
            } else {
                await userApi.create(userData);
            }
            navigate('/users');
        } catch (error) {
            console.error('Error al guardar usuario', error);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">{id ? 'Editar Usuario' : 'Crear Usuario'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-gray-700">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full mt-1 p-2 border rounded"
                        required
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-gray-700">Nombre</label>
                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="w-full mt-1 p-2 border rounded"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700">Apellido</label>
                        <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="w-full mt-1 p-2 border rounded"
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-gray-700">Contraseña</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full mt-1 p-2 border rounded"
                        title={id ? "Dejar en blanco para mantener la actual" : "Requerido para nuevos usuarios"}
                        required={!id}
                    />
                </div>
                <div>
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            checked={isActive}
                            onChange={(e) => setIsActive(e.target.checked)}
                            className="mr-2"
                        />
                        <span className="text-gray-700">Activo</span>
                    </label>
                </div>

                <div className="border-t pt-4 mt-4">
                    <label className="flex items-center mb-4">
                        <input
                            type="checkbox"
                            checked={hasProfile}
                            onChange={(e) => setHasProfile(e.target.checked)}
                            className="mr-2"
                        />
                        <span className="font-bold text-gray-700">Incluir Perfil</span>
                    </label>

                    {hasProfile && (
                        <div className="space-y-4 pl-4 border-l-2 border-gray-200">
                            <h3 className="font-semibold text-gray-700">Permisos</h3>
                            <div className="space-y-2">
                                {availableActions.map(action => (
                                    <label key={action.id} className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={selectedActions.includes(action.id)}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    setSelectedActions([...selectedActions, action.id]);
                                                } else {
                                                    setSelectedActions(selectedActions.filter(id => id !== action.id));
                                                }
                                            }}
                                            className="mr-2"
                                        />
                                        <span className="text-gray-700 text-sm">
                                            {action.description || action.name}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
                >
                    Guardar
                </button>
            </form >
        </div >
    );
};
