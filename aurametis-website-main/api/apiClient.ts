import { 
  NAV_ITEMS, 
  SERVICES, 
  PRODUCTS, 
  DEMO_PROJECTS, 
  JOBS, 
  FAQ_ITEMS,
  SITE_STATS,
  HERO_SECTION_CONTENT
} from '../constants';
import { AuditLog } from '../types';

// Keys for localStorage to simulate JSON files
const KEYS = {
  HEADER: 'ngt_json_header',
  CONTENT: 'ngt_json_content', // Services, Products, Projects
  INFO: 'ngt_json_info', // FAQ, Career
  STATS: 'ngt_json_stats',
  INDEXDATA: 'ngt_json_indexdata',
  LOGS: 'ngt_json_logs'
};

const initializeData = () => {
  if (!localStorage.getItem(KEYS.HEADER)) {
    localStorage.setItem(KEYS.HEADER, JSON.stringify({ navItems: NAV_ITEMS }));
  }
  if (!localStorage.getItem(KEYS.CONTENT)) {
    localStorage.setItem(KEYS.CONTENT, JSON.stringify({ 
      services: SERVICES,
      products: PRODUCTS,
      projects: DEMO_PROJECTS
    }));
  }
  if (!localStorage.getItem(KEYS.INFO)) {
    localStorage.setItem(KEYS.INFO, JSON.stringify({ 
      faqs: FAQ_ITEMS,
      jobs: JOBS
    }));
  }
  if (!localStorage.getItem(KEYS.STATS)) {
    localStorage.setItem(KEYS.STATS, JSON.stringify(SITE_STATS));
  }
  if (!localStorage.getItem(KEYS.INDEXDATA)) {
    localStorage.setItem(KEYS.INDEXDATA, JSON.stringify(HERO_SECTION_CONTENT));
  }
  if (!localStorage.getItem(KEYS.LOGS)) {
    localStorage.setItem(KEYS.LOGS, JSON.stringify([]));
  }
};

initializeData();

export const api = {
  getHeader: () => JSON.parse(localStorage.getItem(KEYS.HEADER) || '{}'),
  updateHeader: (data: any) => localStorage.setItem(KEYS.HEADER, JSON.stringify(data)),
  
  getContent: () => JSON.parse(localStorage.getItem(KEYS.CONTENT) || '{}'),
  updateContent: (data: any) => localStorage.setItem(KEYS.CONTENT, JSON.stringify(data)),
  
  getInfo: () => JSON.parse(localStorage.getItem(KEYS.INFO) || '{}'),
  updateInfo: (data: any) => localStorage.setItem(KEYS.INFO, JSON.stringify(data)),

  getStats: () => JSON.parse(localStorage.getItem(KEYS.STATS) || '{}'),
  updateStats: (data: any) => localStorage.setItem(KEYS.STATS, JSON.stringify(data)),

  getIndexData: () => JSON.parse(localStorage.getItem(KEYS.INDEXDATA) || '{}'),
  updateIndexData: (data: any) => localStorage.setItem(KEYS.INDEXDATA, JSON.stringify(data)),

  getLogs: () => JSON.parse(localStorage.getItem(KEYS.LOGS) || '[]'),
  /*
  addLog: (log: any) => {
    const logs = JSON.parse(localStorage.getItem(KEYS.LOGS) || '[]');
    logs.unshift(log); // Add to beginning
    localStorage.setItem(KEYS.LOGS, JSON.stringify(logs));
  }
    */
  addLog: (log: AuditLog) => {
    const logs = JSON.parse(localStorage.getItem(KEYS.LOGS) || '[]');
    logs.unshift(log); // Add to beginning
    // Keep max 1000 logs
    if (logs.length > 1000) logs.pop();
    localStorage.setItem(KEYS.LOGS, JSON.stringify(logs));
  }
};