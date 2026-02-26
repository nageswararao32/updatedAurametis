import React from 'react';
import { useLocation } from 'react-router-dom';

const PAGE_LABELS: Record<string, string> = {
  '/web-dev':        'Web Engineering',
  '/fullstack':      'Web Engineering',
  '/app-dev':        'Mobile Engineering',
  '/seo-cloud':      'Growth & Cloud',
  '/ai-automation':  'Intelligent Automation',
  '/custom-ai':      'Custom AI Engineering',
  '/mvp-scale':      'Product Acceleration',
  '/data-analytics': 'Data Intelligence',
  '/devops':         'Infrastructure Engineering',
  '/cybersecurity':  'Security Engineering',
};

export const PageLabel: React.FC = () => {
  const { pathname } = useLocation();
  const label = PAGE_LABELS[pathname];

  if (!label) return null;

  return (
    <div className="fixed top-20 left-4 z-50">
      <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-full px-4 py-1.5 shadow-md">
        <span className="w-2 h-2 rounded-full bg-ngt-blue animate-pulse shrink-0" />
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 tracking-wide uppercase">
          {label}
        </span>
      </div>
    </div>
  );
};