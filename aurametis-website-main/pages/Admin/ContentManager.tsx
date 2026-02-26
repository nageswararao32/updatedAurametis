import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { Edit2, Trash2, Eye, EyeOff, Plus, X, Save, AlertTriangle, Upload, ChevronLeft, ChevronRight, Hash } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  type: 'menu' | 'services' | 'products' | 'projects' | 'faq' | 'careers';
}

interface FieldConfig {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'file' | 'tags';
  options?: string[];
  acceptedFileTypes?: string;
  prefix?: string;
}

export const ContentManager: React.FC<Props> = ({ type }) => {
  const { navItems, services, products, projects, faqs, jobs, updateData } = useData();
  const { logAction } = useAuth();
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [confirmAction, setConfirmAction] = useState<{ type: 'delete' | 'toggle' | 'save', id?: string, data?: any } | null>(null);

  const getConfig = () => {
    switch(type) {
      case 'menu': 
        return { data: navItems, updateType: 'header', key: 'navItems', allowAdd: false, allowDelete: false, fields: [
          { name: 'label', label: 'Label', type: 'text' },
          { name: 'to', label: 'Route/ID', type: 'text' },
        ] as FieldConfig[] };
      case 'products': 
        return { 
          data: products, updateType: 'content', key: 'products', allowAdd: true, allowDelete: true,
          fields: [
            { name: 'version', label: 'Version (e.g. Beta, v1.0)', type: 'text' },
            { name: 'name', label: 'Product Title', type: 'text' },
            { name: 'status', label: 'Status', type: 'select', options: ['Coming Soon', 'Active', 'Development', 'Beta', 'Alpha', 'Retired'] },
            { name: 'icon', label: 'Product Icon', type: 'file', acceptedFileTypes: 'image/*' },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'tags', label: 'Tech Stack (Hashtags)', type: 'tags', prefix: '#' },
          ] as FieldConfig[] 
        };
      case 'projects': 
        return { 
          data: projects, updateType: 'content', key: 'projects', allowAdd: true, allowDelete: true,
          fields: [
            { name: 'title', label: 'Project Title', type: 'text' },
            { name: 'category', label: 'Label (Category)', type: 'select', options: ['Web App', 'Mobile App', 'AI Chatbot', 'Data Science', 'Blockchain', 'IoT', 'Cloud', 'Security', 'FinTech', 'E-Commerce'] },
            { name: 'image', label: 'Project Thumbnail', type: 'file', acceptedFileTypes: 'image/*' },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'techStack', label: 'Tech Stack', type: 'tags' },
            { name: 'videoUrl', label: 'Demo Video (MP4)', type: 'file', acceptedFileTypes: 'video/mp4' },
          ] as FieldConfig[] 
        };
      case 'services': return { data: services, updateType: 'content', key: 'services', allowAdd: false, allowDelete: false, fields: [{ name: 'title', label: 'Title', type: 'text' }, { name: 'category', label: 'Category', type: 'text' }, { name: 'description', label: 'Description', type: 'textarea' }] as FieldConfig[] };
      case 'faq': return { data: faqs, updateType: 'info', key: 'faqs', allowAdd: true, allowDelete: true, fields: [{ name: 'question', label: 'Question', type: 'text' }, { name: 'answer', label: 'Answer', type: 'textarea' }] as FieldConfig[] };
      case 'careers': return { data: jobs, updateType: 'info', key: 'jobs', allowAdd: true, allowDelete: true, fields: [{ name: 'title', label: 'Job Title', type: 'text' }, { name: 'department', label: 'Department', type: 'text' }, { name: 'location', label: 'Location', type: 'text' }, { name: 'type', label: 'Job Type', type: 'select', options: ['Full-time', 'Contract', 'Internship'] }, { name: 'description', label: 'Description', type: 'textarea' }] as FieldConfig[] };
      default: return { data: [], updateType: 'header', key: 'navItems', allowAdd: false, allowDelete: false, fields: [] };
    }
  };

  const { data, updateType, key, fields, allowAdd, allowDelete } = getConfig();
  const paginatedData = data.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const executeAction = () => {
    if (!confirmAction) return;
    let newData = [...data];
    if (confirmAction.type === 'delete') newData = data.filter((item: any) => item.id !== confirmAction.id);
    else if (confirmAction.type === 'toggle') newData = data.map((i: any) => i.id === confirmAction.data.id ? { ...i, isVisible: !i.isVisible } : i);
    else if (confirmAction.type === 'save') {
        if (data.find((i: any) => i.id === confirmAction.data.id)) newData = data.map((i: any) => i.id === confirmAction.data.id ? confirmAction.data : i);
        else newData = [...data, { ...confirmAction.data, id: `id-${Date.now()}`, isVisible: true }];
    }
    updateData(updateType as any, { [key]: newData });
    logAction(confirmAction.type.toUpperCase(), `Managed ${type} item`);
    setEditingId(null);
    setConfirmAction(null);
  };

  const handleTagInput = (e: React.KeyboardEvent, fieldName: string, prefix: string = '') => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const input = e.target as HTMLInputElement;
      const val = input.value.trim();
      if (val) {
        const formatted = prefix && !val.startsWith(prefix) ? prefix + val : val;
        const current = formData[fieldName] || [];
        if (!current.includes(formatted)) setFormData({ ...formData, [fieldName]: [...current, formatted] });
        input.value = '';
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData({ ...formData, [fieldName]: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const getLabelStyle = (cat: string) => {
    const styles: Record<string, string> = {
        'Web App': 'bg-blue-100 text-blue-700',
        'Mobile App': 'bg-purple-100 text-purple-700',
        'AI Chatbot': 'bg-green-100 text-green-700',
        'Data Science': 'bg-pink-100 text-pink-700',
        'Blockchain': 'bg-orange-100 text-orange-700',
        'IoT': 'bg-teal-100 text-teal-700',
        'Security': 'bg-red-100 text-red-700',
    };
    return styles[cat] || 'bg-slate-100 text-slate-700';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold capitalize">Manage {type}</h2>
        {allowAdd && <button onClick={() => {setFormData({}); setEditingId('new');}} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"><Plus size={18} /> Add New</button>}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-600 text-xs uppercase font-bold">
            <tr>
              <th className="p-4 w-16 text-center">ID</th>
              <th className="p-4">Title</th>
              {(type === 'products' || type === 'projects') && <th className="p-4">Category/Version</th>}
              <th className="p-4 text-center">Visibility</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paginatedData.map((item: any, idx: number) => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4 text-center font-mono text-xs text-slate-400">{(currentPage - 1) * itemsPerPage + idx + 1}</td>
                <td className="p-4 font-bold text-slate-800">{item.name || item.title || item.label}</td>
                {(type === 'products' || type === 'projects') && (
                    <td className="p-4">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${getLabelStyle(item.category || item.status)}`}>
                            {item.version || item.category || item.status}
                        </span>
                    </td>
                )}
                <td className="p-4 text-center">
                  <button onClick={() => setConfirmAction({type: 'toggle', data: item})} className={`p-1.5 rounded-full ${item.isVisible ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    {item.isVisible ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </td>
                <td className="p-4 text-right flex justify-end gap-2">
                  <button onClick={() => {setFormData(item); setEditingId(item.id);}} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit2 size={16} /></button>
                  {allowDelete && <button onClick={() => setConfirmAction({type: 'delete', id: item.id})} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16} /></button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {totalPages > 1 && (
            <div className="p-4 border-t flex justify-between items-center text-sm text-slate-500">
                <span>Page {currentPage} of {totalPages}</span>
                <div className="flex gap-2">
                    <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="p-2 border rounded hover:bg-slate-50 disabled:opacity-30"><ChevronLeft size={16} /></button>
                    <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="p-2 border rounded hover:bg-slate-50 disabled:opacity-30"><ChevronRight size={16} /></button>
                </div>
            </div>
        )}
      </div>

      <AnimatePresence>
        {editingId && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
              <div className="p-6 border-b flex justify-between items-center bg-slate-50">
                <h3 className="font-bold text-lg">{editingId === 'new' ? 'Add New Item' : 'Edit Item'}</h3>
                <button onClick={() => setEditingId(null)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
              </div>
              <form onSubmit={(e) => {e.preventDefault(); setConfirmAction({type: 'save', data: formData});}} className="p-6 space-y-4 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {fields.map(f => (
                    <div key={f.name} className={f.type === 'textarea' || f.type === 'tags' || f.type === 'file' ? 'md:col-span-2' : ''}>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{f.label}</label>
                      {f.type === 'textarea' ? (
                        <textarea required className="w-full border rounded-lg p-3 text-sm h-24 resize-none" value={formData[f.name] || ''} onChange={(e) => setFormData({...formData, [f.name]: e.target.value})} />
                      ) : f.type === 'select' ? (
                        <select required className="w-full border rounded-lg p-3 text-sm bg-white" value={formData[f.name] || ''} onChange={(e) => setFormData({...formData, [f.name]: e.target.value})}>
                          <option value="">Select Option</option>
                          {f.options?.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                      ) : f.type === 'tags' ? (
                        <div className="border rounded-lg p-2 flex flex-wrap gap-2 focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                            {formData[f.name]?.map((t: string) => (
                                <span key={t} className="bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-xs flex items-center gap-1 font-semibold border border-blue-200">
                                    {t} <button type="button" onClick={() => setFormData({...formData, [f.name]: formData[f.name].filter((i: string) => i !== t)})}><X size={12} /></button>
                                </span>
                            ))}
                            <input type="text" placeholder="Type and press Enter..." className="flex-1 outline-none text-sm min-w-[150px]" onKeyDown={(e) => handleTagInput(e, f.name, f.prefix)} />
                        </div>
                      ) : f.type === 'file' ? (
                        <div className="flex items-center gap-4">
                            <div className="flex-1 border-2 border-dashed rounded-xl p-4 text-center relative group hover:bg-slate-50 transition-colors">
                                <input type="file" accept={f.acceptedFileTypes} className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleFileUpload(e, f.name)} />
                                <div className="flex flex-col items-center text-slate-400">
                                    <Upload size={24} />
                                    <span className="text-xs font-medium mt-1">Upload {f.label}</span>
                                </div>
                            </div>
                            {formData[f.name] && <div className="w-20 h-16 rounded border bg-slate-100 flex items-center justify-center overflow-hidden">
                                {f.acceptedFileTypes?.includes('image') ? <img src={formData[f.name]} className="w-full h-full object-cover" /> : <div className="text-[10px] font-bold">FILE</div>}
                            </div>}
                        </div>
                      ) : (
                        <input required type="text" className="w-full border rounded-lg p-3 text-sm" value={formData[f.name] || ''} onChange={(e) => setFormData({...formData, [f.name]: e.target.value})} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="pt-4 flex justify-end gap-3 border-t">
                  <button type="button" onClick={() => setEditingId(null)} className="px-6 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors">Cancel</button>
                  <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all">Save Changes</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {confirmAction && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mx-auto mb-4 animate-bounce"><AlertTriangle size={32} /></div>
              <h3 className="text-xl font-bold mb-2">Confirm Action</h3>
              <p className="text-slate-500 mb-8 leading-relaxed">Changes made here will update the <strong className="text-slate-900">Live Portal</strong> immediately. Proceed?</p>
              <div className="flex gap-4">
                <button onClick={() => setConfirmAction(null)} className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-100 rounded-xl transition-colors">No, Cancel</button>
                <button onClick={executeAction} className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-all">Yes, Confirm</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};