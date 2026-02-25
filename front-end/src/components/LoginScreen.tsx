import { useState } from 'react';
import { Activity } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (matricula: string, senha: string) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [matricula, setMatricula] = useState('');
  const [senha, setSenha] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(matricula, senha);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg border border-blue-100 p-8">
          {/* Logo e Título */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
              <Activity className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
            <h1 className="text-blue-900 mb-2">Prontuário Eletrônico</h1>
            <p className="text-gray-600">Sistema de Atendimento Móvel</p>
          </div>

          {/* Formulário de Login */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="matricula" className="block text-gray-700 mb-2">
                Número de Matrícula
              </label>
              <input
                id="matricula"
                type="text"
                value={matricula}
                onChange={(e) => setMatricula(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                placeholder="Digite sua matrícula"
                required
              />
            </div>

            <div>
              <label htmlFor="senha" className="block text-gray-700 mb-2">
                Senha
              </label>
              <input
                id="senha"
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                placeholder="Digite sua senha"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-colors duration-200"
            >
              Entrar
            </button>
          </form>

          {/* Informação de teste */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-sm text-blue-900">
              <strong>Usuários de teste:</strong>
            </p>
            <p className="text-sm text-blue-700 mt-1">
              Matrícula: 12345, 67890 ou 11111
              <br />
              Senha: senha123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
