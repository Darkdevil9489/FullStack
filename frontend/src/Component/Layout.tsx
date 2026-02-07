import { Outlet, useNavigate,useLocation, Link } from "react-router-dom";
import { useSession } from "../Custom/useSession";
import {useCallback, useState } from "react";
import Logo from "../assets/logo.png";

export default function Layout(){
    const { logout } = useSession();
    const navigate = useNavigate();
    const location = useLocation();


    const roterTitle:Record<string,string> = {
    '/dashboard': 'Dashboard',
      '/settings': 'Settings',
      '/reports': 'Reports',
      '/crm': 'CRM',
      '/logs': 'Logs',
    }

    const currentTitle = roterTitle[location.pathname] || 'ThinnkAI';

    const handleLogout = useCallback(() => {
        logout();
        navigate('/');
    }, [logout, navigate]);

      const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (menuName: string) => {
    setOpenMenu(prev => (prev === menuName ? null : menuName));
  };

    return(
<div className="flex min-h-screen">


    <aside className="w-64 bg-gray-200 text-black p-4 h-screen overflow-auto">
   {/* Logo and title */}
      <div className="flex items-center mb-6 cursor-pointer" onClick={() => navigate('/dashboard')}>
        <img src={Logo} alt="Logo" className="h-10 w-auto" />
        <span className="ml-2 text-xl font-semibold">ThinnkAI</span>
      </div>

      <ul className="space-y-2">
        {/* Setup Menu with Submenu */}
        <li>
          <div
            className="flex items-center justify-between cursor-pointer px-2 py-2 hover:bg-gray-300 rounded"
            onClick={() => toggleMenu('setup')}
          >
            <div className="flex items-center space-x-2">
              <i className="fa-solid fa-gears"></i>
              <span>Setup</span>
            </div>
            <i className={`fa-solid fa-chevron-${openMenu === 'setup' ? 'up' : 'down'} transition duration-200`} />
          </div>
          {/* Submenu */}
          <ul
            className={`pl-6 mt-1 space-y-1 overflow-hidden transition-all duration-300 ${
              openMenu === 'setup' ? 'max-h-40' : 'max-h-0'
            }`}
          >
            <li>
              <Link to="/setup/users" className="block py-1 hover:text-blue-500">Users</Link>
            </li>
            <li>
              <Link to="/setup/roles" className="block py-1 hover:text-blue-500">Roles</Link>
            </li>
          </ul>
        </li>

        {/* Client */}
        <li>
          <Link
            to="/settings"
            className="flex items-center space-x-2 px-2 py-2 hover:bg-gray-300 rounded"
          >
            <i className="fa-solid fa-user-tie"></i>
            <span>Client</span>
          </Link>
        </li>

        {/* Dashboard */}
        <li>
          <Link
            to="/reports"
            className="flex items-center space-x-2 px-2 py-2 hover:bg-gray-300 rounded"
          >
            <i className="fa-solid fa-chart-line"></i>
            <span>Dashboard</span>
          </Link>
        </li>

        {/* CRM */}
        <li>
          <Link
            to="/crm"
            className="flex items-center space-x-2 px-2 py-2 hover:bg-gray-300 rounded"
          >
            <i className="fa-solid fa-briefcase"></i>
            <span>CRM</span>
          </Link>
        </li>

        {/* Logs */}
        <li>
          <Link
            to="/logs"
            className="flex items-center space-x-2 px-2 py-2 hover:bg-gray-300 rounded"
          >
            <i className="fa-solid fa-clipboard-list"></i>
            <span>Logs</span>
          </Link>
        </li>
      </ul>
</aside>

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-gray-200 shadow-sm px-6 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="ml-2 text-xl font-semibold">{currentTitle}</h1>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm text-white hover:text-black bg-black py-2 px-3 rounded transition duration-200 flex items-center space-x-2"
          >
            <i className="fa-solid fa-arrow-right-from-bracket"></i>
            <span>Logout</span>
          </button>
        </header>


<main className="flex-1 p-4">
    <Outlet />
</main>

</div>
    </div>
        

    )
}