# zsh-themes 产品需求文档 (PRD)

## 1. 项目概述

### 1.1 项目背景

zsh (Z Shell) 是 macOS 和 Linux 系统上广受欢迎的 Shell 环境，拥有丰富的主题生态。Oh My Zsh 作为最流行的 zsh 框架，内置了 300+ 主题，但用户缺乏一个统一、直观的平台来浏览、对比和了解这些主题。

### 1.2 项目目标

构建一个专业、美观的 zsh 主题展示网站，帮助用户：
- **发现** 适合自己风格和需求的主题
- **预览** 主题在实际终端中的显示效果
- **快速** 获取安装命令，一键配置环境

### 1.3 项目范围

**包含**：
- 全部 Oh My Zsh 内置主题的收录与展示
- 在线终端渲染预览
- 静态截图 fallback
- 主题分类与筛选
- 一键复制安装命令
- 每日自动数据同步

**不包含**：
- 主题编辑功能
- 用户账号系统
- 社区评分评论

---

## 2. 用户分析

### 2.1 目标用户

| 用户群体 | 特征 | 需求 |
|---------|------|------|
| zsh 新手 | 刚接触 zsh，想美化终端 | 快速找到好看的主题 |
| 开发者 | 追求效率，需要状态显示 | 寻找功能性强的主题 |
| 系统管理员 | 跨服务器操作 | 简洁、轻量的主题 |
| 主题爱好者 | 收集各种主题 | 浏览全部主题，对比差异 |

### 2.2 用户场景

1. **场景一**：用户在安装 zsh 后，想找一个炫酷的主题，通过浏览网站找到心仪的主题并安装。
2. **场景二**：用户想更换当前主题，在网站上对比多个主题的预览效果后做出选择。
3. **场景三**：开发者希望终端显示 Git 状态、当前路径等信息，通过分类筛选找到合适的主题。

---

## 3. 核心功能

### 3.1 功能优先级

| 优先级 | 功能模块 | 功能描述 |
|--------|---------|---------|
| P0 | 主题展示 | 在线渲染预览、静态截图 fallback |
| P0 | 安装命令 | 一键复制 zsh / oh-my-zsh 安装命令 |
| P0 | 分类浏览 | 按 5 种风格分类展示 |
| P1 | 筛选搜索 | 按颜色、风格、来源筛选 |
| P1 | 详情页 | 主题完整信息展示 |
| P2 | 主题对比 | 并排对比多个主题 |
| P2 | 搜索建议 | 搜索关键词补全 |

### 3.2 功能详细说明

#### 3.2.1 主题分类体系

```
├── 简约派 (Minimal)
│   └── 纯文字提示符，无额外装饰
├── 炫酷系 (Showcase)
│   ├── Nerd Font 图标
│   ├── ASCII 艺术字
│   └── 动态效果
├── 极客风 (Geek)
│   ├── Git 状态实时显示
│   ├── 系统信息展示（CPU/内存）
│   └── 命令耗时统计
├── 实用派 (Productive)
│   ├── 多行提示符
│   ├── 目录快速跳转
│   └── 命令历史增强
└── 复刻系 (Classic)
    ├── Oh My Zsh 内置经典主题
    ├── Powerline 系列
    └── 经典主题移植
```

#### 3.2.2 筛选维度

- **风格分类**: 5 大类别
- **颜色主题**: 暗色、亮色、彩色
- **来源**: 官方内置、社区贡献、精选推荐
- **特性**: Git 状态、显示路径、时间显示

#### 3.2.3 预览功能

**在线渲染**：
- 使用 xterm.js 模拟终端渲染
- 可配置字体、配色、透明度
- 支持交互操作（输入命令查看效果）

**静态截图 fallback**：
- 当在线渲染失败时展示
- 展示主题的标准终端效果

#### 3.2.4 安装命令

```
# Oh My Zsh 用户
zsh themes:install <theme-name>

# 直接安装
git clone <theme-repo> ~/.oh-my-zsh/custom/themes/
```

---

## 4. 页面结构

### 4.1 页面列表

| 页面 | 路由 | 描述 |
|------|------|------|
| 首页 | `/` | 精选主题展示 + 分类入口 + 搜索 |
| 主题列表 | `/themes` | 筛选器 + 主题卡片网格 |
| 主题详情 | `/themes/[name]` | 预览 + 安装命令 + 详情信息 |
| 分类页 | `/categories/[category]` | 特定分类的主题列表 |

### 4.2 页面详细设计

#### 4.2.1 首页 (`/`)

```
[Header]
├── Logo: zsh-themes
├── 搜索栏: 关键词搜索
└── 导航: 首页 / 主题 / 分类

[Hero 区域]
├── 标题: 发现完美的 zsh 主题
├── 副标题: 收录全部 Oh My Zsh 内置主题
└── CTA: 开始探索

[精选主题]
├── 标题: 精选主题
└── 卡片网格: 6 个精选主题展示

[分类导航]
├── 简约派 │ 炫酷系 │ 极客风 │ 实用派 │ 复刻系
└── 每个分类 3 个示例主题

[Footer]
├── GitHub 链接
└── 数据来源说明
```

