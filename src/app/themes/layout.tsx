import { getAllThemes } from '@/lib/themes';

export default function ThemesPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const themes = getAllThemes();
  return children;
}

export const metadata = {
  title: '主题列表 - zsh-themes',
  description: '浏览全部 zsh 主题，按风格、颜色筛选，找到最适合你的主题。',
};
