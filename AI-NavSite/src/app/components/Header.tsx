import { Menu, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  onToggleSidebar: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({ onToggleSidebar, isDark, onToggleTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 dark:border-gray-800/30 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl">
      <div className="flex h-16 items-center px-4 gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-200"
          aria-label="切换侧边栏"
        >
          <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        </button>
        
        <h1 className="flex-1 text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
          AI工具导航
        </h1>
        
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-200"
          aria-label="切换主题"
        >
          {isDark ? (
            <Sun className="w-6 h-6 text-gray-300" />
          ) : (
            <Moon className="w-6 h-6 text-gray-700" />
          )}
        </button>
      </div>
    </header>
  );
}