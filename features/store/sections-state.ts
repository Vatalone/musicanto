import { create } from 'zustand';

interface SectionState {
  currentSectionId: number;
  changeSection: (section: number) => void;
}

export const sectionState = create<SectionState>()(set => ({
  currentSectionId: 1,
  changeSection: id => set({ currentSectionId: id }),
}));
