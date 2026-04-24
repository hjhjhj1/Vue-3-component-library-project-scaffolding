import type { App } from 'vue'
import VButton from './components/Button'
import './styles/index.css'

const components = [
  VButton
]

const install = (app: App): void => {
  components.forEach((component) => {
    if ((component as any).install) {
      app.use(component)
    }
  })
}

export {
  VButton
}

export default {
  install,
  version: '1.0.0'
}

export * from './components/Button'
