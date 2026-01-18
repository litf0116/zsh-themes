import { ZshTheme, CuratedConfig, THEME_CATEGORIES, ThemeCategory } from './types';

const MOCK_THEMES: ZshTheme[] = [
  {
    id: 'robbyrussell',
    name: 'robbyrussell',
    description: 'Oh My Zsh 的默认主题，简洁的右侧对齐提示符',
    category: 'classic',
    tags: ['git'],
    colors: {
      primary: '#ffffff',
      background: '#000000',
      text: '#ffffff',
    },
    colorScheme: 'dark',
    source: 'official',
    isFeatured: true,
    installCommands: {
      ohMyZsh: 'zsh themes:install robbyrussell',
      direct: 'git clone https://github.com/ohmyzsh/ohmyzsh.git ~/.oh-my-zsh && echo "ZSH_THEME=robbyrussell" >> ~/.zshrc',
    },
    preview: {},
    lastUpdated: '2024-01-18',
  },
  {
    id: 'agnoster',
    name: 'agnoster',
    description: '一个显示 Git 状态、路径和电池电量的分段式提示符主题',
    category: 'showcase',
    tags: ['git', 'path', 'battery'],
    colors: {
      primary: '#ffffff',
      background: '#1a1a2e',
      text: '#ffffff',
    },
    colorScheme: 'dark',
    source: 'official',
    isFeatured: true,
    installCommands: {
      ohMyZsh: 'zsh themes:install agnoster',
      direct: 'git clone https://github.com/ohmyzsh/ohmyzsh.git ~/.oh-my-zsh && echo "ZSH_THEME=agnoster" >> ~/.zshrc',
    },
    dependencies: ['powerline fonts'],
    preview: {},
    lastUpdated: '2024-01-18',
  },
  {
    id: 'powerlevel10k',
    name: 'powerlevel10k',
    description: '一个快速、可定制且功能强大的 Zsh 提示符主题',
    category: 'showcase',
    tags: ['git', 'path', 'battery', 'status'],
    colors: {
      primary: '#ffffff',
      background: '#1a1a2e',
      text: '#ffffff',
    },
    colorScheme: 'dark',
    source: 'community',
    isFeatured: true,
    installCommands: {
      ohMyZsh: 'git clone https://github.com/romkatv/powerlevel10k.git ~/.oh-my-zsh/custom/themes/powerlevel10k && echo "ZSH_THEME=powerlevel10k/powerlevel10k" >> ~/.zshrc',
      direct: 'git clone https://github.com/romkatv/powerlevel10k.git ~/.powerlevel10k',
    },
    dependencies: ['Nerd Font'],
    preview: {},
    lastUpdated: '2024-01-18',
  },
  {
    id: 'ys',
    name: 'ys',
    description: '一个简洁美观的主题，带有 Git 状态显示',
    category: 'classic',
    tags: ['git'],
    colors: {
      primary: '#ffffff',
      background: '#1c1c1c',
      text: '#ffffff',
    },
    colorScheme: 'dark',
    source: 'official',
    isFeatured: true,
    installCommands: {
      ohMyZsh: 'zsh themes:install ys',
      direct: 'git clone https://github.com/ohmyzsh/ohmyzsh.git ~/.oh-my-zsh && echo "ZSH_THEME=ys" >> ~/.zshrc',
    },
    preview: {},
    lastUpdated: '2024-01-18',
  },
  {
    id: 'minimal',
    name: 'minimal',
    description: '一个极简的 zsh 主题，只显示必要的信息',
    category: 'minimal',
    tags: [],
    colors: {
      primary: '#ffffff',
      background: '#000000',
      text: '#ffffff',
    },
    colorScheme: 'dark',
    source: 'official',
    isFeatured: false,
    installCommands: {
      ohMyZsh: 'zsh themes:install minimal',
      direct: 'git clone https://github.com/ohmyzsh/ohmyzsh.git ~/.oh-my-zsh && echo "ZSH_THEME=minimal" >> ~/.zshrc',
    },
    preview: {},
    lastUpdated: '2024-01-18',
  },
  {
    id: 'arrow',
    name: 'arrow',
    description: '一个简单的箭头样式提示符',
    category: 'minimal',
    tags: [],
    colors: {
      primary: '#ffffff',
      background: '#000000',
      text: '#ffffff',
    },
    colorScheme: 'dark',
    source: 'official',
    isFeatured: true,
    installCommands: {
      ohMyZsh: 'zsh themes:install arrow',
      direct: 'git clone https://github.com/ohmyzsh/ohmyzsh.git ~/.oh-my-zsh && echo "ZSH_THEME=arrow" >> ~/.zshrc',
    },
    preview: {},
    lastUpdated: '2024-01-18',
  },
  {
    id: 'af-magic',
    name: 'af-magic',
    description: '一个带有动态 Git 状态显示的魔法主题',
    category: 'geek',
    tags: ['git'],
    colors: {
      primary: '#ffffff',
      background: '#1a1a2e',
      text: '#ffffff',
    },
    colorScheme: 'dark',
    source: 'official',
    isFeatured: true,
    installCommands: {
      ohMyZsh: 'zsh themes:install af-magic',
      direct: 'git clone https://github.com/ohmyzsh/ohmyzsh.git ~/.oh-my-zsh && echo "ZSH_THEME=af-magic" >> ~/.zshrc',
    },
    preview: {},
    lastUpdated: '2024-01-18',
  },
  {
    id: 'stripped',
    name: 'stripped',
    description: '一个完全无装饰的极简主题',
    category: 'minimal',
    tags: [],
    colors: {
      primary: '#ffffff',
      background: '#000000',
      text: '#ffffff',
    },
    colorScheme: 'dark',
    source: 'official',
    isFeatured: false,
    installCommands: {
      ohMyZsh: 'zsh themes:install stripped',
      direct: 'git clone https://github.com/ohmyzsh/ohmyzsh.git ~/.oh-my-zsh && echo "ZSH_THEME=stripped" >> ~/.zshrc',
    },
    preview: {},
    lastUpdated: '2024-01-18',
  },
  {
    id: 'apple',
    name: 'apple',
    description: '模仿 macOS 风格的简单主题',
    category: 'minimal',
    tags: ['path'],
    colors: {
      primary: '#ffffff',
      background: '#000000',
      text: '#ffffff',
    },
    colorScheme: 'dark',
    source: 'official',
    isFeatured: false,
    installCommands: {
      ohMyZsh: 'zsh themes:install apple',
      direct: 'git clone https://github.com/ohmyzsh/ohmyzsh.git ~/.oh-my-zsh && echo "ZSH_THEME=apple" >> ~/.zshrc',
    },
    preview: {},
    lastUpdated: '2024-01-18',
  },
  {
    id: 'avit',
    name: 'avit',
    description: '一个功能丰富的主题，显示 Git 状态和系统信息',
    category: 'productive',
    tags: ['git', 'status'],
    colors: {
      primary: '#ffffff',
      background: '#1c1c1c',
      text: '#ffffff',
    },
    colorScheme: 'dark',
    source: 'official',
    isFeatured: false,
    installCommands: {
      ohMyZsh: 'zsh themes:install avit',
      direct: 'git clone https://github.com/ohmyzsh/ohmyzsh.git ~/.oh-my-zsh && echo "ZSH_THEME=avit" >> ~/.zshrc',
    },
    preview: {},
    lastUpdated: '2024-01-18',
  },
];

