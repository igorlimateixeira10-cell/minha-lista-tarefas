import React, { useState } from 'react';
import { useSetRecoilState } from 'recoil';
import { userState } from '../../state/user';

export default function Login() {
  const setUser = useSetRecoilState(userState);
  const [nomeUsuario, setNomeUsuario] = useState('');

  const fazerLogin = (e) => {
    e.preventDefault();
    if (!nomeUsuario.trim()) return;

    setUser({
      estaLogado: true,
      nome: nomeUsuario,
    });
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Faça seu Login</h2>
      <form onSubmit={fazerLogin}>
        <input
          type="text"
          placeholder="Digite seu nome..."
          value={nomeUsuario}
          onChange={(e) => setNomeUsuario(e.target.value)}
          style={{ padding: '8px', marginRight: '8px', width: '200px' }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Entrar</button>
      </form>
    </div>
  );
}