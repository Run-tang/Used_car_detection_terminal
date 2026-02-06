# 车易检·检测端

<p align="center">
  <strong>专业的二手车检测与评估移动端应用</strong>
</p>

<p align="center">
  基于 Next.js 16 + React 19 + shadcn/ui 构建的现代化检测端系统
</p>

---

## 📋 项目简介

**车易检·检测端** 是一款为专业检测师设计的二手车检测移动应用。系统提供完整的检测工作流程，从工单接收、现场检测到报告生成，实现检测业务全流程数字化管理。

### 核心功能

| 模块 | 功能描述 |
|------|----------|
| 🔐 **登录认证** | 支持短信验证码和密码登录，安全的用户会话管理 |
| 📋 **工单管理** | 工单列表、状态筛选、详情查看、开始检测 |
| 🔍 **车辆检测** | 18项标准检测模块，动态模板，图片/视频采集 |
| 📊 **检测报告** | 自动生成报告、异常汇总、导出分享 |
| 📜 **历史记录** | 检测历史查询、按日期/车牌筛选 |
| 👤 **个人中心** | 检测师信息、密码修改、退出登录 |

### 检测模块（18项）

1. 证件手续 2. 车型信息 3. 车身主图 4. 机电检查
5. 车头 6. 发动机舱 7. 右前车身 8. 右前内饰
9. 右后车身 10. 右后内饰 11. 车尾 12. 后备箱内部
13. 左后车身 14. 左后内饰 15. 左前车身 16. 左前内饰
17. 火烧涉水检查 18. 工况视频拍摄

---

## 🚀 快速开始

### 环境要求

| 依赖 | 版本要求 |
|------|----------|
| Node.js | >= 18.0.0 |
| npm | >= 9.0.0 |

### 安装与运行

```bash
# 1. 克隆项目
git clone <repository-url>
cd Used_car_detection_terminal

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 访问应用
# 默认地址: http://localhost:5001
```

### 测试账号

| 登录方式 | 账号 | 凭证 |
|----------|------|------|
| 密码登录 | 13800138000 | 123456 |
| 验证码登录 | 任意手机号 | 任意验证码 |

---

## 📁 项目结构

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # 根布局 + 全局认证
│   ├── page.tsx                 # 首页（重定向）
│   ├── login/page.tsx           # 登录页
│   ├── work-orders/             # 工单管理
│   │   ├── page.tsx             # 工单列表
│   │   └── [id]/page.tsx        # 工单详情
│   ├── inspection/page.tsx      # 检测流程
│   ├── reports/                 # 检测报告
│   │   ├── page.tsx             # 报告列表
│   │   └── [id]/page.tsx        # 报告详情
│   ├── history/page.tsx         # 历史记录
│   └── profile/page.tsx         # 个人中心
│
├── components/                   # 公共组件
│   ├── ui/                      # shadcn/ui 基础组件
│   ├── PageHeader.tsx           # 页面头部
│   ├── BottomNav.tsx            # 底部导航栏
│   └── inspection-modules/      # 检测模块组件
│
├── lib/                         # 工具库
│   ├── auth-context.tsx         # 认证上下文
│   ├── storage.ts               # localStorage 封装
│   ├── mock-data.ts             # 模拟数据生成
│   └── report-generator.ts      # 报告生成器
│
├── hooks/                       # 自定义 Hooks
│   └── use-auth.ts              # 认证 Hook
│
├── types/                       # TypeScript 类型定义
│   └── inspection.ts            # 检测相关类型
│
└── config/                      # 配置文件
    └── inspection-modules.ts    # 检测模块注册表
```

---

## 🛠 技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| 框架 | Next.js (App Router) | 16.1.1 |
| 前端 | React | 19.2.3 |
| 语言 | TypeScript | 5.x |
| UI 组件 | shadcn/ui (Radix UI) | latest |
| 样式 | Tailwind CSS | 4.x |
| 图标 | Lucide React | 0.468.0 |
| 表单 | React Hook Form + Zod | 7.x / 4.x |
| 图表 | Recharts | 2.15.4 |

---

## 📱 页面预览

### 主要页面

- **登录页** (`/login`) - 双模式登录（验证码/密码）
- **工单列表** (`/work-orders`) - 状态筛选、搜索
- **工单详情** (`/work-orders/[id]`) - 车辆信息、开始检测
- **检测流程** (`/inspection`) - 18项模块检测
- **报告列表** (`/reports`) - 所有检测报告
- **报告详情** (`/reports/[id]`) - 概览/详情/图片/视频
- **历史记录** (`/history`) - 检测历史、状态统计
- **个人中心** (`/profile`) - 用户信息、退出登录

---

## ⚙️ 配置说明

### 端口配置

开发服务器默认运行在 `5001` 端口，可在 `scripts/dev.sh` 中修改：

```bash
PORT=5001 next dev
```

### 模拟数据

系统首次启动时自动生成模拟数据：
- 10 条工单（30天内随机分布）
- 15+ 种车型
- 自动生成对应的检测报告和历史记录

清除数据后刷新页面会重新生成：

```javascript
// 浏览器控制台执行
localStorage.clear()
```

---

## 📝 开发规范

### 组件开发

```tsx
// 优先使用 shadcn/ui 组件
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
```

### 路径别名

```tsx
// 使用 @/ 别名导入
import { useAuth } from '@/hooks/use-auth'
import { workOrderStorage } from '@/lib/storage'
import type { WorkOrder } from '@/types/inspection'
```

### 客户端组件

```tsx
// 需要交互的组件添加 'use client' 指令
'use client'

import { useState } from 'react'
```

---

## 🔧 常用命令

```bash
# 开发模式
npm run dev

# 生产构建
npm run build

# 启动生产服务
npm run start

# 类型检查
npm run ts-check

# 代码检查
npm run lint
```

---

## 📄 许可证

MIT License

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！
