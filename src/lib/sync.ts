#!/usr/bin/env ts-node

import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

const OHMYZSH_REPO_PATH = './ohmyzsh-temp';
const DATA_THEMES_PATH = './data/themes';
const DATA_SCREENSHOTS_PATH = './data/screenshots';

interface ThemeMetadata {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  colors: {
    primary: string;
    background: string;
    text: string;
  };
  colorScheme: 'dark' | 'light' | 'colorful';
  source: 'official';
  isFeatured: boolean;
  installCommands: {
    ohMyZsh: string;
    direct: string;
  };
  dependencies?: string[];
  preview: {
    screenshot?: string;
    terminalConfig?: {
      fontFamily: string;
      theme: string;
    };
  };
  lastUpdated: string;
}

function parseThemeFile(themePath: string): Partial<ThemeMetadata> {
  const content = fs.readFileSync(themePath, 'utf-8');
  const fileName = path.basename(themePath, '.zsh-theme');

  const metadata: Partial<ThemeMetadata> = {
    id: fileName,
    name: fileName,
    description: '',
    category: 'classic',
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
      ohMyZsh: `zsh themes:install ${fileName}`,
      direct: `git clone https://github.com/ohmyzsh/ohmyzsh.git ~/.oh-my-zsh && echo "ZSH_THEME=${fileName}" >> ~/.zshrc`,
    },
    lastUpdated: new Date().toISOString().split('T')[0],
  };

  if (content.includes('git')) metadata.tags!.push('git');
  if (content.includes('hg')) metadata.tags!.push('hg');
  if (content.includes('svn')) metadata.tags!.push('svn');

  if (content.includes('prompt_dir') || content.includes('current_dir')) {
    metadata.tags!.push('path');
  }

  if (content.includes('battery') || content.includes('charge')) {
    metadata.tags!.push('battery');
  }

  if (content.includes('status') || content.includes('error')) {
    metadata.tags!.push('status');
  }

  if (content.includes('exec_time') || content.includes('timer')) {
    metadata.tags!.push('execution-time');
  }

  return metadata;
}

function syncThemes(): void {
  console.log('Starting zsh themes sync...');

  const themesDir = path.join(OHMYZSH_REPO_PATH, 'themes');
  if (!fs.existsSync(themesDir)) {
    console.error('Themes directory not found in Oh My Zsh repo');
    process.exit(1);
  }

  const files = fs.readdirSync(themesDir).filter(f => f.endsWith('.zsh-theme'));

  console.log(`Found ${files.length} themes`);

  if (!fs.existsSync(DATA_THEMES_PATH)) {
    fs.mkdirSync(DATA_THEMES_PATH, { recursive: true });
  }

  let synced = 0;
  for (const file of files) {
    const themePath = path.join(themesDir, file);
    const metadata = parseThemeFile(themePath);
    const outputPath = path.join(DATA_THEMES_PATH, `${metadata.id}.json`);

    fs.writeFileSync(outputPath, JSON.stringify(metadata, null, 2));
    synced++;
  }

  console.log(`Synced ${synced} themes to ${DATA_THEMES_PATH}`);

  generateMetadataIndex(files);
}

function generateMetadataIndex(themeIds: string[]): void {
  const metadata = {
    total: themeIds.length,
    lastUpdated: new Date().toISOString(),
    source: 'https://github.com/ohmyzsh/ohmyzsh',
  };

  fs.writeFileSync('./data/metadata.json', JSON.stringify(metadata, null, 2));
  console.log('Generated metadata.json');
}

syncThemes();
