import { useState } from 'react';
import { ThemeProvider, useTheme } from '../ThemeProvider';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Monitor } from 'lucide-react';

function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex gap-2">
      <Button
        variant={theme === 'light' ? 'default' : 'outline'}
        size="sm"
        onClick={() => setTheme('light')}
        data-testid="theme-light"
      >
        <Sun className="w-4 h-4" />
      </Button>
      <Button
        variant={theme === 'dark' ? 'default' : 'outline'}
        size="sm"
        onClick={() => setTheme('dark')}
        data-testid="theme-dark"
      >
        <Moon className="w-4 h-4" />
      </Button>
      <Button
        variant={theme === 'system' ? 'default' : 'outline'}
        size="sm"
        onClick={() => setTheme('system')}
        data-testid="theme-system"
      >
        <Monitor className="w-4 h-4" />
      </Button>
    </div>
  );
}

export default function ThemeProviderExample() {
  return (
    <ThemeProvider>
      <div className="p-8 bg-background min-h-screen transition-colors">
        <h2 className="text-2xl font-bold text-foreground mb-6">Переключатель темы</h2>
        
        <div className="mb-6">
          <p className="text-muted-foreground mb-4">
            Выберите тему оформления:
          </p>
          <ThemeToggle />
        </div>
        
        <div className="bg-card border border-card-border rounded-lg p-4">
          <h3 className="text-lg font-semibold text-card-foreground mb-2">
            Пример карточки
          </h3>
          <p className="text-muted-foreground">
            Это пример того, как выглядят элементы в различных темах.
          </p>
        </div>
      </div>
    </ThemeProvider>
  );
}