/// <reference types="vite/client" />

declare module 'virtual:pwa-register' {
  export function registerSW(options?: {
    onNeedRefresh?: () => void
    onOfflineReady?: () => void
    onRegistered?: (
      sw: ServiceWorkerRegistration | undefined,
      isOnline: boolean,
    ) => void
  }): void
}

declare module 'virtual:pwa-register/react' {
  export { registerSW } from 'virtual:pwa-register'
  export function useRegisterSW(options?: {
    immediate?: boolean
    onNeedRefresh?: () => void
    onOfflineReady?: () => void
    onRegistered?: (sw: ServiceWorkerRegistration | undefined, isOnline: boolean) => void
  }): {
    needRefresh: [boolean, React.Dispatch<React.SetStateAction<boolean>>]
    offlineReady: [boolean, React.Dispatch<React.SetStateAction<boolean>>]
    updateServiceWorker: () => Promise<ServiceWorkerRegistration | undefined>
  }
}