const CURATED_CONFIG: CuratedConfig = {
  featured: ['agnoster', 'powerlevel10k', 'robbyrussell', 'ys', 'arrow', 'af-magic'],
  categories: {
    minimal: ['minimal', 'apple', 'stripped'],
    showcase: ['powerlevel10k', 'agnoster'],
    geek: ['af-magic', 'robbyrussell'],
    productive: ['avit'],
    classic: ['ys'],
  },
};

export function getAllThemes(): ZshTheme[] {
  return MOCK_THEMES;
}

export function getThemeById(id: string): ZshTheme | null {
  return MOCK_THEMES.find(t => t.id === id) || null;
}

export function getFeaturedThemes(): ZshTheme[] {
  return MOCK_THEMES.filter(t => t.isFeatured);
}

export function getThemesByCategory(category: string): ZshTheme[] {
  return MOCK_THEMES.filter(t => t.category === category);
}

export function getCuratedConfig(): CuratedConfig {
  return CURATED_CONFIG;
}

export function searchThemes(query: string): ZshTheme[] {
  const lowerQuery = query.toLowerCase();
  
  return MOCK_THEMES.filter(theme => 
    theme.name.toLowerCase().includes(lowerQuery) ||
    theme.description.toLowerCase().includes(lowerQuery) ||
    theme.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

export function filterThemes(filters: {
  categories?: string[];
  colorScheme?: string;
  tags?: string[];
  search?: string;
}): ZshTheme[] {
  let themes = getAllThemes();

  if (filters.categories && filters.categories.length > 0) {
    themes = themes.filter(t => filters.categories!.includes(t.category));
  }

  if (filters.colorScheme) {
    themes = themes.filter(t => t.colorScheme === filters.colorScheme);
  }

  if (filters.tags && filters.tags.length > 0) {
    themes = themes.filter(t => 
      filters.tags!.some(tag => t.tags.includes(tag))
    );
  }

  if (filters.search) {
    const lowerQuery = filters.search.toLowerCase();
    themes = themes.filter(t =>
      t.name.toLowerCase().includes(lowerQuery) ||
      t.description.toLowerCase().includes(lowerQuery) ||
      t.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  }

  return themes;
}

export function getCategoryInfo(key: string) {
  return THEME_CATEGORIES.find(c => c.key === key);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getThemeInstallCommand(themeId: string): string {
  return `zsh themes:install ${themeId}`;
}

export function getThemeDirectInstallCommand(themeId: string): string {
  return `git clone https://github.com/ohmyzsh/ohmyzsh.git ~/.oh-my-zsh && echo "ZSH_THEME=${themeId}" >> ~/.zshrc`;
}
