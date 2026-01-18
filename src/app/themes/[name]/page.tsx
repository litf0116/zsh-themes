'use client';

import { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { TerminalPreview } from '@/components/themes/TerminalPreview';
import { THEME_CATEGORIES } from '@/lib/types';
import { getThemeById, getThemeInstallCommand, getThemeDirectInstallCommand } from '@/lib/themes';
import { ZshTheme } from '@/lib/types';

interface ThemeDetailPageProps {
  params: { name: string };
}

export default function ThemeDetailPage({ params }: ThemeDetailPageProps) {
  const theme = getThemeById(params.name);
  const [copied, setCopied] = useState<'ohMyZsh' | 'direct' | null>(null);

  if (!theme) {
    notFound();
  }

  const categoryInfo = THEME_CATEGORIES.find(c => c.key === theme.category);
  const ohMyZshCommand = getThemeInstallCommand(theme.id);
  const directCommand = getThemeDirectInstallCommand(theme.id);

  const copyToClipboard = async (text: string, type: 'ohMyZsh' | 'direct') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const relatedThemes = getThemeById('')
    ? []
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <ol className="flex items-center space-x-2 text-sm">
          <li>
            <Link href="/" className="text-gray-500 hover:text-gray-700">
              首页
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li>
            <Link href="/themes" className="text-gray-500 hover:text-gray-700">
              主题列表
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-gray-900 font-medium">{theme.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Preview Section */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">在线预览</h2>
            </div>
            <div className="p-6">
              <TerminalPreview themeName={theme.id} />
            </div>
          </div>

          {/* Static Screenshot Fallback */}
          {theme.preview.screenshot && (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-semibold text-gray-900">静态截图</h2>
              </div>
              <div className="p-6">
                <img
                  src={theme.preview.screenshot}
                  alt={theme.name}
                  className="w-full rounded-lg"
                />
              </div>
            </div>
          )}

          {/* Description */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">主题介绍</h2>
            <p className="text-gray-600">
              {theme.description || '暂无描述信息。'}
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Theme Info */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{theme.name}</h1>
            {categoryInfo && (
              <Badge variant="info" className="mb-4">
                {categoryInfo.label}
              </Badge>
            )}
            <p className="text-gray-600 text-sm mb-4">
              {theme.description || '暂无描述'}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {theme.tags.map(tag => (
                <Badge key={tag} size="sm" variant="default">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="text-sm text-gray-500">
              <p>数据来源: {theme.source === 'official' ? '官方内置' : '社区贡献'}</p>
              <p>最后更新: {theme.lastUpdated}</p>
            </div>
          </div>

          {/* Install Commands */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">安装命令</h2>

            {/* Oh My Zsh */}
            <div className="mb-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Oh My Zsh 用户
              </h3>
              <div className="bg-gray-900 rounded-lg p-3 flex items-center justify-between">
                <code className="text-sm text-gray-300 overflow-x-auto">
                  {ohMyZshCommand}
                </code>
                <button
                  onClick={() => copyToClipboard(ohMyZshCommand, 'ohMyZsh')}
                  className="ml-2 p-2 text-gray-400 hover:text-white transition-colors"
                  title="复制命令"
                >
                  {copied === 'ohMyZsh' ? (
                    <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Direct Install */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                直接安装
              </h3>
              <div className="bg-gray-900 rounded-lg p-3 flex items-center justify-between">
                <code className="text-sm text-gray-300 overflow-x-auto">
                  {directCommand}
                </code>
                <button
                  onClick={() => copyToClipboard(directCommand, 'direct')}
                  className="ml-2 p-2 text-gray-400 hover:text-white transition-colors"
                  title="复制命令"
                >
                  {copied === 'direct' ? (
                    <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Dependencies */}
          {theme.dependencies && theme.dependencies.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="font-semibold text-gray-900 mb-4">依赖要求</h2>
              <ul className="space-y-2">
                {theme.dependencies.map(dep => (
                  <li key={dep} className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {dep}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between">
            <Link href="/themes">
              <Button variant="outline">← 返回列表</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
