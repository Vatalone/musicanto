import { create } from 'zustand';

interface SectionState {
  currentSection: string;
  changeSection: (section: string) => void;
}

const sectionState = create<SectionState>()(set => ({
  currentSection: '',
  changeSection: section => set({ currentSection: section }),
}));
