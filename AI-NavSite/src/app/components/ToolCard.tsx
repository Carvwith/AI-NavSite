import { ExternalLink } from 'lucide-react';
import { useState } from 'react';

export interface Tool {
  id: string;
  name: string;
  description: string;
  tags: string[];
  category: string;
  url: string;
}

interface ToolCardProps {
  tool: Tool;
  onTagClick: (tag: string) => void;
}

export function ToolCard({ tool, onTagClick }: ToolCardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      className="group relative bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-gray-800/30 p-6 hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/30 dark:hover:border-purple-500/30 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 鼠标跟随光晕效果 */}
      {isHovered && (
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15), rgba(147, 51, 234, 0.15), transparent 40%)`,
          }}
        />
      )}
      
      {/* 背景光效层 */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div
          className="absolute w-96 h-96 -top-48 -right-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
          style={{
            animation: 'float 6s ease-in-out infinite',
          }}
        />
        <div
          className="absolute w-96 h-96 -bottom-48 -left-48 bg-gradient-to-tr from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
          style={{
            animation: 'float 8s ease-in-out infinite reverse',
          }}
        />
      </div>

      {/* 内容层 */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:from-blue-400 dark:group-hover:to-purple-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
            {tool.name}
          </h3>
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-200"
            aria-label={`访问 ${tool.name}`}
          >
            <ExternalLink className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
          </a>
        </div>
        
        <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
          {tool.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {tool.tags.map((tag) => (
            <button
              key={tag}
              onClick={() => onTagClick(tag)}
              className="px-3 py-1 text-sm bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-purple-500/20 hover:text-blue-700 dark:hover:text-blue-400 transition-all duration-200 cursor-pointer backdrop-blur-sm border border-transparent hover:border-blue-500/30"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}