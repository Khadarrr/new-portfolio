import { create } from "zustand";
import type { Project } from "../data/projects";

type State = {
  locked: boolean;
  selected: Project | null;
  hoveredId: string | null;
  paused: boolean;
  hasEntered: boolean;
  setLocked: (v: boolean) => void;
  setSelected: (p: Project | null) => void;
  setHovered: (id: string | null) => void;
  setPaused: (v: boolean) => void;
  setHasEntered: (v: boolean) => void;
};

export const useMuseumStore = create<State>((set) => ({
  locked: false,
  selected: null,
  hoveredId: null,
  paused: false,
  hasEntered: false,
  setLocked: (v) => set({ locked: v }),
  setSelected: (p) => set({ selected: p }),
  setHovered: (id) => set({ hoveredId: id }),
  setPaused: (v) => set({ paused: v }),
  setHasEntered: (v) => set({ hasEntered: v }),
}));