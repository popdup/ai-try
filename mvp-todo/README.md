# 待办事项

React + TypeScript + Vite 实现的待办应用，支持优先级与本地持久化。

## 开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
npm run preview   # 预览构建结果
```

## 项目结构

```
src/
├── types/          # 类型定义
│   └── todo.ts
├── constants.ts    # 常量（存储 key、优先级文案）
├── hooks/
│   └── useTodos.ts # 待办状态与 localStorage 持久化
├── components/     # UI 组件
│   ├── TodoApp.tsx
│   ├── TodoInput.tsx
│   ├── TodoFilters.tsx
│   ├── TodoList.tsx
│   ├── TodoItem.tsx
│   ├── EmptyState.tsx
│   ├── Stats.tsx
│   └── *.module.css
├── App.tsx
├── main.tsx
└── index.css       # 全局样式与 CSS 变量
```
