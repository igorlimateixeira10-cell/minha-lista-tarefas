import { selector } from 'recoil';
import { tarefasState, filtroState } from '../atoms/tarefasAtom';

export const tarefasFiltradasSelector = selector({
  key: 'tarefasFiltradasSelector',
  get: ({ get }) => {
    const tarefas = get(tarefasState);
    const filtro = get(filtroState);

    if (filtro === 'pendentes') {
      return tarefas.filter(t => !t.concluida);
    }
    if (filtro === 'concluidas') {
      return tarefas.filter(t => t.concluida);
    }
    
    return tarefas; // 'todas'
  },
});