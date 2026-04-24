import type { App, Component } from 'vue'

type SFCWithInstall<T> = T & { install(app: App): void }

export const withInstall = <T extends Component>(component: T, alias?: string): SFCWithInstall<T> => {
  const comp = component as SFCWithInstall<T>
  comp.install = (app: App) => {
    const name = (component as any).name || 'Component'
    app.component(name, component)
    if (alias) {
      app.component(alias, component)
    }
  }
  return comp
}

export const withInstallFunction = <T>(fn: T, name: string): SFCWithInstall<T> => {
  const func = fn as SFCWithInstall<T>
  func.install = (app: App) => {
    app.config.globalProperties[name] = fn
  }
  return func
}
