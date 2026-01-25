import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, CheckCircle2, Loader2, Circle } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Step {
  id: string;
  label: string;
  status: 'pending' | 'active' | 'complete';
}

interface ReasoningAccordionProps {
  steps: Step[];
  isOpen?: boolean;
  onToggle?: () => void;
  className?: string;
}

export function ReasoningAccordion({ steps, isOpen: controlledOpen, onToggle, className }: ReasoningAccordionProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isExpanded = controlledOpen ?? internalOpen;
  
  const handleToggle = () => {
    if (onToggle) {
        onToggle();
    } else {
        setInternalOpen(!internalOpen);
    }
  };

  const activeStep = steps.find(s => s.status === 'active') || steps[steps.length - 1];
  const isAllComplete = steps.every(s => s.status === 'complete');

  return (
    <div className={cn("border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden bg-white dark:bg-zinc-950 font-sans", className)}>
      <button 
        onClick={handleToggle}
        className="w-full flex items-center justify-between p-3 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
      >
        <div className="flex items-center gap-2.5">
            {isAllComplete ? (
                <div className="h-5 w-5 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                    <CheckCircle2 size={14} />
                </div>
            ) : (
                <div className="h-5 w-5 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400 animate-pulse">
                    <Loader2 size={13} className="animate-spin" />
                </div>
            )}
            
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
                {isAllComplete ? 'Reasoning complete' : activeStep?.label || 'Thinking...'}
            </span>
        </div>
        
        <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-zinc-400"
        >
            <ChevronDown size={16} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
            <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
                <div className="px-3 pb-3 pt-0 border-t border-zinc-100 dark:border-zinc-900/50 bg-zinc-50/50 dark:bg-zinc-900/20">
                    <ul className="space-y-3 pt-3">
                        {steps.map((step, i) => (
                            <li key={step.id} className="flex gap-3 text-sm">
                                <div className="mt-0.5 shrink-0">
                                    {step.status === 'complete' && (
                                        <CheckCircle2 size={16} className="text-zinc-400" />
                                    )}
                                    {step.status === 'active' && (
                                        <Loader2 size={16} className="text-amber-500 animate-spin" />
                                    )}
                                    {step.status === 'pending' && (
                                        <Circle size={16} className="text-zinc-300 dark:text-zinc-700" />
                                    )}
                                </div>
                                <span className={cn(
                                    "leading-tight",
                                    step.status === 'active' ? "text-zinc-900 dark:text-zinc-100 font-medium" : "text-zinc-500 dark:text-zinc-400"
                                )}>
                                    {step.label}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
