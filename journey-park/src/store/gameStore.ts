import { create } from 'zustand'

export type GameMode = 'ON_FOOT' | 'DRIVING'

interface GameState {
  mode: GameMode
  nearVehicle: boolean
  interactionMessage: string

  setMode: (mode: GameMode) => void
  setNearVehicle: (near: boolean) => void
  setInteractionMessage: (message: string) => void
}

export const useGameStore = create<GameState>((set) => ({
  mode: 'ON_FOOT',
  nearVehicle: false,
  interactionMessage: '',

  setMode: (mode) => set({ mode }),

  setNearVehicle: (nearVehicle) =>
    set({ nearVehicle }),

  setInteractionMessage: (interactionMessage) =>
    set({ interactionMessage }),
}))