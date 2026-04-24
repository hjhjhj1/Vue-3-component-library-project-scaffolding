# Vue 3 Component Library

一个现代化的 Vue 3 组件库项目脚手架，使用 TypeScript、Vite、Tailwind CSS 和完整的工程化配置。

## ✨ 特性

- 🎨 **Vue 3 + TypeScript** - 完全支持 Vue 3 Composition API 和 TypeScript
- ⚡ **Vite** - 极速的开发服务器和优化的库模式构建
- 🧪 **Vitest** - 快速的单元测试框架，支持组件渲染、事件、插槽测试
- 🎯 **Tailwind CSS** - 原子化 CSS 框架，快速构建美观界面
- 📦 **按需加载** - 支持组件按需引入，减小打包体积
- 🔧 **代码规范** - ESLint + Prettier + Vue ESLint Plugin，统一代码风格
- 🔥 **热重载** - 开发时支持组件热更新

## 🛠 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| Vue | 3.4.x | 渐进式 JavaScript 框架 |
| TypeScript | 5.3.x | JavaScript 的超集 |
| Vite | 5.0.x | 下一代前端构建工具 |
| Vitest | 1.1.x | 下一代前端测试框架 |
| Vue Test Utils | 2.4.x | Vue 组件测试工具库 |
| Tailwind CSS | 3.4.x | 实用优先的 CSS 框架 |
| ESLint | 8.56.x | JavaScript/TypeScript 代码检查工具 |
| Prettier | 3.1.x | 代码格式化工具 |

## 📁 项目结构

```
vue3-component-library/
├── src/
│   ├── components/          # 组件目录
│   │   └── Button/          # Button 组件示例
│   │       ├── Button.vue   # Button 组件实现
│   │       ├── Button.test.ts # Button 组件测试
│   │       ├── index.ts     # Button 组件导出
│   │       └── types.ts     # Button 类型定义
│   ├── styles/              # 样式文件
│   │   └── index.css        # Tailwind CSS 入口
│   ├── utils/               # 工具函数
│   │   └── install.ts       # 组件安装工具
│   ├── App.vue              # 开发演示页面
│   ├── index.ts             # 组件库入口
│   └── main.ts              # 开发服务器入口
├── tests/
│   └── setup.ts             # 测试环境配置
├── dist/                    # 构建输出目录
├── .eslintrc.cjs            # ESLint 配置
├── .eslintignore            # ESLint 忽略文件
├── .prettierrc              # Prettier 配置
├── .prettierignore          # Prettier 忽略文件
├── tailwind.config.js       # Tailwind CSS 配置
├── postcss.config.js        # PostCSS 配置
├── tsconfig.json            # TypeScript 配置
├── tsconfig.node.json       # Vite 配置 TypeScript 支持
├── vite.config.ts           # Vite 构建配置
├── vitest.config.ts         # Vitest 测试配置
├── package.json             # 项目依赖和脚本
└── index.html               # HTML 入口文件
```

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

启动开发服务器，支持热重载：

```bash
npm run dev
```

访问 `http://localhost:3000` 查看组件演示页面。

### 构建组件库

构建生产版本的组件库：

```bash
npm run build
```

构建产物将输出到 `dist` 目录，包含：

- `vue3-component-library.es.js` - ES Module 格式
- `vue3-component-library.umd.js` - UMD 格式
- `style.css` - 样式文件
- `types/` - TypeScript 类型声明

### 生成类型声明

单独生成 TypeScript 类型声明：

```bash
npm run build:types
```

## 📦 使用方式

### 全量引入

```typescript
import { createApp } from 'vue'
import Vue3ComponentLibrary from 'vue3-component-library'
import 'vue3-component-library/dist/style.css'

const app = createApp(App)
app.use(Vue3ComponentLibrary)
app.mount('#app')
```

然后在组件中使用：

```vue
<template>
  <VButton type="primary">点击我</VButton>
</template>
```

### 按需引入

```typescript
import { createApp } from 'vue'
import { VButton } from 'vue3-component-library'
import 'vue3-component-library/dist/style.css'

const app = createApp(App)
app.use(VButton)
app.mount('#app')
```

或者在单文件组件中直接引入：

```vue
<script setup lang="ts">
import { VButton } from 'vue3-component-library'
</script>

<template>
  <VButton type="primary">点击我</VButton>
</template>
```

## 🧪 测试

### 运行测试

```bash
npm run test
```

### 运行测试并生成覆盖率报告

```bash
npm run test:coverage
```

### 启动测试 UI 界面

```bash
npm run test:ui
```

### 测试示例

项目包含了完整的测试示例，覆盖以下场景：

#### 组件渲染测试

```typescript
it('should render correctly', () => {
  const wrapper = mount(Button)
  expect(wrapper.find('button').exists()).toBe(true)
})

it('should apply primary type by default', () => {
  const wrapper = mount(Button)
  expect(wrapper.classes()).toContain('bg-primary-500')
})
```

