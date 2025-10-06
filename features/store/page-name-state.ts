import { create } from 'zustand';

interface PageNameState {
  currentPageName: string;
  changePageName: (pageName: string) => void;
}

export const usePageNameStore = create<PageNameState>(set => ({
  currentPageName: '',
  changePageName: pageName => set({ currentPageName: pageName }),
}));
