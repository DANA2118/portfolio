import { create } from 'zustand'

export type GameMode = 'ON_FOOT' | 'DRIVING'

export type VehicleGear = 'N' | 'D' | 'R'

interface GameState {
  mode: GameMode
  nearVehicle: boolean
  interactionMessage: string

  vehicleSpeed: number
  vehicleGear: VehicleGear

  setMode: (mode: GameMode) => void
  setNearVehicle: (near: boolean) => void
  setInteractionMessage: (message: string) => void

  setVehicleTelemetry: (
    speed: number,
    gear: VehicleGear
  ) => void
}

export const useGameStore = create<GameState>((set) => ({
  mode: 'ON_FOOT',
  nearVehicle: false,
  interactionMessage: '',

  vehicleSpeed: 0,
  vehicleGear: 'N',

  setMode: (mode) => set({ mode }),

  setNearVehicle: (nearVehicle) =>
    set({ nearVehicle }),

  setInteractionMessage: (interactionMessage) =>
    set({ interactionMessage }),

  setVehicleTelemetry: (vehicleSpeed, vehicleGear) =>
    set({ vehicleSpeed, vehicleGear }),
}))