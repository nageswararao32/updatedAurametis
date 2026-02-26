import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Careers } from './pages/Careers';
import { Legal } from './pages/Legal';
import { CookieConsent } from './components/CookieConsent';
import { DataProvider } from './context/DataContext';
import WevDevp from './components/WebDevp';
import About from './components/About';
import MobileDevp from './components/MobileDevp';
import SEODevp from './components/SEODevp';
import AIDevp from './components/AIDevp';
import WebDevp_Design1 from './components/WebDevp';
import AIServiceDesign1 from './components/AIDevp';
import AIServiceDesign2 from './components/AIDevp';
import AIServiceDesign3 from './components/AIDevp';
import AIServiceDesign4 from './components/AIDevp';
import AIServiceDesign5 from './components/AIDevp';
import MVPtoScale from './components/MVPtoScale';
import MVPtoScale_Design1 from './components/MVPtoScale';
import { ThankYou } from './pages/ThankYou';
import CloudInfra from './components/CloudInfra';
import DataAnalytics from './components/DataAnalytics';
import CyberSecurity from './components/CyberSecurity';
import { PageLabel } from './components/PageLabel';
import CustomAIDevp from './components/CustomAI';



const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    // List of sub-paths that represent sections on the Home page
    const homeSections = ['/about', '/services', '/projects', '/products', '/process', '/contact'];

    // Only scroll to top if we are NOT navigating to a specific home section
    // This prevents the 'jerk' where the browser jumps to top before scrolling down
    if (!homeSections.includes(pathname)) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
};
// Layout for Public Pages
const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <PageLabel />
    <main className="flex-grow">
      {children}
    </main>
    <Footer />
    <CookieConsent />
  </div>
);

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <DataProvider>

        <Router>
          <ScrollToTop />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
            {/* Add these SEO-friendly aliases */}
            {/* Use a param or individual routes for services, contact, etc. */}
            <Route path="/services" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/projects" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/products" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/process" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/contact" element={<PublicLayout><Home /></PublicLayout>} />

            <Route path="/careers" element={<PublicLayout><Careers /></PublicLayout>} />
            <Route path="/web-dev" element={<PublicLayout><WevDevp /></PublicLayout>} />
            <Route path="/app-dev" element={<PublicLayout><MobileDevp /></PublicLayout>} />
            <Route path="/seo-cloud" element={<PublicLayout><SEODevp /></PublicLayout>} />
            <Route path='/ai-automation' element={<PublicLayout><AIServiceDesign4 /></PublicLayout>} />
            <Route path="/custom-ai" element={<PublicLayout><CustomAIDevp /></PublicLayout>} />
            <Route path='/fullstack' element={<PublicLayout><WevDevp /></PublicLayout>} />
            <Route path='/mvp-scale' element={<PublicLayout><MVPtoScale_Design1 /></PublicLayout>} />
            <Route path="/data-analytics" element={<PublicLayout><DataAnalytics /></PublicLayout>} />
            <Route path='/devops' element={<PublicLayout><CloudInfra /></PublicLayout>} />
            <Route path='/cybersecurity' element={<PublicLayout><CyberSecurity /></PublicLayout>} />
            <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />


            <Route path="/thank-you" element={<PublicLayout><ThankYou /></PublicLayout>} />
            <Route path="/privacy" element={<PublicLayout><Legal type="privacy" /></PublicLayout>} />
            <Route path="/terms" element={<PublicLayout><Legal type="terms" /></PublicLayout>} />
            <Route path="/cookies" element={<PublicLayout><Legal type="cookies" /></PublicLayout>} />
          </Routes>
        </Router>
      </DataProvider>
    </HelmetProvider>
  );
};

export default App;
