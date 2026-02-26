import React, { useState } from 'react';
import { MapPin, Briefcase, ChevronRight, X, Upload, CheckCircle } from 'lucide-react';
import { SEO } from '../components/SEO';
import { motion, AnimatePresence } from 'framer-motion';
import { Job } from '../types';
import { useData } from '../context/DataContext';

export const Careers: React.FC = () => {
  const { jobs } = useData();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const visibleJobs = jobs.filter(j => j.isVisible);

  return (
    <div className="pt-24 pb-20 animate-in fade-in duration-500 bg-white dark:bg-ngt-dark min-h-screen">
      <SEO 
  title="Careers at AuraMetis | Build the Future of Technology"
  description="Join AuraMetis’s remote-first team of engineers, designers, and innovators. We’re hiring developers and technologists to build scalable web, mobile, and AI-powered solutions."
  keywords="AuraMetis Careers, Tech Jobs, Remote Jobs, Software Engineer Jobs, AI Careers, Startup Jobs"
  url="https://aurametis.com/careers"
/>

      
      {/* Hero Section */}
      <div className="relative overflow-hidden mb-20">
         <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-ngt-blue/10 dark:bg-ngt-accent/10 rounded-full blur-3xl"></div>
         <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>

         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center py-16">
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8">
  Build the Future With{' '}
  <span className="text-ngt-blue dark:text-ngt-accent">
    Aurametis
  </span>
</h1>

              <p className="text-l md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
                AuraMetis is a remote-first technology company building scalable web, mobile, and AI-powered solutions. We are a growing team of engineers, designers, and problem-solvers who care about building technology that makes a real impact on how businesses operate.
              </p>
            </motion.div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {[
                { title: 'Remote-First', desc: 'Work from anywhere. We focus on outcomes, collaboration, and trust - not rigid schedules.', icon: '🌍' },
                { title: 'Competitive Equity', desc: 'We believe in shared growth. As AuraMetis grows, we aim to offer performance-based incentives and long-term opportunities aligned with company success.', icon: '📈' },
                { title: 'Continuous Growth', desc: 'We encourage continuous learning through access to courses, resources, and opportunities to grow your technical and professional skills.', icon: '🧠' }
            ].map((benefit, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-ngt-blue dark:hover:border-ngt-accent transition-colors group"
                >
                    <div className="text-4xl mb-4 grayscale group-hover:grayscale-0 transition-all">{benefit.icon}</div>
                    <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-2">{benefit.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400">{benefit.desc}</p>
                </motion.div>
            ))}
        </div>

        {/* Jobs List */}
        <div className="mb-12">
           <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 border-l-4 border-ngt-blue dark:border-ngt-accent pl-4">Open Positions</h2>
           <div className="space-y-4">
            {visibleJobs.length > 0 ? visibleJobs.map((job, index) => (
              <motion.div 
                key={job.id} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col md:flex-row justify-between items-start md:items-center hover:shadow-lg transition-all duration-300 hover:border-ngt-blue/50 dark:hover:border-ngt-accent/50"
              >
                <div className="mb-4 md:mb-0 flex-grow">
                  <div className="flex items-center gap-3 mb-2">
                     <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{job.title}</h3>
                     <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-100 text-ngt-blue dark:bg-orange-900/30 dark:text-orange-200 uppercase tracking-wide">
                        {job.type}
                     </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400 mb-3">
                    <span className="flex items-center"><Briefcase className="w-4 h-4 mr-1.5" /> {job.department}</span>
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-1.5" /> {job.location}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 max-w-2xl line-clamp-2">{job.description}</p>
                </div>
                
                <div className="md:pl-6 md:border-l md:border-slate-100 md:dark:border-slate-700 flex flex-col items-end min-w-[150px]">
                   <button 
                    onClick={() => setSelectedJob(job)}
                    className="group-hover:bg-ngt-blue group-hover:text-white dark:group-hover:bg-ngt-accent px-6 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg font-semibold transition-all flex items-center"
                   >
                     Apply Now <ChevronRight className="w-4 h-4 ml-1" />
                   </button>
                </div>
              </motion.div>
            )) : (
              <p className="text-slate-500">No open positions at the moment.</p>
            )}
           </div>
        </div>
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {selectedJob && (
          <ApplicationModal job={selectedJob} onClose={() => setSelectedJob(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

const ApplicationModal: React.FC<{ job: Job; onClose: () => void }> = ({ job, onClose }) => {
    const [step, setStep] = useState(1);
    const [fileName, setFileName] = useState('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFileName(e.target.files[0].name);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep(2); // Show success state
        setTimeout(() => {
            onClose();
        }, 2000);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="relative bg-white dark:bg-slate-900 w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700"
            >
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors z-10"
                >
                    <X size={20} className="text-slate-600 dark:text-slate-300" />
                </button>

                {step === 1 ? (
                    <div className="p-8">
                        <div className="mb-6">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Apply for {job.title}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">ID: {job.id.toUpperCase()} • {job.location}</p>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">First Name <span className="text-red-500">*</span></label>
                                    <input required type="text" className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-ngt-blue outline-none dark:text-white" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Last Name <span className="text-red-500">*</span></label>
                                    <input required type="text" className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-ngt-blue outline-none dark:text-white" />
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email Address <span className="text-red-500">*</span></label>
                                <input required type="email" className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-ngt-blue outline-none dark:text-white" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Years of Experience <span className="text-red-500">*</span></label>
                                <input required type="number" min="0" step="0.5" className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-ngt-blue outline-none dark:text-white" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">LinkedIn URL <span className="text-red-500">*</span></label>
                                <input required type="url" placeholder="https://linkedin.com/in/..." className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-ngt-blue outline-none dark:text-white" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Portfolio URL <span className="text-xs text-slate-400 font-normal">(Optional)</span></label>
                                <input type="url" placeholder="https://..." className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-ngt-blue outline-none dark:text-white" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Resume / CV <span className="text-red-500">*</span></label>
                                <div className="relative border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-6 text-center hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                                    <input required type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileChange} accept=".pdf,.doc,.docx" />
                                    <div className="flex flex-col items-center">
                                        <Upload className="w-8 h-8 text-slate-400 mb-2" />
                                        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                                            {fileName ? fileName : 'Click to upload or drag and drop'}
                                        </span>
                                        <span className="text-xs text-slate-400 mt-1">PDF, DOCX up to 5MB</span>
                                    </div>
                                </div>
                            </div>

                            <button type="submit" className="w-full py-3 mt-4 bg-ngt-blue text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30">
                                Submit Application
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="p-12 text-center flex flex-col items-center justify-center h-full min-h-[400px]">
                        <motion.div 
                            initial={{ scale: 0 }} 
                            animate={{ scale: 1 }} 
                            className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-500 mb-6"
                        >
                            <CheckCircle size={40} />
                        </motion.div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Application Sent!</h3>
                        <p className="text-slate-600 dark:text-slate-400">
                            Thanks for applying to NGT. We've received your details and will get back to you shortly.
                        </p>
                    </div>
                )}
            </motion.div>
        </div>
    );
};