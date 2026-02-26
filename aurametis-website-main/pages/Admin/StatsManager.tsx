import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { Edit2, Save, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const StatsManager: React.FC = () => {
  const { stats, updateData } = useData();
  const { logAction } = useAuth();
  
  const [formData, setFormData] = useState({ ...stats });
  const [isEditing, setIsEditing] = useState(false);
  const [confirmAction, setConfirmAction] = useState<any>(null);

  const initiateSave = (e: React.FormEvent) => {
      e.preventDefault();
      setConfirmAction({ type: 'save', data: formData });
  };

  const executeAction = () => {
    if (confirmAction) {
        updateData('stats', confirmAction.data);
        logAction('UPDATE', `Updated site stats: Projects ${confirmAction.data.projectCount}, Retention ${confirmAction.data.retentionRate}`);
        setIsEditing(false);
        setConfirmAction(null);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Site Stats</h2>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 max-w-2xl">
          <p className="text-slate-500 mb-6">
              These statistics appear in the <strong>About</strong> section of the home page.
          </p>
          
          <form onSubmit={initiateSave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Project Count</label>
                      <input 
                        type="text"
                        value={formData.projectCount}
                        onChange={(e) => setFormData({...formData, projectCount: e.target.value})}
                        disabled={!isEditing}
                        className={`w-full border rounded-lg px-4 py-3 font-bold text-xl ${isEditing ? 'border-blue-300 focus:ring-2 focus:ring-blue-500' : 'bg-slate-50 border-slate-200 text-slate-500'}`}
                      />
                      <p className="text-xs text-slate-400 mt-1">Displayed as "20+", "50+", etc.</p>
                  </div>
                  <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Retention Rate</label>
                      <input 
                        type="text"
                        value={formData.retentionRate}
                        onChange={(e) => setFormData({...formData, retentionRate: e.target.value})}
                        disabled={!isEditing}
                        className={`w-full border rounded-lg px-4 py-3 font-bold text-xl ${isEditing ? 'border-blue-300 focus:ring-2 focus:ring-blue-500' : 'bg-slate-50 border-slate-200 text-slate-500'}`}
                      />
                      <p className="text-xs text-slate-400 mt-1">Displayed as percentage e.g. "97%"</p>
                  </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  {!isEditing ? (
                      <button 
                        type="button" 
                        onClick={() => setIsEditing(true)}
                        className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700"
                      >
                          <Edit2 size={18} /> Edit Stats
                      </button>
                  ) : (
                    <>
                        <button 
                            type="button" 
                            onClick={() => { setIsEditing(false); setFormData({...stats}); }}
                            className="px-6 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700"
                        >
                            <Save size={18} /> Save Changes
                        </button>
                    </>
                  )}
              </div>
          </form>
      </div>

      {/* Generic Confirmation Modal */}
      <AnimatePresence>
        {confirmAction && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4 backdrop-blur-sm">
            <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6 text-center"
            >
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600">
                <AlertTriangle size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Caution</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                This action will directly affect the <strong className="text-slate-900">NextGenAIT Public Portal</strong>. 
                <br/><br/>
                Are you sure you want to update the public statistics?
              </p>
              <div className="flex gap-3 justify-center">
                <button 
                    onClick={() => setConfirmAction(null)} 
                    className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium"
                >
                    Cancel
                </button>
                <button 
                    onClick={executeAction} 
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 shadow-lg"
                >
                    Yes, Proceed
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};