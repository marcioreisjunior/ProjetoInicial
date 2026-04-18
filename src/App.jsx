import React, { useState } from 'react';
import initialUsers from './users.json';

export default function App() {
  const [users, setUsers] = useState(initialUsers);

  // Simulando um usuário logado (Mude o nível aqui para testar a trava de segurança)
  const [usuarioLogado] = useState({
    nome: "Admin Teste",
    nivelAcesso: 2
  });

  // Função para mudar o nível de um usuário específico
  const alterarNivel = (id, novoNivel) => {
    if (usuarioLogado.nivelAcesso !== 1) {
      alert("Acesso Negado: Apenas Nível 1 pode alterar permissões!");
      return;
    }

    const novosUsuarios = users.map(user => {
      if (user.id === id) {
        alert("Nivel alterado com sucesso")
        return { ...user, nivelAcesso: parseInt(novoNivel) };
      }
      return user;
    });

    setUsers(novosUsuarios);
  };
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Sistema de Controle de Acesso</h1>
      <p>Logado como: <strong>{usuarioLogado.nome}</strong> (Nível: {usuarioLogado.nivelAcesso})</p>

      <hr />

      <table border="1" cellPadding="10" style={{ width: '100%', textAlign: 'left', marginTop: '20px' }}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Cargo</th>
            <th>Nível Atual</th>
            <th>Ações (Admin Only)</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}
                  style={{
                  padding: '5px',
                  borderRadius: '4px',
                  background: 
                  user.nivelAcesso === 1 ? '#f01515' :
                  user.nivelAcesso === 2 ? '#4800ff' : 
                  user.nivelAcesso === 3 ? '#00ff1e' : '#e0e0e0',
                }}>
              
              <td>{user.nome}</td>
              <td>{user.email}</td>
              <td>{user.cargo}</td>
              <td>
                <span style={{
                  padding: '5px',
                  borderRadius: '4px',
                  background: user.nivelAcesso === 1 ? '#ece2e2' : '#e0e0e0'
                }}>
                  Nível {user.nivelAcesso}
                </span>
              </td>
              <td>
                <select
                  value={user.nivelAcesso}
                  disabled={usuarioLogado.nivelAcesso !== 1}
                  onChange={(e) => alterarNivel(user.id, e.target.value)}
                >
                  <option value="1">Nível 1 (Admin)</option>
                  <option value="2">Nível 2 (Editor)</option>
                  <option value="3">Nível 3 (Leitor)</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}