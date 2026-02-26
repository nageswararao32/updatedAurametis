import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ChevronDown, ChevronUp } from 'lucide-react';

export const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  // Preferences State
  const [preferences, setPreferences] = useState({
    necessary: true, // Always true
    analytics: false,
    functional: false,
    marketing: false,
  });

  useEffect(() => {
    // Check if consent has already been given
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setTimeout(() => setIsVisible(true), 1500); // Delay for better UX
    }
  }, []);

  const handleAcceptAll = () => {
    const allEnabled = { necessary: true, analytics: true, functional: true, marketing: true };
    setPreferences(allEnabled);
    saveConsent(allEnabled);
  };

  const handleSavePreferences = () => {
    saveConsent(preferences);
  };

  const handleRejectOptional = () => {
    const minimal = { necessary: true, analytics: false, functional: false, marketing: false };
    setPreferences(minimal);
    saveConsent(minimal);
  };

  const saveConsent = (prefs: typeof preferences) => {
    localStorage.setItem('cookieConsent', JSON.stringify(prefs));
    setIsVisible(false);
    setShowModal(false);
  };

  return (
    <>
      {/* Banner */}
      <AnimatePresence>
        {isVisible && !showModal && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-[60] p-4 md:p-6"
          >
            <div className="max-w-7xl mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Cookie & Privacy Notice</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  We use cookies and similar technologies to enhance your experience, analyze traffic, and improve our services. By clicking “Accept All”, you consent to the use of cookies as described in our Cookie Policy. You can manage your preferences or withdraw consent at any time.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <button
                  onClick={() => setShowModal(true)}
                  className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  Manage Preferences
                </button>
                <button
                  onClick={handleRejectOptional}
                  className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  Reject Optional Cookies
                </button>
                <button
                  onClick={handleAcceptAll}
                  className="px-4 py-2 text-sm font-bold text-white bg-ngt-blue hover:bg-blue-700 dark:hover:bg-orange-600 rounded-lg transition-colors shadow-lg shadow-blue-500/20 whitespace-nowrap"
                >
                  Accept All
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preferences Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Cookie Preferences</h3>
                <button 
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1 space-y-6">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Customize your cookie preferences below. Necessary cookies are always active to ensure the website functions correctly.
                </p>
                
                {/* Preference Item: Necessary */}
                <div className="flex items-start justify-between">
                  <div className="flex-1 pr-4">
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">Necessary Cookies</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Always Active. Essential for security and core functionality.
                    </p>
                  </div>
                  <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-ngt-blue/50 cursor-not-allowed">
                    <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition" />
                  </div>
                </div>

                {/* Preference Item: Analytics */}
                <div className="flex items-start justify-between">
                  <div className="flex-1 pr-4">
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">Analytics Cookies</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Optional. Help us understand how you use our site to improve performance.
                    </p>
                  </div>
                  <button 
                    onClick={() => setPreferences(prev => ({ ...prev, analytics: !prev.analytics }))}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-ngt-blue focus:ring-offset-2 ${preferences.analytics ? 'bg-ngt-blue' : 'bg-slate-200 dark:bg-slate-700'}`}
                  >
                    <span className={`${preferences.analytics ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition`} />
                  </button>
                </div>

                {/* Preference Item: Functional */}
                <div className="flex items-start justify-between">
                  <div className="flex-1 pr-4">
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">Functional Cookies</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Optional. Enable enhanced features like saving your language or theme settings.
                    </p>
                  </div>
                  <button 
                    onClick={() => setPreferences(prev => ({ ...prev, functional: !prev.functional }))}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-ngt-blue focus:ring-offset-2 ${preferences.functional ? 'bg-ngt-blue' : 'bg-slate-200 dark:bg-slate-700'}`}
                  >
                    <span className={`${preferences.functional ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition`} />
                  </button>
                </div>

                {/* Preference Item: Marketing 
                <div className="flex items-start justify-between">
                  <div className="flex-1 pr-4">
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">Marketing Cookies</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Optional. Used to deliver relevant ads and measure campaign effectiveness.
                    </p>
                  </div>
                  <button 
                    onClick={() => setPreferences(prev => ({ ...prev, marketing: !prev.marketing }))}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-ngt-blue focus:ring-offset-2 ${preferences.marketing ? 'bg-ngt-blue' : 'bg-slate-200 dark:bg-slate-700'}`}
                  >
                    <span className={`${preferences.marketing ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition`} />
                  </button>
                </div>
                */}
              </div>

              <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex gap-4 bg-slate-50 dark:bg-slate-800/50">
                <button
                  onClick={handleSavePreferences}
                  className="flex-1 py-3 text-sm font-bold text-white bg-ngt-blue hover:bg-blue-700 dark:hover:bg-orange-600 rounded-xl transition-colors shadow-lg shadow-blue-500/20"
                >
                  Save Preferences
                </button>
                 <button
                  onClick={handleAcceptAll}
                  className="flex-1 py-3 text-sm font-bold text-slate-700 dark:text-white bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 rounded-xl transition-colors"
                >
                  Accept All
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};