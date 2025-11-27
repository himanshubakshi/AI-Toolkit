import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, Filter, LayoutGrid } from 'lucide-react';
import { INITIAL_TOOLS } from './constants';
import { Tool, Category } from './types';
import ToolCard from './components/ToolCard';
import ToolDetailModal from './components/ToolDetailModal';
import AddToolModal from './components/AddToolModal';

function App() {
  // --- State ---
  const [tools, setTools] = useState<Tool[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  
  // Selection state
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  
  // Modal state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingTool, setEditingTool] = useState<Tool | undefined>(undefined);
  
  const [isLoaded, setIsLoaded] = useState(false);

  // --- Effects ---

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedTools = localStorage.getItem('ai_toolkit_data');
    if (savedTools) {
      try {
        setTools(JSON.parse(savedTools));
      } catch (e) {
        console.error("Failed to parse local storage", e);
        setTools(INITIAL_TOOLS);
      }
    } else {
      setTools(INITIAL_TOOLS);
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage whenever tools change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('ai_toolkit_data', JSON.stringify(tools));
    }
  }, [tools, isLoaded]);

  // Handle ESC key to close modals
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTool(null);
        setIsFormModalOpen(false);
        setEditingTool(undefined);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // --- Handlers ---
  const handleAddTool = (newTool: Tool) => {
    setTools(prev => [newTool, ...prev]);
    setIsFormModalOpen(false);
  };

  const handleUpdateTool = (updatedTool: Tool) => {
    setTools(prev => prev.map(t => t.id === updatedTool.id ? updatedTool : t));
    setSelectedTool(updatedTool); // Update the detail view if open
    setIsFormModalOpen(false);
    setEditingTool(undefined);
  };

  const handleDeleteTool = (id: number) => {
    if (window.confirm('Are you sure you want to delete this tool?')) {
      setTools(prev => prev.filter(t => t.id !== id));
      setSelectedTool(null);
    }
  };

  const openAddModal = () => {
    setEditingTool(undefined);
    setIsFormModalOpen(true);
  };

  const openEditModal = (tool: Tool) => {
    setEditingTool(tool);
    setIsFormModalOpen(true);
  };

  const filteredTools = useMemo(() => {
    return tools.filter(tool => {
      const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        tool.title.toLowerCase().includes(searchLower) || 
        tool.purpose.toLowerCase().includes(searchLower) ||
        tool.trigger.toLowerCase().includes(searchLower);
      
      return matchesCategory && matchesSearch;
    });
  }, [tools, activeCategory, searchTerm]);

  // --- Render ---

  if (!isLoaded) return null; // or a loading spinner

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Navbar / Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between py-4 gap-4">
            
            {/* Logo area */}
            <div className="flex items-center gap-3">
              <div className="bg-slate-900 text-white p-2 rounded-lg">
                <LayoutGrid className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900">Personal AI Toolkit</h1>
                <p className="text-xs text-slate-500 font-medium">System Prompt Library</p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-1 md:justify-end gap-3 w-full md:w-auto">
              {/* Search */}
              <div className="relative flex-grow md:flex-grow-0 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search tools..." 
                  className="w-full pl-9 pr-4 py-2 bg-slate-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Add New Button */}
              <button 
                onClick={openAddModal}
                className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Tool</span>
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 pb-4 overflow-x-auto no-scrollbar">
            <Filter className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
            {(['All', Category.Architect, Category.Builder, Category.Guardian] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat 
                    ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200' 
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cat === 'All' ? 'All Tools' : cat.replace("The ", "")}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Empty State */}
        {filteredTools.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-900">No tools found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your search or category filter.</p>
            <button 
              onClick={() => {setSearchTerm(''); setActiveCategory('All');}}
              className="mt-4 text-indigo-600 hover:text-indigo-700 font-medium text-sm"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard 
              key={tool.id} 
              tool={tool} 
              onClick={(t) => setSelectedTool(t)} 
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} Personal AI Toolkit. Designed for High-Utility Workflows.</p>
        </div>
      </footer>

      {/* Modals */}
      <ToolDetailModal 
        isOpen={!!selectedTool} 
        tool={selectedTool} 
        onClose={() => setSelectedTool(null)}
        onDelete={handleDeleteTool}
        onEdit={openEditModal}
      />

      <AddToolModal 
        isOpen={isFormModalOpen} 
        onClose={() => {setIsFormModalOpen(false); setEditingTool(undefined);}} 
        onSave={editingTool ? handleUpdateTool : handleAddTool}
        initialData={editingTool}
      />

    </div>
  );
}

export default App;