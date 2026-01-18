'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ThemeCard } from '@/components/themes/ThemeCard';
import { THEME_CATEGORIES, ZshTheme } from '@/lib/types';

function ThemeGrid({ themes }: { themes: ZshTheme[] }) {
  if (themes.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        该分类暂无主题
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {themes.slice(0, 6).map(theme => (
        <ThemeCard key={theme.id} theme={theme} />
      ))}
    </div>
  );
}

function CategoryGrid({ themes }: { themes: ZshTheme[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {THEME_CATEGORIES.map(category => {
        const themesInCategory = themes.filter(t => t.category === category.key);
        return (
          <Link
            key={category.key}
            href={`/themes?category=${category.key}`}
            className="group block p-6 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors"
          >
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 mb-2">
              {category.label}
            </h3>
            <p className="text-gray-600 text-sm mb-3">{category.description}</p>
            <div className="text-sm text-primary-600 font-medium">
              {themesInCategory.length} 个主题 →
            </div>
          </Link>
        );
      })}
    </div>
  );
}

function LoadingState() {
  return (
    <div className="animate-fade-in">
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="h-16 w-96 bg-white/20 rounded mx-auto mb-6 animate-pulse"></div>
            <div className="h-8 w-2xl bg-white/10 rounded mx-auto animate-pulse"></div>
          </div>
        </div>
      </section>
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div className="h-16 bg-gray-100 rounded"></div>
            <div className="h-16 bg-gray-100 rounded"></div>
            <div className="h-16 bg-gray-100 rounded"></div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-10 w-40 bg-gray-200 rounded mb-8"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-64 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function HomeContent() {
  const [themes, setThemes] = useState<ZshTheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [featuredThemes, setFeaturedThemes] = useState<ZshTheme[]>([]);

  useEffect(() => {
    async function fetchThemes() {
      try {
        const res = await fetch('/api/themes');
        const data = await res.json();
        const allThemes = data.themes || [];
        setThemes(allThemes);
        setFeaturedThemes(allThemes.filter((t: ZshTheme) => t.isFeatured).slice(0, 6));
      } catch (err) {
        console.error('Failed to fetch themes:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchThemes();
  }, []);

  if (loading) {
    return <LoadingState />;
  }

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-slide-up">
              发现完美的 zsh 主题
            </h1>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto animate-slide-up">
              收录全部 Oh My Zsh 内置主题，提供在线预览和一键安装功能。
              让你的终端焕然一新，提升开发体验。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Link href="/themes">
                <Button size="lg" variant="secondary">
                  浏览主题
                </Button>
              </Link>
              <Link href="#categories">
                <Button size="lg" variant="ghost" className="bg-white/10 text-white hover:bg-white/20">
                  查看分类
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary-600">{themes.length}</div>
              <div className="text-gray-600 mt-1">收录主题</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600">5</div>
              <div className="text-gray-600 mt-1">风格分类</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600">每日</div>
              <div className="text-gray-600 mt-1">自动同步</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Themes Section */}
      {featuredThemes.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">精选主题</h2>
              <Link href="/themes">
                <Button variant="outline">查看全部 →</Button>
              </Link>
            </div>
            <ThemeGrid themes={featuredThemes} />
          </div>
        </section>
      )}

      {/* Categories Section */}
      <section id="categories" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">主题分类</h2>
          <CategoryGrid themes={themes} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">准备好美化你的终端了吗？</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            立即浏览我们的主题集合，找到最适合你的 zsh 主题。
            一键复制安装命令，立刻拥有炫酷的终端体验。
          </p>
          <Link href="/themes">
            <Button size="lg" variant="secondary">
              开始探索
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
