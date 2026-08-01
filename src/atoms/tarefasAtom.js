import { atom } from 'recoil';

// Átomo para guardar a lista de tarefas
export const tarefasState = atom({
  key: 'tarefasState',
  default: [], // Começa vazio como você queria
});

// Átomo para guardar o filtro atual ('todas', 'pendentes', 'concluidas')
export const filtroState = atom({
  key: 'filtroState',
  default: 'todas',
});