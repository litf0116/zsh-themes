import { ZshTheme, THEME_CATEGORIES, ThemeCategory } from '@/lib/types';

describe('types', () => {
  describe('THEME_CATEGORIES', () => {
    it('should have 5 categories', () => {
      expect(THEME_CATEGORIES).toHaveLength(5);
    });

    it('should contain required categories', () => {
      const keys = THEME_CATEGORIES.map(c => c.key);
      expect(keys).toContain('minimal');
      expect(keys).toContain('showcase');
      expect(keys).toContain('geek');
      expect(keys).toContain('productive');
      expect(keys).toContain('classic');
    });

    it('each category should have label and description', () => {
      THEME_CATEGORIES.forEach(category => {
        expect(category.label).toBeDefined();
        expect(category.description).toBeDefined();
        expect(typeof category.label).toBe('string');
        expect(typeof category.description).toBe('string');
      });
    });
  });

  describe('ZshTheme interface', () => {
    const mockTheme: ZshTheme = {
      id: 'test-theme',
      name: 'Test Theme',
      description: 'A test theme',
      category: 'minimal',
      tags: ['git', 'path'],
      colors: {
        primary: '#ffffff',
        background: '#000000',
        text: '#ffffff',
      },
      colorScheme: 'dark',
      source: 'official',
      isFeatured: true,
      installCommands: {
        ohMyZsh: 'zsh themes:install test-theme',
        direct: 'git clone ...',
      },
      preview: {},
      lastUpdated: '2024-01-18',
    };

    it('should accept valid theme object', () => {
      expect(mockTheme.id).toBe('test-theme');
      expect(mockTheme.category).toBe('minimal');
      expect(mockTheme.colorScheme).toBe('dark');
    });

    it('should allow optional fields to be undefined', () => {
      const minimalTheme: ZshTheme = {
        id: 'minimal',
        name: 'Minimal',
        description: '',
        category: 'classic',
        tags: [],
        colors: {
          primary: '#fff',
          background: '#000',
          text: '#fff',
        },
        colorScheme: 'dark',
        source: 'official',
        isFeatured: false,
        installCommands: {
          ohMyZsh: '',
          direct: '',
        },
        preview: {},
        lastUpdated: '2024-01-18',
      };

      expect(minimalTheme.description).toBe('');
      expect(minimalTheme.tags).toHaveLength(0);
    });
  });
});
