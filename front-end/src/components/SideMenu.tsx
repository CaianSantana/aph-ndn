import {
  X,
  Home,
  Users,
  FileText,
  Settings,
  HelpCircle,
  LogOut,
  Activity,
} from "lucide-react";

interface User {
  name: string;
  occupation: "medico" | "enfermeiro" | "tecnico";
  registration: string;
  matricula: string;
}

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  onLogout: () => void;
}

export function SideMenu({
  isOpen,
  onClose,
  user,
  onLogout,
}: SideMenuProps) {
  const menuItems = [
    {
      id: "home",
      label: "Início",
      icon: Home,
      action: () => {
        onClose();
        alert("Navegando para: Início");
      },
    },
    {
      id: "patients",
      label: "Pacientes",
      icon: Users,
      action: () => {
        onClose();
        alert("Navegando para: Pacientes");
      },
    },
    {
      id: "history",
      label: "Histórico",
      icon: Activity,
      action: () => {
        onClose();
        alert("Navegando para: Histórico");
      },
    },
    {
      id: "reports",
      label: "Relatórios",
      icon: FileText,
      action: () => {
        onClose();
        alert("Navegando para: Relatórios");
      },
    },
    {
      id: "settings",
      label: "Configurações",
      icon: Settings,
      action: () => {
        onClose();
        alert("Navegando para: Configurações");
      },
    },
    {
      id: "help",
      label: "Ajuda",
      icon: HelpCircle,
      action: () => {
        onClose();
        alert("Navegando para: Ajuda");
      },
    },
  ];

  const handleLogout = () => {
    onClose();
    if (confirm("Deseja realmente sair do sistema?")) {
      onLogout();
    }
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 transition-opacity z-40 ${
          isOpen
            ? "bg-black bg-opacity-50"
            : "bg-transparent pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Menu Lateral */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header do Menu */}
        <div className="bg-blue-600 text-white p-6">
          <div className="flex items-center justify-between mb-4">
            <h2>Menu</h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-blue-700 rounded transition-colors"
              aria-label="Fechar menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="pt-4 border-t border-blue-500">
            <p className="text-blue-100 text-sm mb-1">
              Usuário conectado
            </p>
            <p className="text-white">{user.name}</p>
          </div>
        </div>

        {/* Itens do Menu */}
        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={item.action}
                    className="w-full flex items-center gap-3 p-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer do Menu - Logout */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 p-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Sair do Sistema</span>
          </button>
        </div>
      </div>
    </>
  );
}