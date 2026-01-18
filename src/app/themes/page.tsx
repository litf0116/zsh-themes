'use client';

import { Suspense, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { ThemeCard } from '@/components/themes/ThemeCard';
import { SearchInput } from '@/components/ui/SearchInput';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { THEME_CATEGORIES } from '@/lib/types';
import { getAllThemes } from '@/lib/themes';

function ThemesContent() {
  const searchParams = useSearchParams();
  const themes = getAllThemes();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.get('category') ? [searchParams.get('category')!] : []
  );
  const [selectedColorScheme, setSelectedColorScheme] = useState<string>(
    searchParams.get('color') || ''
  );
  const [sortBy, setSortBy] = useState<'name' | 'recent'>('name');

  const filteredThemes = useMemo(() => {
    let result = [...themes];

    if (search) {
      const lowerSearch = search.toLowerCase();
      result = result.filter(
        t =>
          t.name.toLowerCase().includes(lowerSearch) ||
          t.description.toLowerCase().includes(lowerSearch) ||
          t.tags.some(tag => tag.toLowerCase().includes(lowerSearch))
      );
    }

    if (selectedCategories.length > 0) {
      result = result.filter(t => selectedCategories.includes(t.category));
    }

    if (selectedColorScheme) {
      result = result.filter(t => t.colorScheme === selectedColorScheme);
    }

    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      result.sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated));
    }

    return result;
  }, [themes, search, selectedCategories, selectedColorScheme, sortBy]);

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedCategories([]);
    setSelectedColorScheme('');
  };

  const hasFilters = search || selectedCategories.length > 0 || selectedColorScheme;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">筛选条件</h2>
              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  清除
                </button>
              )}
            </div>

            {/* Search */}
            <div className="mb-6">
              <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="搜索主题..."
              />
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-3">风格分类</h3>
              <div className="space-y-2">
                {THEME_CATEGORIES.map(category => (
                  <label
                    key={category.key}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category.key)}
                      onChange={() => toggleCategory(category.key)}
                      className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700">{category.label}</span>
                    <Badge size="sm" variant="default">
                      {themes.filter(t => t.category === category.key).length}
                    </Badge>
                  </label>
                ))}
              </div>
            </div>

            {/* Color Scheme */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">颜色主题</h3>
              <div className="space-y-2">
                {[
                  { value: 'dark', label: '暗色' },
                  { value: 'light', label: '亮色' },
                  { value: 'colorful', label: '彩色' },
                ].map(option => (
                  <label
                    key={option.value}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="colorScheme"
                      checked={selectedColorScheme === option.value}
                      onChange={() =>
                        setSelectedColorScheme(
                          selectedColorScheme === option.value ? '' : option.value
                        )
                      }
                      className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">主题列表</h1>
              <p className="text-gray-600 mt-1">
                共 {filteredThemes.length} 个主题
                {hasFilters && (
                  <span className="text-primary-600">（已筛选）</span>
                )}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">排序：</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as 'name' | 'recent')}
                className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="name">按名称</option>
                <option value="recent">按更新时间</option>
              </select>
            </div>
          </div>

          {/* Active Filters */}
          {hasFilters && (
            <div className="flex flex-wrap gap-2 mb-6">
              {search && (
                <Badge variant="info" className="gap-1">
                  搜索: {search}
                  <button
                    onClick={() => setSearch('')}
                    className="ml-1 hover:text-blue-800"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {selectedCategories.map(cat => {
                const categoryInfo = THEME_CATEGORIES.find(c => c.key === cat);
                return (
                  <Badge key={cat} variant="success" className="gap-1">
                    {categoryInfo?.label || cat}
                    <button
                      onClick={() => toggleCategory(cat)}
                      className="ml-1 hover:text-green-800"
                    >
                      ×
                    </button>
                  </Badge>
                );
              })}
              {selectedColorScheme && (
                <Badge variant="warning" className="gap-1">
                  {selectedColorScheme === 'dark' ? '暗色' : selectedColorScheme === 'light' ? '亮色' : '彩色'}
                  <button
                    onClick={() => setSelectedColorScheme('')}
                    className="ml-1 hover:text-yellow-800"
                  >
                    ×
                  </button>
                </Badge>
              )}
            </div>
          )}

          {/* Themes Grid */}
          {filteredThemes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredThemes.map(theme => (
                <ThemeCard key={theme.id} theme={theme} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-gray-50 rounded-xl">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="mt-2 text-lg font-medium text-gray-900">
                未找到主题
              </h3>
              <p className="mt-1 text-gray-500">
                尝试调整筛选条件或清除筛选
              </p>
              <div className="mt-6">
                <Button onClick={clearFilters}>清除筛选</Button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function ThemesPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    }>
      <ThemesContent />
    </Suspense>
  );
}
