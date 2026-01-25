import React from 'react';
import { AlertTriangle, Check, X, ShieldAlert } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ActionItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface ApprovalCardProps {
  title?: string;
  description: string;
  actions: ActionItem[];
  onApprove: () => void;
  onReject: () => void;
  className?: string;
}

export function ApprovalCard({ title = "Approval Required", description, actions, onApprove, onReject, className }: ApprovalCardProps) {
  return (
    <div className={cn("border border-orange-200 dark:border-orange-900/50 bg-white dark:bg-zinc-950 rounded-xl overflow-hidden shadow-sm font-sans", className)}>
      <div className="bg-orange-50 dark:bg-orange-900/10 px-4 py-3 border-b border-orange-100 dark:border-orange-900/20 flex items-center gap-2">
        <ShieldAlert className="text-orange-600 dark:text-orange-400" size={18} />
        <h3 className="text-sm font-semibold text-orange-900 dark:text-orange-200">{title}</h3>
      </div>
      
      <div className="p-4 space-y-4">
        <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed">
            {description}
        </p>
        
        <div className="bg-zinc-50 dark:bg-zinc-900 rounded-lg p-3 border border-zinc-100 dark:border-zinc-800">
            <h4 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">Planned Actions</h4>
            <ul className="space-y-2">
                {actions.map(action => (
                    <li key={action.id} className="flex items-start gap-2 text-sm text-zinc-800 dark:text-zinc-200">
                        <div className="mt-0.5 text-zinc-400">
                            {action.icon || <div className="h-1.5 w-1.5 rounded-full bg-zinc-400 mt-1.5" />}
                        </div>
                        <span>{action.label}</span>
                    </li>
                ))}
            </ul>
        </div>
        
        <div className="flex gap-3 pt-2">
            <button 
                onClick={onReject}
                className="flex-1 px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
            >
                <X size={16} />
                Reject
            </button>
            <button 
                onClick={onApprove}
                className="flex-1 px-4 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg text-sm font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
            >
                <Check size={16} />
                Approve
            </button>
        </div>
      </div>
    </div>
  );
}
