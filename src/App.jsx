import React, { useState } from 'react';
import { useRecoilState, useRecoilValue } from 'recoil';
import { tarefasState, filtroState } from './atoms/tarefasAtom';
import { tarefasFiltradasSelector } from './selectors/tarefasSelector';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState('');

  // Estados globais do Recoil
  const [tarefas, setTarefas] = useRecoilState(tarefasState);
  const [filtro, setFiltro] = useRecoilState(filtroState);
  const tarefasFiltradas = useRecoilValue(tarefasFiltradasSelector);

  const [novaTarefa, setNovaTarefa] = useState('');

  function adicionarTarefa(e) {
    e.preventDefault();
    if (!novaTarefa.trim()) return;
    setTarefas([
      ...tarefas,
      { id: Date.now(), texto: novaTarefa, concluida: false }
    ]);
    setNovaTarefa('');
  }

  function alternarConcluido(id) {
    setTarefas(
      tarefas.map(t => t.id === id ? { ...t, concluida: !t.concluida } : t)
    );
  }

  function excluirTarefa(id) {
    setTarefas(tarefas.filter(t => t.id !== id));
  }

  function handleLogin(e) {
    e.preventDefault();
    if (!user.trim()) return;
    setIsLoggedIn(true);
  }

  function handleSair() {
    setIsLoggedIn(false);
    setUser('');
  }

  const totalPendentes = tarefas.filter(t => !t.concluida).length;
  const totalConcluidas = tarefas.filter(t => t.concluida).length;

  // Tela de Login Responsiva
  if (!isLoggedIn) {
    return (
      <div className="app-container" style={{ position: 'relative', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '16px', boxSizing: 'border-box' }}>
        <div className="card" style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '420px', padding: '28px 20px', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)', background: 'rgba(215, 235, 215, 0.95)', border: '1px solid rgba(255, 255, 255, 0.4)', backdropFilter: 'blur(8px)', boxSizing: 'border-box' }}>
          <span style={{ display: 'block', marginBottom: '6px', color: '#1b4d1b', fontSize: '13px', fontWeight: '600' }}>Bem-vindo à</span>
          <h1 style={{ color: '#094d08', fontSize: '24px', marginBottom: '10px', fontWeight: '700', letterSpacing: '-0.5px' }}>
            Minha Lista de Tarefas
          </h1>
          <p style={{ color: '#2c592c', fontSize: '14px', marginBottom: '20px', lineHeight: '1.5' }}>
            Vamos facilitar o seu dia a dia organizando suas metas e prioridades com praticidade.
          </p>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#094d08' }}>Seu Nome</label>
              <input
                type="text"
                placeholder="Digite seu nome..."
                value={user}
                onChange={(e) => setUser(e.target.value)}
                style={{ 
                  width: '100%', 
                  padding: '12px 14px', 
                  fontSize: '15px', 
                  borderRadius: '10px', 
                  border: '2px solid #094d08',
                  outline: 'none',
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: '#333',
                  boxSizing: 'border-box'
                }}
              />
            </div>
            <button 
              type="submit" 
              style={{ 
                width: '100%', 
                padding: '12px', 
                fontSize: '15px', 
                fontWeight: '600',
                borderRadius: '10px', 
                cursor: 'pointer', 
                backgroundColor: '#094d08',
                color: '#fff',
                border: 'none',
                boxShadow: '0 4px 10px rgba(9, 77, 8, 0.3)'
              }}
            >
              Entrar
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Tela Principal de Tarefas Responsiva
  return (
    <div className="app-container" style={{ position: 'relative', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', minHeight: '100vh', padding: '20px 16px', boxSizing: 'border-box' }}>
      <div className="card" style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '580px', padding: '24px 20px', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)', background: 'rgba(215, 235, 215, 0.95)', display: 'flex', flexDirection: 'column', gap: '18px', border: '1px solid rgba(255, 255, 255, 0.4)', backdropFilter: 'blur(8px)', boxSizing: 'border-box' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid rgba(9, 77, 8, 0.15)', paddingBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
          <span style={{ fontWeight: '500', color: '#2c592c', fontSize: '13px' }}>Usuário: <strong style={{ color: '#094d08' }}>{user}</strong></span>
          <h2 style={{ fontSize: '18px', color: '#094d08', margin: 0, fontWeight: '700' }}>Minhas Tarefas</h2>
          <button onClick={handleSair} style={{ padding: '5px 12px', cursor: 'pointer', borderRadius: '6px', border: '1px solid #d32f2f', background: 'transparent', color: '#d32f2f', fontWeight: '600', fontSize: '13px' }}>Sair</button>
        </div>

        <form onSubmit={adicionarTarefa} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Digite uma nova tarefa..."
            value={novaTarefa}
            onChange={(e) => setNovaTarefa(e.target.value)}
            style={{ 
              flex: 1, 
              minWidth: '200px',
              padding: '12px 14px', 
              fontSize: '14px', 
              borderRadius: '10px', 
              border: '2px solid #094d08',
              outline: 'none',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              color: '#333',
              boxSizing: 'border-box'
            }}
          />
          <button 
            type="submit" 
            style={{ 
              padding: '12px 18px', 
              cursor: 'pointer', 
              borderRadius: '10px', 
              backgroundColor: '#094d08',
              color: '#fff',
              border: 'none',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            Adicionar
          </button>
        </form>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setFiltro('todas')}
            style={{ 
              flex: 1, 
              minWidth: '90px',
              padding: '10px 8px', 
              cursor: 'pointer', 
              borderRadius: '8px', 
              border: filtro === 'todas' ? '2px solid #094d08' : '2px solid rgba(9, 77, 8, 0.2)',
              backgroundColor: filtro === 'todas' ? '#c7e2c7' : 'rgba(255, 255, 255, 0.7)',
              color: filtro === 'todas' ? '#094d08' : '#335533',
              fontWeight: '600',
              fontSize: '13px'
            }}
          >
            Todas ({tarefas.length})
          </button>
          <button
            onClick={() => setFiltro('pendentes')}
            style={{ 
              flex: 1, 
              minWidth: '90px',
              padding: '10px 8px', 
              cursor: 'pointer', 
              borderRadius: '8px', 
              border: filtro === 'pendentes' ? '2px solid #094d08' : '2px solid rgba(9, 77, 8, 0.2)',
              backgroundColor: filtro === 'pendentes' ? '#c7e2c7' : 'rgba(255, 255, 255, 0.7)',
              color: filtro === 'pendentes' ? '#094d08' : '#335533',
              fontWeight: '600',
              fontSize: '13px'
            }}
          >
            Pendentes ({totalPendentes})
          </button>
          <button
            onClick={() => setFiltro('concluidas')}
            style={{ 
              flex: 1, 
              minWidth: '90px',
              padding: '10px 8px', 
              cursor: 'pointer', 
              borderRadius: '8px', 
              border: filtro === 'concluidas' ? '2px solid #094d08' : '2px solid rgba(9, 77, 8, 0.2)',
              backgroundColor: filtro === 'concluidas' ? '#c7e2c7' : 'rgba(255, 255, 255, 0.7)',
              color: filtro === 'concluidas' ? '#094d08' : '#335533',
              fontWeight: '600',
              fontSize: '13px'
            }}
          >
            Concluídas ({totalConcluidas})
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {tarefasFiltradas.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#335533', padding: '20px 0', fontSize: '14px' }}>Nenhuma tarefa encontrada.</p>
          ) : (
            tarefasFiltradas.map((tarefa) => (
              <div 
                key={tarefa.id} 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  padding: '12px 14px', 
                  borderRadius: '10px', 
                  border: '1px solid rgba(9, 77, 8, 0.15)',
                  background: tarefa.concluida ? 'rgba(190, 215, 190, 0.7)' : 'rgba(255, 255, 255, 0.9)',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.03)',
                  gap: '10px'
                }}
              >
                <span 
                  onClick={() => alternarConcluido(tarefa.id)} 
                  style={{ 
                    cursor: 'pointer', 
                    flex: 1, 
                    wordBreak: 'break-word',
                    textDecoration: tarefa.concluida ? 'line-through' : 'none',
                    color: tarefa.concluida ? '#557755' : '#222',
                    fontSize: '14px',
                    fontWeight: tarefa.concluida ? 'normal' : '500'
                  }}
                >
                  {tarefa.texto}
                </span>
                <button 
                  type="button" 
                  onClick={() => excluirTarefa(tarefa.id)}
                  style={{ 
                    padding: '6px 10px', 
                    cursor: 'pointer', 
                    borderRadius: '8px', 
                    background: '#ffeeee', 
                    color: '#d32f2f', 
                    border: '1px solid #ffcccc',
                    fontWeight: '600',
                    fontSize: '12px',
                    flexShrink: 0
                  }}
                >
                  Excluir
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}