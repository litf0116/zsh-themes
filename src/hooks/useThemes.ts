'use client';

import { useState, useEffect } from 'react';
import { ZshTheme } from '@/lib/types';

export function useThemes() {
  const [themes, setThemes] = useState<ZshTheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchThemes() {
      try {
        const res = await fetch('/api/themes');
        if (!res.ok) throw new Error('Failed to fetch themes');
        const data = await res.json();
        setThemes(data.themes || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    fetchThemes();
  }, []);

  return { themes, loading, error };
}

export function useFeaturedThemes() {
  const { themes, loading, error } = useThemes();
  
  return {
    themes: themes.filter(t => t.isFeatured),
    loading,
    error,
  };
}

export function useThemesByCategory(category: string) {
  const { themes, loading, error } = useThemes();
  
  return {
    themes: themes.filter(t => t.category === category),
    loading,
    error,
  };
}
