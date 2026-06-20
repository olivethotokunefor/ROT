import { create } from 'zustand'

const MAX_HEALTH = 100
const MAX_INVENTORY = 2

const initialMissionState = () => ({
  playerHealth: MAX_HEALTH,
  playerInventory: [],
  missionScore: 0,
  missionStartTime: Date.now(),
  objectivesComplete: [],
  isGameOver: false,
  isVictory: false,
})

export const useGameStore = create((set, get) => ({
  // --- State ---
  playerHealth: MAX_HEALTH,
  playerInventory: [],
  currentMission: 1,
  missionScore: 0,
  missionStartTime: Date.now(),
  objectivesComplete: [],
  isGameOver: false,
  isVictory: false,

  // --- Actions ---

  // Subtract `amount` from health, clamped at 0. Triggers game over at 0.
  takeDamage: (amount) =>
    set((state) => {
      const playerHealth = Math.max(0, state.playerHealth - amount)
      return {
        playerHealth,
        isGameOver: playerHealth <= 0 ? true : state.isGameOver,
      }
    }),

  // Add `amount` to health, clamped at MAX_HEALTH.
  healPlayer: (amount) =>
    set((state) => ({
      playerHealth: Math.min(MAX_HEALTH, state.playerHealth + amount),
    })),

  // Add an item to the inventory if there is room (max 2). Returns true on success.
  pickupItem: (item) => {
    const { playerInventory } = get()
    if (playerInventory.length >= MAX_INVENTORY) return false
    set({ playerInventory: [...playerInventory, item] })
    return true
  },

  // Remove the item at the given inventory index.
  dropItem: (index) =>
    set((state) => ({
      playerInventory: state.playerInventory.filter((_, i) => i !== index),
    })),

  // Mark the objective at `index` complete, growing the array as needed.
  completeObjective: (index) =>
    set((state) => {
      const objectivesComplete = [...state.objectivesComplete]
      objectivesComplete[index] = true
      return { objectivesComplete }
    }),

  // Reset all per-mission state (keeps currentMission).
  resetMission: () => set(initialMissionState()),

  // End the mission in defeat. Defaults to true; pass false to clear.
  setGameOver: (value = true) => set({ isGameOver: value }),

  // End the mission in victory. Defaults to true; pass false to clear.
  setVictory: (value = true) => set({ isVictory: value }),
}))
