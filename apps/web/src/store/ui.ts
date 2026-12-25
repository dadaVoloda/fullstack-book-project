import { create } from 'zustand';

export type TaskFilter = 'all' | 'active' | 'done';

type UiState = {
  filter: TaskFilter;
  setFilter: (filter: TaskFilter) => void;
};

export const useUiStore = create<UiState>((set) => ({
  filter: 'all',
  setFilter: (filter) => set({ filter }),
}));
