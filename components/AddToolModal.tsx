import React, { useState, useEffect } from 'react';
import { X, Plus, Save, Edit2 } from 'lucide-react';
import { Category, Tool } from '../types';

interface AddToolModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (tool: Tool) => void;
  initialData?: Tool;
}

const AddToolModal: React.FC<AddToolModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState<Partial<Tool>>({
    title: '',
    category: Category.Architect,
    emoji: '✨',
    trigger: '',
    purpose: '',
    prompt: ''
  });

  // Populate form when editing
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        title: '',
        category: Category.Architect,
        emoji: '✨',
        trigger: '',
        purpose: '',
        prompt: ''
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.prompt) return;

    // Use existing ID if editing, else generate new
    const toolToSave = {
      ...formData,
      id: initialData ? initialData.id : Date.now(),
    } as Tool;

    onSave(toolToSave);
  };

  const handleChange = (field: keyof Tool, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            {initialData ? <Edit2 className="w-5 h-5 text-indigo-600" /> : <Plus className="w-5 h-5 text-indigo-600" />}
            {initialData ? 'Edit Tool' : 'Add New Tool'}
          </h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          
          <div className="grid grid-cols-4 gap-4">
            <div className="col-span-3">
              <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
              <input 
                required
                type="text" 
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                placeholder="e.g. The Code Cleaner"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Emoji</label>
              <input 
                type="text" 
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-center focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="✨"
                value={formData.emoji}
                onChange={(e) => handleChange('emoji', e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
            <div className="grid grid-cols-3 gap-3">
              {[Category.Architect, Category.Builder, Category.Guardian].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleChange('category', cat)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                    formData.category === cat 
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700 ring-1 ring-indigo-500' 
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cat.replace("The ", "")}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Trigger</label>
              <textarea 
                rows={2}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                placeholder="When should I use this?"
                value={formData.trigger}
                onChange={(e) => handleChange('trigger', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Purpose</label>
              <textarea 
                rows={2}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                placeholder="What does this achieve?"
                value={formData.purpose}
                onChange={(e) => handleChange('purpose', e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">System Prompt</label>
            <textarea 
              required
              rows={8}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono text-sm bg-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="Paste the prompt here..."
              value={formData.prompt}
              onChange={(e) => handleChange('prompt', e.target.value)}
            />
          </div>

        </form>

        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
          <button 
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            className="flex items-center gap-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm transition-colors"
          >
            <Save className="w-4 h-4" />
            {initialData ? 'Update Tool' : 'Save Tool'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddToolModal;