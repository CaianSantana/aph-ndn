const BASE_URL = 'http://localhost:8080/node'; 

export const ndnService = {
  async enviarAcao(nodeId: number, acao: string, dados: any) {
    const payload = {
      tipo: acao,
      conteudo: dados,
      timestamp: new Date().toISOString()
    };

    const response = await fetch(`${BASE_URL}/${nodeId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) throw new Error('Falha na comunicação');
    
    return await response.json();
  }
};