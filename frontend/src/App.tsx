import { Routes, Route, Link, Navigate } from 'react-router-dom';
import { UserList } from './pages/UserList';
import { UserForm } from './pages/UserForm';
import { LoginPage } from './pages/LoginPage';
import { ProfilesPage } from './pages/ProfilesPage';
import { PrivateRoute } from './components/PrivateRoute';
import { useAuth } from './context/AuthContext';

function App() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold text-blue-600">NutriApp</Link>
          <div className="space-x-4 flex items-center">
            <Link to="/users" className="text-gray-600 hover:text-blue-500">Usuarios</Link>
            <Link to="/profiles" className="text-gray-600 hover:text-blue-500">Perfiles</Link>
            {!isAuthenticated ? (
              <Link to="/login" className="text-gray-600 hover:text-blue-500">Iniciar Sesión</Link>
            ) : (
              <button
                onClick={logout}
                className="text-red-600 hover:text-red-800 font-medium"
              >
                Cerrar Sesión
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-6">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<PrivateRoute />}>
            <Route path="/" element={<Navigate to="/users" replace />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/users/new" element={<UserForm />} />
            <Route path="/users/edit/:id" element={<UserForm />} />
            <Route path="/profiles" element={<ProfilesPage />} />
          </Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;
