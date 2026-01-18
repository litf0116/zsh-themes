'use client';

import Link from 'next/link';
import { ZshTheme } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { THEME_CATEGORIES } from '@/lib/types';

interface ThemeCardProps {
  theme: ZshTheme;
}

export function ThemeCard({ theme }: ThemeCardProps) {
  const categoryInfo = THEME_CATEGORIES.find(c => c.key === theme.category);

  return (
    <Link href={`/themes/${theme.id}`}>
      <Card hover className="h-full">
        <div className="aspect-video bg-gray-900 relative overflow-hidden">
          {theme.preview.screenshot ? (
            <img
              src={theme.preview.screenshot}
              alt={theme.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500">
              <svg
                data-testid="terminal-icon"
                className="h-12 w-12"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
          {theme.isFeatured && (
            <div className="absolute top-2 right-2">
              <Badge variant="warning">精选</Badge>
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg text-gray-900 mb-1">
            {theme.name}
          </h3>
          {categoryInfo && (
            <p className="text-sm text-gray-500 mb-2">{categoryInfo.label}</p>
          )}
          <p className="text-sm text-gray-600 line-clamp-2">
            {theme.description || '暂无描述'}
          </p>
          <div className="mt-3 flex flex-wrap gap-1">
            {theme.tags.slice(0, 3).map(tag => (
              <Badge key={tag} size="sm" variant="default">
                {tag}
              </Badge>
            ))}
            {theme.tags.length > 3 && (
              <Badge size="sm" variant="default">
                +{theme.tags.length - 3}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
