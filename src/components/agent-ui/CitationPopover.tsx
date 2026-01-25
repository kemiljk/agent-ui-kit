import React, { useState } from 'react';
import { ExternalLink, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CitationProps {
  number: number;
  title: string;
  snippet?: string;
  url?: string;
}

export function Citation({ number, title, snippet, url }: CitationProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span 
        className="relative inline-block align-top ml-0.5 font-sans"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
    >
      <button 
        className="inline-flex items-center justify-center h-4 min-w-[1rem] px-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-[10px] font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-help border border-transparent hover:border-zinc-300 dark:hover:border-zinc-600"
        aria-label={`Citation ${number}: ${title}`}
      >
        {number}
      </button>
      
      <AnimatePresence>
        {isHovered && (
            <motion.div
                initial={{ opacity: 0, y: 5, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 5, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 z-50 pointer-events-none"
            >
                <div className="bg-white dark:bg-zinc-950 rounded-lg shadow-xl border border-zinc-200 dark:border-zinc-800 p-3 text-left">
                    <div className="flex items-start gap-2 mb-2">
                        <div className="mt-0.5 p-1 bg-zinc-100 dark:bg-zinc-900 rounded-md shrink-0">
                            <Quote size={12} className="text-zinc-500" />
                        </div>
                        <div>
                            <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 line-clamp-2 leading-tight">
                                {title}
                            </h4>
                            {url && (
                                <span className="text-[10px] text-zinc-400 flex items-center gap-1 mt-0.5">
                                    {new URL(url).hostname}
                                </span>
                            )}
                        </div>
                    </div>
                    
                    {snippet && (
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed border-l-2 border-zinc-200 dark:border-zinc-800 pl-2 italic">
                            "{snippet}"
                        </p>
                    )}
                </div>
                {/* Arrow */}
                <div className="absolute left-1/2 -translate-x-1/2 top-full -mt-1.5 border-4 border-transparent border-t-zinc-200 dark:border-t-zinc-800" />
                 <div className="absolute left-1/2 -translate-x-1/2 top-full -mt-2 border-4 border-transparent border-t-white dark:border-t-zinc-950" />
            </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
