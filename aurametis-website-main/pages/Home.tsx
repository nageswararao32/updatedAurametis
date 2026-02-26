import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero, HeroD1A_V3 } from '../components/Hero';
import { DemoProjects } from '../components/DemoProjects';
import { Products } from '../components/Products';
import { Process } from '../components/Process';
import FAQ_MarqueeTicker from '../components/FAQ';
import { Contact } from '../components/Contact';
import { SEO } from '../components/SEO';
import { useData } from '../context/DataContext';
import { Services } from '../components/Services';
import WhychooseUs from '../components/WhychooseUs';
import OurFeatures from '../components/Ourfeatures';


export const Home: React.FC = () => {
  // Using context here to ensure update signal propagates
  const { loading } = useData();
  const location = useLocation();

  useEffect(() => {
    if (!loading) {
      // Mapping the URL path to the actual ID used in the JSX
      const path = location.pathname.replace('/', '');
      const sectionId = path === "" ? "hero" : path;

      // Small delay to ensure the DOM is painted
      const timer = setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const headerOffset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [location.pathname, loading]);
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  return (
    <div className="animate-in fade-in duration-500">
      <SEO
        title="AuraMetis | AI, Web & Software Solutions for Modern Businesses"
        description="AuraMetis helps startups and growing businesses build scalable web, mobile, and AI-powered products. From MVP to enterprise-grade solutions."
        keywords="AuraMetis, AI Solutions, Web Development, Software Company, Startup Technology Partner, AI Integration, React Development, Digital Transformation"
      />
      <HeroD1A_V3 />
      <WhychooseUs />
      <Services />
      <OurFeatures />
      <DemoProjects />
      <Products />
      <Process />
      <FAQ_MarqueeTicker />
      <Contact />
    </div>
  );
};