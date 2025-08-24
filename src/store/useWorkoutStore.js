import { create } from "zustand";

export const useWorkoutStore = create((set) => ({
  programs: [],

  addProgram: (program) =>
    set((state) => {
      // prevent duplicates
      if (state.programs.find((p) => p.id === program.id)) return state;
      return { programs: [...state.programs, program] };
    }),

  removeProgram: (id) =>
    set((state) => ({
      programs: state.programs.filter((p) => p.id !== id),
    })),
}));
