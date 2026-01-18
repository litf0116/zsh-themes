import { render, screen } from '@testing-library/react';
import { ThemeCard } from '@/components/themes/ThemeCard';
import { ZshTheme } from '@/lib/types';

const mockTheme: ZshTheme = {
  id: 'test-theme',
  name: 'Test Theme',
  description: 'A beautiful zsh theme',
  category: 'minimal',
  tags: ['git', 'path', 'battery'],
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
  preview: {
    screenshot: '/screenshot.png',
  },
  lastUpdated: '2024-01-18',
};

describe('ThemeCard', () => {
  it('renders theme name', () => {
    render(<ThemeCard theme={mockTheme} />);
    expect(screen.getByText('Test Theme')).toBeInTheDocument();
  });

  it('renders theme description', () => {
    render(<ThemeCard theme={mockTheme} />);
    expect(screen.getByText('A beautiful zsh theme')).toBeInTheDocument();
  });

  it('shows featured badge when theme is featured', () => {
    render(<ThemeCard theme={mockTheme} />);
    expect(screen.getByText('精选')).toBeInTheDocument();
  });

  it('does not show featured badge when not featured', () => {
    const nonFeaturedTheme = { ...mockTheme, isFeatured: false };
    render(<ThemeCard theme={nonFeaturedTheme} />);
    expect(screen.queryByText('精选')).not.toBeInTheDocument();
  });

  it('renders tags', () => {
    render(<ThemeCard theme={mockTheme} />);
    expect(screen.getByText('git')).toBeInTheDocument();
    expect(screen.getByText('path')).toBeInTheDocument();
  });

  it('shows +N badge when more than 3 tags', () => {
    const manyTagsTheme = { ...mockTheme, tags: ['git', 'path', 'battery', 'status', 'svn'] };
    render(<ThemeCard theme={manyTagsTheme} />);
    expect(screen.getByText('+2')).toBeInTheDocument();
  });

  it('links to theme detail page', () => {
    const { container } = render(<ThemeCard theme={mockTheme} />);
    const link = container.querySelector('a');
    expect(link).toHaveAttribute('href', '/themes/test-theme');
  });

  it('shows placeholder when no screenshot', () => {
    const noScreenshotTheme = { ...mockTheme, preview: {} };
    render(<ThemeCard theme={noScreenshotTheme} />);
    expect(screen.getByTestId('terminal-icon')).toBeInTheDocument();
  });

  it('renders screenshot when available', () => {
    render(<ThemeCard theme={mockTheme} />);
    const img = screen.getByAltText('Test Theme');
    expect(img).toHaveAttribute('src', '/screenshot.png');
  });
});
