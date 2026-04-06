import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Auth store
export const useAuthStore = create((set) => ({
  user: null,
  session: null,
  loading: true,
  setUser: (user) => set({ user }),
  setSession: (session) => set({ session, user: session?.user ?? null }),
  setLoading: (loading) => set({ loading }),
  logout: () => set({ user: null, session: null }),
}))

// Form wizard store — persisted to sessionStorage
export const useFormStore = create(
  persist(
    (set, get) => ({
      // Selection
      selectedEventType: null,
      selectedTemplateId: null,
      selectedPackageId: null,

      // Form data
      formData: {},
      currentStep: 0,

      // Actions
      setEventType: (eventType) => set({ selectedEventType: eventType }),
      setTemplate: (templateId) => set({ selectedTemplateId: templateId }),
      setPackage: (packageId) => set({ selectedPackageId: packageId }),
      updateFormData: (data) => set((state) => ({
        formData: { ...state.formData, ...data },
      })),
      setStep: (step) => set({ currentStep: step }),
      nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),
      prevStep: () => set((state) => ({ currentStep: Math.max(0, state.currentStep - 1) })),
      resetForm: () => set({
        selectedEventType: null,
        selectedTemplateId: null,
        selectedPackageId: null,
        formData: {},
        currentStep: 0,
      }),
    }),
    {
      name: 'nosvemos-form',
      storage: {
        getItem: (name) => {
          const str = sessionStorage.getItem(name)
          return str ? JSON.parse(str) : null
        },
        setItem: (name, value) => sessionStorage.setItem(name, JSON.stringify(value)),
        removeItem: (name) => sessionStorage.removeItem(name),
      },
    }
  )
)
