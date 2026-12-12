/// <reference types="vite/client" />

export {}

declare global {
  interface Window {
    clarity?: {
      (command: 'set', key: string, value: string): void
      (command: 'event', name: string): void
    }
  }

  interface ImportMetaEnv {
    readonly VITE_API_URL?: string
    readonly DEV: boolean
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv
  }
}
