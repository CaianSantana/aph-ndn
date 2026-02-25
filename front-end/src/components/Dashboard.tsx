import { useState } from 'react';
import { Menu, User, UserPlus, ClipboardList, Pill, Stethoscope, FileText, Activity } from 'lucide-react';
import { ProfileModal } from './ProfileModal';
import { SideMenu } from './SideMenu';
import { ndnService } from '../services/ndnApi';

interface User {
  name: string;
  occupation: 'medico' | 'enfermeiro' | 'tecnico';
  registration: string;
  matricula: string;
}

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const handleAction = async (title: string, id: string) => {
  try {
    // NODE_ID fixo como 2 para teste, ou conforme sua lógica
    const response = await ndnService.enviarAcao(2, id, { acao: title });
    
    // Exibe o payload da resposta no alert
    alert(`Resposta da Rede NDN:\n${JSON.stringify(response, null, 2)}`);
  } catch (error) {
    alert(`Erro ao processar requisição NDN: ${error}`);
  }
};

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const quickActions = [
    {
      id: 'new-patient',
      title: 'Dar Entrada em Paciente',
      description: 'Registrar novo atendimento',
      icon: UserPlus,
      color: 'blue',
      action: () => handleAction('Dar Entrada em Paciente', 'new-patient')
    },
    {
      id: 'update-status',
      title: 'Atualizar Situação',
      description: 'Registrar mudança de estado',
      icon: ClipboardList,
      color: 'yellow',
      action: () => alert('Funcionalidade: Atualizar situação do paciente')
    },
    {
      id: 'medication',
      title: 'Registrar Medicamento',
      description: 'Aplicação de medicação',
      icon: Pill,
      color: 'green',
      action: () => alert('Funcionalidade: Registrar medicamento')
    },
    {
      id: 'procedure',
      title: 'Registrar Procedimento',
      description: 'Documentar procedimento realizado',
      icon: Stethoscope,
      color: 'blue',
      action: () => alert('Funcionalidade: Registrar procedimento')
    },
    {
      id: 'vital-signs',
      title: 'Sinais Vitais',
      description: 'Registrar sinais vitais',
      icon: Activity,
      color: 'red',
      action: () => alert('Funcionalidade: Registrar sinais vitais')
    },
    {
      id: 'reports',
      title: 'Relatórios',
      description: 'Visualizar e gerar relatórios',
      icon: FileText,
      color: 'yellow',
      action: () => alert('Funcionalidade: Relatórios')
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100',
      green: 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100',
      yellow: 'bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100',
      red: 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Botão de Menu - Canto Superior Esquerdo */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
            aria-label="Abrir menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Título Central */}
          <div className="flex items-center gap-3">
            <Activity className="w-6 h-6" />
            <h1>Prontuário Móvel</h1>
          </div>

          {/* Botão de Perfil - Canto Superior Direito */}
          <button
            onClick={() => setIsProfileModalOpen(true)}
            className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
            aria-label="Ver perfil"
          >
            <User className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-gray-800 mb-2">Bem-vindo, {user.name.split(' ')[0]}</h2>
          <p className="text-gray-600">Selecione uma das opções abaixo para continuar</p>
        </div>

        {/* Opções Mais Utilizadas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={action.action}
                className={`p-6 rounded-lg border-2 transition-all duration-200 text-left ${getColorClasses(action.color)}`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-lg shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1">{action.title}</h3>
                    <p className="text-sm opacity-80">{action.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Informações Adicionais */}
        <div className="mt-8 p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-gray-800 mb-4">Atendimentos Recentes</h3>
          <div className="space-y-3">
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-800">Paciente: Maria da Silva</p>
                  <p className="text-sm text-gray-600">Trauma - Em atendimento</p>
                </div>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
                  Em andamento
                </span>
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-800">Paciente: João Santos</p>
                  <p className="text-sm text-gray-600">Emergência Clínica - Finalizado</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                  Concluído
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modais */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        user={user}
      />

      <SideMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        user={user}
        onLogout={onLogout}
      />
    </div>
  );
}
