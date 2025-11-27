import React, { useState, useEffect } from 'react';
import { X, Copy, Check, Zap, Target, BookOpen, Trash2, Edit2 } from 'lucide-react';
import { Tool, Category, CATEGORY_BADGES } from '../types';

interface ToolDetailModalProps {
  tool: Tool | null;
  onClose: () => void;
  onDelete: (id: number) => void;
  onEdit: (tool: Tool) => void;
  isOpen: boolean;
}

const ToolDetailModal: React.FC<ToolDetailModalProps> = ({ tool, onClose, onDelete, onEdit, isOpen }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    // Reset copy state when tool changes
    setCopied(false);
  }, [tool]);

  if (!isOpen || !tool) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(tool.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  let badgeClass = CATEGORY_BADGES[Category.All];
  if (tool.category === Category.Architect) badgeClass = CATEGORY_BADGES[Category.Architect];
  if (tool.category === Category.Builder) badgeClass = CATEGORY_BADGES[Category.Builder];
  if (tool.category === Category.Guardian) badgeClass = CATEGORY_BADGES[Category.Guardian];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-slate-100 bg-white sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <span className="text-4xl">{tool.emoji}</span>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{tool.title}</h2>
              <span className={`inline-block mt-1 px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wide ${badgeClass}`}>
                {tool.category}
              </span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-8 custom-scrollbar">
          
          {/* Metadata Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <div className="flex items-center gap-2 mb-2 text-slate-900 font-semibold">
                <Zap className="w-4 h-4 text-amber-500" />
                <h3>Trigger</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">{tool.trigger}</p>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <div className="flex items-center gap-2 mb-2 text-slate-900 font-semibold">
                <Target className="w-4 h-4 text-indigo-500" />
                <h3>Purpose</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">{tool.purpose}</p>
            </div>
          </div>

          {/* Prompt Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-slate-900 font-semibold">
                <BookOpen className="w-4 h-4 text-emerald-500" />
                <h3>System Prompt</h3>
              </div>
              
              <button
                onClick={handleCopy}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
                  copied 
                    ? 'bg-emerald-100 text-emerald-700' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy Prompt'}
              </button>
            </div>
            
            <div className="relative group">
              <pre className="bg-slate-900 text-slate-50 p-6 rounded-xl text-sm font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed shadow-inner border border-slate-800">
                {tool.prompt}
              </pre>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
          <div className="flex gap-2">
            <button 
              onClick={() => onDelete(tool.id)}
              className="flex items-center gap-2 px-3 py-2 text-rose-600 hover:bg-rose-50 rounded-lg text-sm font-medium transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
            <button 
              onClick={() => onEdit(tool)}
              className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-medium transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Edit
            </button>
          </div>
          <span className="text-xs text-slate-400">
            Press 'Esc' to close
          </span>
        </div>
      </div>
    </div>
  );
};

export default ToolDetailModal;