interface SidebarProps {
  isOpen: boolean;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onClose: () => void;
}

const categories = [
  { id: 'all', name: '全部工具', icon: '📦' },
  { id: 'writing', name: '写作助手', icon: '✍️' },
  { id: 'image', name: '图像生成', icon: '🎨' },
  { id: 'video', name: '视频制作', icon: '🎬' },
  { id: 'code', name: '代码开发', icon: '💻' },
  { id: 'chat', name: '对话助手', icon: '💬' },
  { id: 'productivity', name: '效率工具', icon: '⚡' },
  { id: 'research', name: '研究分析', icon: '🔬' },
];

export function Sidebar({ isOpen, selectedCategory, onSelectCategory, onClose }: SidebarProps) {
  return (
    <>
      {/* 移动端遮罩 */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* 侧边栏 */}
      <aside
        className={`
          fixed top-16 left-0 bottom-0 z-40 w-64 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl
          border-r border-white/20 dark:border-gray-800/30 transition-transform duration-300
          lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <nav className="p-4 space-y-2 overflow-y-auto h-full">
          <h2 className="px-3 mb-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            分类
          </h2>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200
                ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 text-blue-700 dark:text-blue-400 shadow-sm'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10'
                }
              `}
            >
              <span className="text-xl">{category.icon}</span>
              <span className="font-medium">{category.name}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}