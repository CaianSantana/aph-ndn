import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { Dashboard } from './components/Dashboard';

interface User {
  name: string;
  occupation: 'medico' | 'enfermeiro' | 'tecnico';
  registration: string;
  matricula: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (matricula: string, senha: string) => {
    // Mock de autenticação
    // Em produção, isso seria uma chamada para API
    const mockUsers: Record<string, User> = {
      '12345': {
        name: 'Dr. Carlos Silva',
        occupation: 'medico',
        registration: 'CRM 123456/SP',
        matricula: '12345'
      },
      '67890': {
        name: 'Enf. Maria Santos',
        occupation: 'enfermeiro',
        registration: 'COREN 654321/SP',
        matricula: '67890'
      },
      '11111': {
        name: 'Téc. João Oliveira',
        occupation: 'tecnico',
        registration: 'COREN 111222/SP',
        matricula: '11111'
      }
    };

    if (mockUsers[matricula] && senha === 'senha123') {
      setUser(mockUsers[matricula]);
    } else {
      alert('Matrícula ou senha incorreta');
    }
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-white">
      {!user ? (
        <LoginScreen onLogin={handleLogin} />
      ) : (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}
