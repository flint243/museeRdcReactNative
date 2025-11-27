import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

export default function AdminLayout() {
  const { logout } = useAuth();

  return (
    <div className="flex h-screen">
      <aside className="w-64 bg-gray-800 text-white flex flex-col">
        <h1 className="text-xl font-bold p-4 border-b border-gray-700">
          Musée RDC
        </h1>
        <nav className="flex-1 p-4">
          <Link to="/dashboard" className="block py-2 hover:text-blue-400">
            Tableau de bord
          </Link>
          <Link to="/collections" className="block py-2 hover:text-blue-400">
            Collections
          </Link>
          <Link to="/events" className="block py-2 hover:text-blue-400">
            Événements
          </Link>
          <Link to="/users" className="block py-2 hover:text-blue-400">
            Utilisateurs
          </Link>
        </nav>
        <button
          onClick={logout}
          className="m-4 bg-red-500 py-2 rounded hover:bg-red-600"
        >
          Déconnexion
        </button>
      </aside>

      <main className="flex-1 p-6 overflow-y-auto bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
}