#### 4.2.2 主题列表页 (`/themes`)

```
[Header]
├── Logo + 搜索栏 + 导航

[主内容区 - 左右布局]
├── 左侧边栏 (筛选面板)
│   ├── 风格分类 (多选)
│   ├── 颜色主题 (单选)
│   ├── 来源 (多选)
│   └── 特性标签 (多选)
│
└── 右侧内容区
    ├── 顶部工具栏
    │   ├── 搜索框
    │   ├── 排序: 最新 / 最热 / 名称
    │   └── 显示模式: 网格 / 列表
    │
    └── 主题卡片网格
        └── 主题卡片 (显示: 截图 + 名称 + 标签)

[Pagination]
└── 分页组件
```

#### 4.2.3 主题详情页 (`/themes/[name]`)

```
[Header]
├── Logo + 搜索栏 + 导航

[主内容区]
├── 左侧 - 预览区域
│   ├── 在线预览 (xterm.js 终端)
│   ├── 静态截图 (fallback)
│   └── 刷新预览按钮
│
└── 右侧 - 信息面板
    ├── 主题名称
    ├── 作者 (如有)
    ├── 描述
    ├── 标签: [风格] [颜色] [特性]
    │
    ├── 安装命令区
    │   ├── Oh My Zsh 安装
    │   │   ├── 命令内容
    │   │   └── 复制按钮
    │   └── 直接安装
    │       ├── 命令内容
    │       └── 复制按钮
    │
    ├── 依赖信息
    │   ├── 字体要求 (如: Nerd Font)
    │   ├── 插件依赖
    │   └── 配色要求
    │
    └── 相关推荐
        └── 相似主题卡片

[底部]
├── 上一主题 / 下一主题 导航
└── 相关主题链接
```

---

## 5. 数据架构

### 5.1 主题数据结构

```typescript
interface ZshTheme {
  // 基础信息
  id: string;           // 唯一标识 (文件名)
  name: string;         // 展示名称
  description: string;  // 主题描述
  
  // 分类信息
  category: 'minimal' | 'showcase' | 'geek' | 'productive' | 'classic';
  tags: string[];       // 标签列表
  
  // 视觉属性
  colors: {
    primary: string;
    background: string;
    text: string;
  };
  colorScheme: 'dark' | 'light' | 'colorful';
  
  // 来源信息
  source: 'official' | 'community';
  isFeatured: boolean;  // 是否精选
  
  // 安装信息
  installCommands: {
    ohMyZsh: string;    // Oh My Zsh 安装命令
    direct: string;     // 直接安装命令
  };
  dependencies?: string[];  // 依赖 (字体、插件等)
  
  // 预览资源
  preview: {
    screenshot?: string;   // 静态截图路径
    terminalConfig?: {     // 在线渲染配置
      fontFamily: string;
      theme: string;
    };
  };
  
  // 元数据
  author?: string;
  repoUrl?: string;
  lastUpdated: string;
}
```

### 5.2 数据源

- **官方源**: https://github.com/ohmyzsh/ohmyzsh/tree/master/themes
- **同步频率**: 每日 1 次
- **数据存储**: 项目仓库 `data/` 目录

### 5.3 精选配置 (`curated.yaml`)

```yaml
featured:
  - agnoster
  - powerlevel10k
  - robbyrussell
  - ys
  - arrow
  - af-magic

categories:
  minimal:
    - stripped
    - apple
    - simple
  showcase:
    - powerlevel10k
    - agnoster
  geek:
    - af-magic
    - robbyrussell
  productive:
    -avit
  classic:
    -ys
    -kolo
```

---

## 6. 技术架构

### 6.1 技术栈

| 层级 | 技术选型 | 说明 |
|------|---------|------|
| 前端框架 | Next.js 14+ | App Router, Server Components |
| 语言 | TypeScript | 类型安全 |
| 样式 | Tailwind CSS | 原子化 CSS |
| 终端渲染 | xterm.js | Web 终端模拟 |
| 部署平台 | Vercel | 自动部署 |
| 数据同步 | GitHub Actions | 定时任务 |

### 6.2 目录结构

