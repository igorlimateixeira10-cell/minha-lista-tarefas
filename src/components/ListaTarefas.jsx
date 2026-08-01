import React, { useState } from 'react';
import { useRecoilState, useSetRecoilState } from 'recoil';
import { tarefasState } from '../state/tarefas';
import { userState } from '../state/user';

export default function ListaTarefas() {
  const [tarefas, setTarefas] = useRecoilState(tarefasState);
  const setUser = useSetRecoilState(userState);
  const [novoTexto, setNovoTexto] = useState('');

  const adicionarTarefa = (e) => {
    e.preventDefault();
    if (!novoTexto.trim()) return;

    const novaTarefa = {
      id: Date.now(),
      texto: novoTexto,
      concluida: false,
    };

    setTarefas([...tarefas, novaTarefa]);
    setNovoTexto('');
  };

  const alternarConcluida = (id) => {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
      )
    );
  };

  const removerTarefa = (id) => {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id));
  };

  const fazerLogout = () => {
    setUser({
      estaLogado: false,
      nome: '',
    });
  };

  return (
    <div>
      <div className="header-tarefas">
        <h2>Lista de Tarefas</h2>
        <button className="btn-sair" onClick={fazerLogout}>Sair</button>
      </div>
      
      <form onSubmit={adicionarTarefa} className="form-grupo">
        <input
          type="text"
          placeholder="Digite uma nova tarefa..."
          value={novoTexto}
          onChange={(e) => setNovoTexto(e.target.value)}
        />
        <button type="submit">Adicionar</button>
      </form>

      <ul>
        {tarefas.map((tarefa) => (
          <li key={tarefa.id}>
            <span
              onClick={() => alternarConcluida(tarefa.id)}
              style={{
                textDecoration: tarefa.concluida ? 'line-through' : 'none',
                cursor: 'pointer',
                color: tarefa.concluida ? '#9ca3af' : '#ffffff',
                fontSize: '14px',
                wordBreak: 'break-all',
              }}
            >
              {tarefa.texto}
            </span>
            <button onClick={() => removerTarefa(tarefa.id)}>
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}