import { atom } from 'recoil';

export const tarefasState = atom({
  key: 'tarefasState',
  default: [
    { id: 1, texto: 'Estudar React e Recoil' },
    { id: 2, texto: 'Configurar o ambiente no Mac' }
  ],
});