#### 事件测试

```typescript
it('should emit click event when clicked', async () => {
  const wrapper = mount(Button)
  await wrapper.trigger('click')
  expect(wrapper.emitted('click')).toBeTruthy()
})

it('should NOT emit click when disabled', async () => {
  const wrapper = mount(Button, { props: { disabled: true } })
  await wrapper.trigger('click')
  expect(wrapper.emitted('click')).toBeFalsy()
})
```

#### 插槽测试

```typescript
it('should render default slot content', () => {
  const wrapper = mount(Button, {
    slots: { default: 'Click Me' }
  })
  expect(wrapper.text()).toBe('Click Me')
})
```

## 🔧 代码规范

### 代码检查

运行 ESLint 检查并自动修复：

```bash
npm run lint
```

仅检查不修复：

```bash
npm run lint:check
```

### 代码格式化

运行 Prettier 格式化代码：

```bash
npm run format
```

检查格式化状态：

```bash
npm run format:check
```

### ESLint 规则说明

- `vue/multi-word-component-names`: 关闭，允许单单词组件名
- `@typescript-eslint/no-explicit-any`: 警告，不推荐使用 `any`
- `@typescript-eslint/no-unused-vars`: 错误，不允许未使用的变量（下划线前缀除外）
- `no-console`: 生产环境警告，开发环境允许

### Prettier 配置

- **分号**: 不使用分号
- **引号**: 使用单引号
- **缩进**: 2 个空格
- **尾随逗号**: 不使用尾随逗号
- **行宽**: 100 字符

## 🎨 组件开发指南

### 创建新组件

1. 在 `src/components/` 下创建组件目录，例如 `MyComponent/`

2. 创建以下文件：
   - `MyComponent.vue` - 组件实现
   - `types.ts` - 类型定义
   - `index.ts` - 组件导出
   - `MyComponent.test.ts` - 组件测试

3. 组件实现示例：

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { myComponentProps, myComponentEmits } from './types'

const props = defineProps(myComponentProps)
const emit = defineEmits(myComponentEmits)
</script>

<template>
  <!-- 组件模板 -->
</template>
```

4. 类型定义示例：

```typescript
import type { PropType } from 'vue'

export type MyComponentType = 'type1' | 'type2'

export const myComponentProps = {
  type: {
    type: String as PropType<MyComponentType>,
    default: 'type1'
  }
} as const

export const myComponentEmits = {
  change: (value: string) => typeof value === 'string'
} as const
```

5. 组件导出示例：

```typescript
import { withInstall } from '@/utils/install'
import MyComponent from './MyComponent.vue'

export const VMyComponent = withInstall(MyComponent)
export default VMyComponent

export * from './types'
```

6. 在 `src/index.ts` 中注册新组件：

```typescript
import VMyComponent from './components/MyComponent'

const components = [
  VButton,
  VMyComponent  // 添加新组件
]
```

### Tailwind CSS 使用

项目已预配置 Tailwind CSS，可以直接使用原子化类名：

```vue
<template>
  <button class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
    按钮
  </button>
</template>
```

自定义主题颜色在 `tailwind.config.js` 中配置：

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        500: '#3b82f6',
        900: '#1e3a8a'
      }
    }
  }
}
```

## 📖 Button 组件 API

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| type | `primary \| secondary \| success \| warning \| danger \| ghost` | `primary` | 按钮类型 |
| size | `xs \| sm \| md \| lg \| xl` | `md` | 按钮大小 |
| shape | `rounded \| pill \| square` | `rounded` | 按钮形状 |
| disabled | `boolean` | `false` | 是否禁用 |
| loading | `boolean` | `false` | 是否加载中 |
| block | `boolean` | `false` | 是否块级元素 |
| outline | `boolean` | `false` | 是否边框模式 |
| text | `boolean` | `false` | 是否文字模式 |

### Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| click | `(event: MouseEvent)` | 点击事件 |

### Slots

| 插槽名 | 说明 |
|--------|------|
| default | 默认内容 |

## 🔄 发布到 NPM

### 构建项目

```bash
npm run build
```

### 登录 NPM

```bash
npm login
```

### 发布包

```bash
npm publish
```

## 📝 更新日志

### 1.0.0 (2026-04-24)

- 🎉 初始版本发布
- ✨ 支持 Vue 3 + TypeScript + Composition API
- ⚡ 集成 Vite 构建工具
- 🧪 支持 Vitest 单元测试
- 🎯 集成 Tailwind CSS
- 🔧 配置 ESLint + Prettier 代码规范
- 📦 支持组件按需加载
- 🧩 提供 Button 组件示例

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

## 📄 许可证

[MIT License](LICENSE)

## 👥 作者

- 您的名字

## 🙏 致谢

- [Vue.js](https://vuejs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vitest](https://vitest.dev/)
- [Vue Test Utils](https://test-utils.vuejs.org/)