```
zsh-themes/
├── .github/
│   └── workflows/
│       └── sync-themes.yml    # 数据同步脚本
├── data/
│   ├── themes/                # 主题 JSON 数据
│   │   ├── agnoster.json
│   │   ├── robbyrussell.json
│   │   └── ...
│   ├── screenshots/           # 主题截图
│   │   ├── agnoster.png
│   │   └── ...
│   ├── curated.yaml           # 精选配置
│   └── metadata.json          # 元数据
├── src/
│   ├── app/
│   │   ├── page.tsx           # 首页
│   │   ├── layout.tsx         # 根布局
│   │   ├── globals.css        # 全局样式
│   │   ├── themes/
│   │   │   ├── page.tsx       # 主题列表页
│   │   │   └── [name]/
│   │   │       └── page.tsx   # 主题详情页
│   │   └── categories/
│   │       └── [category]/
│   │           └── page.tsx   # 分类页
│   ├── components/
│   │   ├── ui/                # 基础 UI 组件
│   │   ├── themes/            # 主题相关组件
│   │   └── layout/            # 布局组件
│   ├── lib/
│   │   ├── themes.ts          # 主题数据处理
│   │   ├── sync.ts            # 同步脚本
│   │   └── utils.ts           # 工具函数
│   └── hooks/                 # React Hooks
├── public/
├── prd.md                     # 本文档
├── curated.yaml               # 精选配置
├── package.json
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

### 6.3 数据同步流程

```mermaid
graph TD
    A[GitHub Actions 触发] --> B[Clone Oh My Zsh 仓库]
    B --> C[扫描 themes/ 目录]
    C --> D[解析主题文件]
    D --> E[生成元数据]
    E --> F[下载截图]
    F --> G[对比版本差异]
    G --> H[更新 data/ 目录]
    H --> I[提交 commit]
    I --> J[Vercel 自动部署]
```

**触发条件**：
1. **定时触发**: 每日凌晨 2:00 (UTC+8)
2. **Webhook 触发**: Oh My Zsh 仓库发布新版本
3. **手动触发**: GitHub Actions 页面操作

---

## 7. 用户流程

### 7.1 浏览并安装主题流程

```
用户访问首页
    ↓
浏览精选主题 / 分类导航
    ↓
进入主题列表页
    ↓
使用筛选器缩小范围
    ↓
点击感兴趣的主题
    ↓
查看详情页（预览效果）
    ↓
确认安装命令
    ↓
复制命令到终端执行
    ↓
完成主题安装
```

### 7.2 搜索主题流程

```
用户在任意页面使用搜索框
    ↓
输入关键词
    ↓
实时显示匹配结果
    ↓
选择目标主题
    ↓
进入详情页
```

---

## 8. 非功能性需求

### 8.1 性能需求

| 指标 | 要求 |
|------|------|
| 首屏加载时间 | < 2s (3G 网络) |
| 页面切换时间 | < 500ms |
| 图片懒加载 | 支持 |
| 静态资源缓存 | 长期缓存 |

### 8.2 兼容性

| 浏览器 | 版本 |
|--------|------|
| Chrome | 最新版 |
| Firefox | 最新版 |
| Safari | 最新版 |
| Edge | 最新版 |

### 8.3 可访问性

- 符合 WCAG 2.1 AA 标准
- 支持键盘导航
- 图片 alt 文本完整
- 颜色对比度达标

### 8.4 SEO

- 语义化 HTML
- Meta 标签完善
- Open Graph 协议支持
- Sitemap 生成

---

## 9. 项目里程碑

### Phase 1: 基础功能
- [ ] 项目初始化 (Next.js + TypeScript + Tailwind)
- [ ] 基础 UI 组件库
- [ ] 主题数据结构定义
- [ ] GitHub Actions 同步脚本

### Phase 2: 核心页面
- [ ] 首页开发
- [ ] 主题列表页开发
- [ ] 主题详情页开发
- [ ] 在线预览功能 (xterm.js)

### Phase 3: 数据完善
- [ ] 首次全量数据同步
- [ ] 精选配置整理
- [ ] 静态截图采集
- [ ] 分类标签补充

### Phase 4: 上线优化
- [ ] 性能优化
- [ ] SEO 优化
- [ ] 部署配置
- [ ] 监控告警

---

## 10. 风险与应对

| 风险 | 影响 | 应对措施 |
|------|------|---------|
| Oh My Zsh 仓库结构变更 | 数据同步失败 | 同步脚本增加异常处理，失败告警 |
| 主题数量过多导致页面卡顿 | 用户体验下降 | 分页加载、虚拟列表 |
| 在线渲染兼容性问题 | 部分主题无法预览 | 静态截图 fallback |
| 版权问题 | 法律风险 | 仅展示和链接，不修改主题文件 |

---

## 11. 附录

### 11.1 参考资料

- Oh My Zsh 官方仓库: https://github.com/ohmyzsh/ohmyzsh
- xterm.js: https://xtermjs.org/
- Next.js 文档: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/

### 11.2 术语表

| 术语 | 说明 |
|------|------|
| zsh | Z Shell，Unix shell 的一种 |
| Oh My Zsh | zsh 的配置框架 |
| Nerd Font | 支持图标的字体 |
| Powerline | vim/powerline 状态栏主题 |
