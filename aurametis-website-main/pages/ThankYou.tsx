import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Mail } from "lucide-react";

export const ThankYou: React.FC = () => {
  return (
    <section className="pt-20 md:pt-20 pb-20 min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-black px-4">
      
      <div className="max-w-xl w-full text-center bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 relative overflow-hidden">
        
        {/* Glow Background */}
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-ngt-blue/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          
          <div className="flex justify-center mb-6">
            <CheckCircle className="w-20 h-20 text-green-500" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Thank You!
          </h1>

          <p className="text-slate-600 dark:text-slate-400 text-lg mb-6 leading-relaxed">
            Your message has been successfully sent.  
            Our team will get back to you within 24 hours.
          </p>

          <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 mb-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              We appreciate your interest in Aurametis.  
              We're excited to explore how we can build something impactful together.
            </p>
          </div>

          {/* Email Reminder Note */}
          <div className="bg-blue-50 dark:bg-blue-950/40 p-4 rounded-xl border border-blue-200 dark:border-blue-800 mb-8 flex items-start gap-3 text-left">
            <Mail className="w-5 h-5 text-ngt-blue mt-0.5 shrink-0" />
            <p className="text-sm text-blue-700 dark:text-blue-300">
              <span className="font-semibold">Check your inbox regularly!</span> We'll be sending our response directly to your email address. Please also check your <span className="font-medium">spam or junk folder</span> just in case our reply lands there.
            </p>
          </div>

          <Link
            to="/"
            className="inline-block px-8 py-3 rounded-xl bg-ngt-blue text-white font-semibold hover:opacity-90 transition-all duration-200 shadow-lg"
          >
            Back to Aurametis.com
          </Link>
        </div>
      </div>
    </section>
  );
};