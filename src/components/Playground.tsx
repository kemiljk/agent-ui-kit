import React from 'react';
import { ReasoningAccordion, type Step } from './agent-ui/ReasoningAccordion';
import { ApprovalCard, type ActionItem } from './agent-ui/ApprovalCard';
import { Citation } from './agent-ui/CitationPopover';
import { Mail, Calendar } from 'lucide-react';

const steps: Step[] = [
  { id: '1', label: 'Analyzing user request...', status: 'complete' },
  { id: '2', label: 'Searching internal knowledge base...', status: 'complete' },
  { id: '3', label: 'Drafting response options...', status: 'active' },
  { id: '4', label: 'Finalizing output', status: 'pending' },
];

const approvalActions: ActionItem[] = [
    { id: '1', label: 'Send email to karl@designengineer.xyz', icon: <Mail size={14} /> },
    { id: '2', label: 'Schedule meeting for Friday at 10am', icon: <Calendar size={14} /> }
];

export function Playground() {
  return (
    <div className="max-w-2xl mx-auto space-y-12">
        <header className="text-center space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Agent UI Kit</h1>
            <p className="text-zinc-500">UI primitives for the Agentic web.</p>
        </header>

        <section className="space-y-4">
            <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">01. Reasoning Accordion</h2>
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <ReasoningAccordion steps={steps} isOpen={true} />
            </div>
        </section>

        <section className="space-y-4">
            <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">02. Approval Card</h2>
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <ApprovalCard 
                    title="Action Required"
                    description="I've prepared the follow-up emails for the launch. Please review and approve them before I hit send."
                    actions={approvalActions}
                    onApprove={() => alert('Approved!')}
                    onReject={() => alert('Rejected!')}
                />
            </div>
        </section>

            <section className="space-y-4">
            <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">03. Citation Popover</h2>
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm leading-relaxed text-lg text-zinc-700 dark:text-zinc-300">
                <p>
                    According to recent studies <Citation number={1} title="The Future of Agentic Interfaces" snippet="Agents will require new trust mechanisms beyond standard chat interfaces." url="https://designengineer.xyz" />, users prefer visible reasoning states. 
                    Furthermore, latency can be masked by optimistic updates <Citation number={2} title="Latency and Perceived Performance" snippet="Optimistic UI reduces perceived wait times by 40%." url="https://google.com" />.
                </p>
            </div>
        </section>
    </div>
  );
}
