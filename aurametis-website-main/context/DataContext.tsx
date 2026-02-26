import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { NavItem, Service, Product, Project, Job, FAQItem, SiteStats , IndexData} from '../types';
import { api } from '../api/apiClient';
import { SITE_STATS } from '../constants';
import { HERO_SECTION_CONTENT } from '../constants';

interface DataContextType {
  navItems: NavItem[];
  services: Service[];
  products: Product[];
  projects: Project[];
  jobs: Job[];
  faqs: FAQItem[];
  stats: SiteStats;
  indexData : IndexData;
  loading: boolean;
  refreshData: () => void;
  updateData: (type: 'header' | 'content' | 'info' | 'stats', data: any) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [stats, setStats] = useState<SiteStats>(SITE_STATS);
  const [indexData, setIndexData] = useState<IndexData>(HERO_SECTION_CONTENT);
  const [loading, setLoading] = useState(true);

  const refreshData = () => {
    const header = api.getHeader();
    const content = api.getContent();
    const info = api.getInfo();
    const siteStats = api.getStats();
    const indexData = api.getIndexData();
    if (header.navItems) setNavItems(header.navItems);
    if (content.services) setServices(content.services);
    if (content.products) setProducts(content.products);
    if (content.projects) setProjects(content.projects);
    if (info.jobs) setJobs(info.jobs);
    if (info.faqs) setFaqs(info.faqs);
    if (siteStats) setStats(siteStats);
    if (indexData) setIndexData(indexData);
    setLoading(false);
  };

  useEffect(() => {
    refreshData();
  }, []);

  const updateData = (type: 'header' | 'content' | 'info' | 'stats' | 'indexData', data: any) => {
    if (type === 'header') api.updateHeader(data);
    if (type === 'content') api.updateContent(data);
    if (type === 'info') api.updateInfo(data);
    if (type === 'stats') api.updateStats(data);
    if (type === 'indexData') api.updateIndexData(data);
    refreshData();
  };

  return (
    <DataContext.Provider value={{ navItems, services, products, projects, jobs, faqs, stats, indexData, loading, refreshData, updateData }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};