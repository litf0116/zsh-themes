export type ThemeCategory = 'minimal' | 'showcase' | 'geek' | 'productive' | 'classic';

export type ColorScheme = 'dark' | 'light' | 'colorful';

export type ThemeSource = 'official' | 'community';

export interface ThemeColors {
  primary: string;
  background: string;
  text: string;
}

export interface InstallCommands {
  ohMyZsh: string;
  direct: string;
}

export interface TerminalConfig {
  fontFamily: string;
  theme: string;
}

export interface ThemePreview {
  screenshot?: string;
  terminalConfig?: TerminalConfig;
}

export interface ZshTheme {
  id: string;
  name: string;
  description: string;
  category: ThemeCategory;
  tags: string[];
  colors: ThemeColors;
  colorScheme: ColorScheme;
  source: ThemeSource;
  isFeatured: boolean;
  installCommands: InstallCommands;
  dependencies?: string[];
  preview: ThemePreview;
  author?: string;
  repoUrl?: string;
  lastUpdated: string;
}

export interface CuratedConfig {
  featured: string[];
  categories: {
    [key in ThemeCategory]: string[];
  };
}

export interface ThemeMetadata {
  total: number;
  lastUpdated: string;
  source: string;
}

export const THEME_CATEGORIES: { key: ThemeCategory; label: string; description: string }[] = [
  { key: 'minimal', label: '简约派', description: '纯文字提示符，无额外装饰' },
  { key: 'showcase', label: '炫酷系', description: 'Nerd Font 图标、ASCII 艺术字' },
  { key: 'geek', label: '极客风', description: 'Git 状态、系统信息显示' },
  { key: 'productive', label: '实用派', description: '多行提示符、目录跳转' },
  { key: 'classic', label: '复刻系', description: '经典主题移植' },
];

export const THEME_TAGS = [
  'git',
  'hg',
  'svn',
  'path',
  'battery',
  'status',
  'execution-time',
] as const;

export type ThemeTag = typeof THEME_TAGS[number];
