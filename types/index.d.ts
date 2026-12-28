declare module 'claude-code' {
  export interface SystemLoad {
    memory: number
    cpu: number
    gpu: number
  }
  interface PluginState {
    'snowfall-theme': { fill: number; cacheAt: number; load: SystemLoad | null }
  }
}
