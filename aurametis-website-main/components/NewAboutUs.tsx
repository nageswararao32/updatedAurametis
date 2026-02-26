import React, { useState } from 'react';
import { MapPin, Briefcase, ChevronRight, X, Upload, CheckCircle } from 'lucide-react';
import { SEO } from '../components/SEO';
import { motion, AnimatePresence } from 'framer-motion';
import { Job } from '../types';
import { useData } from '../context/DataContext';

export const NewAboutUs: React.FC = () => {
    return (
        <div className="pt-24 pb-20 animate-in fade-in duration-500 bg-white dark:bg-ngt-dark min-h-screen">
            <h1>New About Us</h1>
        </div>
    );
};