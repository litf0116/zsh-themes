import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const themesDir = path.join(process.cwd(), 'data', 'themes');
    
    if (!fs.existsSync(themesDir)) {
      return NextResponse.json({ error: 'Themes directory not found' }, { status: 404 });
    }
    
    const files = fs.readdirSync(themesDir).filter(f => f.endsWith('.json'));
    const themes = [];
    
    for (const file of files) {
      try {
        const content = fs.readFileSync(path.join(themesDir, file), 'utf-8');
        const theme = JSON.parse(content);
        themes.push(theme);
      } catch (err) {
        console.warn(`Failed to load theme ${file}:`, err);
      }
    }
    
    return NextResponse.json({ themes, total: themes.length });
  } catch (err) {
    console.error('Error loading themes:', err);
    return NextResponse.json({ error: 'Failed to load themes' }, { status: 500 });
  }
}
