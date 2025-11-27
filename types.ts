export interface Tool {
  id: number;
  title: string;
  category: string;
  emoji: string;
  trigger: string;
  purpose: string;
  prompt: string;
}

export enum Category {
  All = "All",
  Architect = "The Architect",
  Builder = "The Builder",
  Guardian = "The Guardian"
}

export const CATEGORY_COLORS = {
  [Category.Architect]: "bg-architect-50 text-architect-700 border-architect-100 hover:border-architect-200",
  [Category.Builder]: "bg-builder-50 text-builder-700 border-builder-100 hover:border-builder-200",
  [Category.Guardian]: "bg-guardian-50 text-guardian-700 border-guardian-100 hover:border-guardian-200",
  [Category.All]: "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
};

export const CATEGORY_BADGES = {
  [Category.Architect]: "bg-architect-100 text-architect-700",
  [Category.Builder]: "bg-builder-100 text-builder-700",
  [Category.Guardian]: "bg-guardian-100 text-guardian-700",
  [Category.All]: "bg-slate-100 text-slate-700"
};