import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ToolCard, Tool } from './components/ToolCard';
import { ChevronDown, X } from 'lucide-react';

// 模拟AI工具数据
const mockTools: Tool[] = [
  {
    id: '1',
    name: 'ChatGPT',
    description: '由OpenAI开发的强大对话AI助手，能够进行自然语言对话、回答问题、协助写作等多种任务。',
    tags: ['对话', '写作', 'OpenAI'],
    category: 'chat',
    url: 'https://chat.openai.com',
  },
  {
    id: '2',
    name: 'Midjourney',
    description: '领先的AI图像生成工具，通过文本描述创建高质量、富有艺术感的图像作品。',
    tags: ['图像生成', '艺术', 'Discord'],
    category: 'image',
    url: 'https://midjourney.com',
  },
  {
    id: '3',
    name: 'GitHub Copilot',
    description: 'AI编程助手，在编码时提供智能代码建议和自动补全，大幅提升开发效率。',
    tags: ['编程', 'IDE插件', '代码补全'],
    category: 'code',
    url: 'https://github.com/features/copilot',
  },
  {
    id: '4',
    name: 'Notion AI',
    description: '集成在Notion中的AI写作助手，帮助用户快速生成、编辑和总结内容。',
    tags: ['写作', '笔记', '生产力'],
    category: 'writing',
    url: 'https://notion.so/product/ai',
  },
  {
    id: '5',
    name: 'Runway ML',
    description: '强大的AI视频编辑和生成工具，提供视频风格转换、对象移除等多种功能。',
    tags: ['视频编辑', '生成', '创意'],
    category: 'video',
    url: 'https://runwayml.com',
  },
  {
    id: '6',
    name: 'Jasper',
    description: 'AI营销内容创作平台，专注于生成高质量的博客文章、社交媒体内容和广告文案。',
    tags: ['营销', '内容创作', 'SEO'],
    category: 'writing',
    url: 'https://jasper.ai',
  },
  {
    id: '7',
    name: 'DALL·E 3',
    description: 'OpenAI推出的最新AI图像生成模型，能够根据详细的文字描述创建精准的图像。',
    tags: ['图像生成', 'OpenAI', '创意'],
    category: 'image',
    url: 'https://openai.com/dall-e-3',
  },
  {
    id: '8',
    name: 'Perplexity AI',
    description: 'AI驱动的搜索引擎，提供准确的答案并附带来源引用，适合研究和学习。',
    tags: ['搜索', '研究', '引用'],
    category: 'research',
    url: 'https://perplexity.ai',
  },
  {
    id: '9',
    name: 'Claude',
    description: 'Anthropic开发的AI助手，擅长长文本理解和生成，注重安全和准确性。',
    tags: ['对话', '分析', '安全'],
    category: 'chat',
    url: 'https://claude.ai',
  },
  {
    id: '10',
    name: 'Grammarly',
    description: 'AI写作辅助工具，提供语法检查、风格建议和语气调整，提升写作质量。',
    tags: ['写作', '语法', '编辑'],
    category: 'writing',
    url: 'https://grammarly.com',
  },
  {
    id: '11',
    name: 'Cursor',
    description: 'AI驱动的代码编辑器，提供智能代码生成和理解能力，重新定义编程体验。',
    tags: ['编程', 'IDE', 'AI助手'],
    category: 'code',
    url: 'https://cursor.sh',
  },
  {
    id: '12',
    name: 'Tome',
    description: 'AI演示文稿生成工具，快速创建美观的演示文稿和故事叙述。',
    tags: ['演示', '设计', '生产力'],
    category: 'productivity',
    url: 'https://tome.app',
  },
];

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'name' | 'category'>('name');
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // 初始化主题
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    
    setIsDark(shouldBeDark);
    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  // 切换主题
  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', !isDark ? 'dark' : 'light');
  };

  // 筛选工具
  const filteredTools = mockTools.filter(tool => {
    const categoryMatch = selectedCategory === 'all' || tool.category === selectedCategory;
    const tagMatch = !selectedTag || tool.tags.includes(selectedTag);
    return categoryMatch && tagMatch;
  });

  // 排序工具
  const sortedTools = [...filteredTools].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name, 'zh-CN');
    } else {
      return a.category.localeCompare(b.category);
    }
  });

  // 处理标签点击
  const handleTagClick = (tag: string) => {
    setSelectedTag(tag);
    setSelectedCategory('all'); // 点击标签时重置分类筛选
  };

  // 清除标签筛选
  const clearTagFilter = () => {
    setSelectedTag(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-blue-950/20 dark:to-purple-950/20">
      <Header
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />
      
      <div className="flex relative">
        <Sidebar
          isOpen={isSidebarOpen}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onClose={() => setIsSidebarOpen(false)}
        />
        
        <main className={`flex-1 p-6 lg:p-8 transition-all duration-300 ${!isSidebarOpen ? 'lg:max-w-7xl lg:mx-auto' : ''}`}>
          <div className={`${isSidebarOpen ? 'max-w-7xl mx-auto' : 'max-w-7xl'}`}>
            <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-2">
                  {selectedCategory === 'all' ? '全部工具' : `${sortedTools.length} 个工具`}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  发现最优秀的AI工具，提升您的工作效率
                </p>
                {selectedTag && (
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      筛选标签：
                    </span>
                    <button
                      onClick={clearTagFilter}
                      className="inline-flex items-center gap-1 px-3 py-1 text-sm bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 backdrop-blur-sm text-blue-700 dark:text-blue-400 rounded-full hover:from-blue-500/20 hover:to-purple-500/20 dark:hover:from-blue-500/30 dark:hover:to-purple-500/30 transition-all duration-200 border border-blue-500/20"
                    >
                      {selectedTag}
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
              
              {/* 排序下拉列表 */}
              <div className="relative">
                <button
                  onClick={() => setShowSortDropdown(!showSortDropdown)}
                  className="flex items-center gap-2 px-4 py-2 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-800/30 rounded-xl hover:bg-white/90 dark:hover:bg-gray-900/90 transition-all duration-200 shadow-sm"
                >
                  <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                    排序：{sortBy === 'name' ? '按名称' : '按分类'}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>
                
                {showSortDropdown && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowSortDropdown(false)}
                    />
                    <div className="absolute right-0 mt-2 w-40 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-800/30 rounded-xl shadow-2xl z-20 overflow-hidden">
                      <button
                        onClick={() => {
                          setSortBy('name');
                          setShowSortDropdown(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm transition-all duration-200 ${
                          sortBy === 'name'
                            ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 text-blue-700 dark:text-blue-400 font-medium'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10'
                        }`}
                      >
                        按名称
                      </button>
                      <button
                        onClick={() => {
                          setSortBy('category');
                          setShowSortDropdown(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm transition-all duration-200 ${
                          sortBy === 'category'
                            ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 text-blue-700 dark:text-blue-400 font-medium'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10'
                        }`}
                      >
                        按分类
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} onTagClick={handleTagClick} />
              ))}
            </div>
            
            {sortedTools.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">
                  {selectedTag ? '该标签暂无工具' : '该分类暂无工具'}
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;