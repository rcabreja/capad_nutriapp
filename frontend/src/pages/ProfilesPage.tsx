import { useState, useEffect } from 'react';

// Interfaces
interface Action {
    id: string;
    name: string;
    description: string;
}


interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
}

interface Profile {
    id: string;
    user?: User;
    actions: Action[];
}

export const ProfilesPage = () => {
    const [profiles, setProfiles] = useState<Profile[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProfiles();
        // fetchActions(); // Uncomment if we have an endpoint for all actions
    }, []);

    const fetchProfiles = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:3000/profiles', {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (!response.ok) throw new Error('Error al cargar perfiles');
            const data = await response.json();
            setProfiles(data);
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred');
            }
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center mt-10">Cargando...</div>;
    if (error) return <div className="text-red-500 text-center mt-10">{error}</div>;

    return (
        <div className="max-w-6xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Gestión de Perfiles</h1>

            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200">
                    <thead>
                        <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                            <th className="py-3 px-6 text-left">Nombre</th>
                            <th className="py-3 px-6 text-left">Apellido</th>
                            <th className="py-3 px-6 text-center">Permisos (Acciones)</th>
                            <th className="py-3 px-6 text-center">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-600 text-sm font-light">
                        {profiles.map((profile) => (
                            <tr key={profile.id} className="border-b border-gray-200 hover:bg-gray-50">
                                <td className="py-3 px-6 text-left whitespace-nowrap">
                                    {profile.user ? profile.user.firstName : 'Sin Usuario'}
                                </td>
                                <td className="py-3 px-6 text-left">
                                    {profile.user ? profile.user.lastName : 'Sin Usuario'}
                                </td>
                                <td className="py-3 px-6 text-center">
                                    {profile.actions && profile.actions.length > 0 ? (
                                        <div className="flex flex-wrap gap-1 justify-center">
                                            {profile.actions.map(action => (
                                                <span key={action.id} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                                                    {action.name}
                                                </span>
                                            ))}
                                        </div>
                                    ) : (
                                        <span className="text-gray-400">Sin permisos</span>
                                    )}
                                </td>
                                <td className="py-3 px-6 text-center">
                                    <button className="text-blue-500 hover:text-blue-700 font-medium">Editar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-700">
                <p className="font-bold">Nota:</p>
                <p>La funcionalidad completa de edición de perfiles y asignación de permisos está en desarrollo.</p>
            </div>
        </div>
    );
};
