
import React, { useState } from 'react';
import { 
  X, Plus, Search, Briefcase, Package, CheckCircle2, Clock, 
  AlertCircle, ChevronRight, MoreVertical, LayoutGrid, 
  ListTodo, Users2, FileText, Target, ShieldCheck, Zap
} from 'lucide-react';
import { Project, ProjectItem, ProjectTask, TeamMember } from '../types';

interface ProjectHubProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onUpdateProjects: (projects: Project[]) => void;
}

type TabType = 'overview' | 'tasks' | 'items' | 'team';

const ProjectHub: React.FC<ProjectHubProps> = ({ isOpen, onClose, projects, onUpdateProjects }) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(projects[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  if (!isOpen) return null;

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  const handleAddItem = (category: ProjectItem['category'] = 'hardware') => {
    if (!selectedProjectId) return;
    const newItem: ProjectItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: `New ${category.charAt(0).toUpperCase() + category.slice(1)} Node`,
      category,
      status: 'available'
    };
    const updatedProjects = projects.map(p => {
      if (p.id === selectedProjectId) {
        return { ...p, items: [...(p.items || []), newItem] };
      }
      return p;
    });
    onUpdateProjects(updatedProjects);
  };

  const toggleTask = (taskId: string) => {
    if (!selectedProjectId) return;
    const updatedProjects = projects.map(p => {
      if (p.id === selectedProjectId) {
        const updatedTasks = (p.tasks || []).map(t => 
          t.id === taskId ? { ...t, completed: !t.completed } : t
        );
        // Recalculate progress based on tasks if tasks exist
        const progress = Math.round((updatedTasks.filter(t => t.completed).length / updatedTasks.length) * 100) || p.progress;
        return { ...p, tasks: updatedTasks, progress };
      }
      return p;
    });
    onUpdateProjects(updatedProjects);
  };

  const handleAddTask = () => {
    if (!selectedProjectId) return;
    const newTask: ProjectTask = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'New Mission Objective',
      priority: 'medium',
      completed: false,
      dueDate: 'TBD'
    };
    const updatedProjects = projects.map(p => {
      if (p.id === selectedProjectId) {
        return { ...p, tasks: [...(p.tasks || []), newTask] };
      }
      return p;
    });
    onUpdateProjects(updatedProjects);
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-8 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-slate-50 w-full max-w-7xl h-full max-h-[95vh] rounded-[3.5rem] shadow-2xl flex flex-col overflow-hidden border border-white/50 animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-200 bg-white/80 backdrop-blur-xl flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-[1.5rem] shadow-xl shadow-blue-500/20 flex items-center justify-center">
              <Briefcase size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Project Hub v2.0</h2>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Global Operations Active</p>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-3 bg-slate-100 hover:bg-slate-900 hover:text-white rounded-2xl transition-all active:scale-90 text-slate-400"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar - Project List */}
          <div className="w-80 border-r border-slate-200 bg-white/40 overflow-y-auto p-6 space-y-4">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Find mission..." 
                className="w-full bg-slate-100/80 border border-slate-200 rounded-2xl py-2.5 pl-10 pr-4 text-sm text-slate-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-[0.2em] mb-4 flex items-center gap-2">
              <Target size={12} /> Live Repository
            </p>
            <div className="space-y-3">
              {projects.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).map(project => (
                <button
                  key={project.id}
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`w-full text-left p-5 rounded-3xl border transition-all relative overflow-hidden group ${
                    selectedProjectId === project.id 
                      ? 'bg-slate-900 border-slate-900 text-white shadow-2xl shadow-slate-900/20 scale-[1.02]' 
                      : 'bg-white border-slate-100 text-slate-600 hover:border-blue-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3 relative z-10">
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${
                      selectedProjectId === project.id ? 'bg-white/10 text-white' : 'bg-blue-50 text-blue-600'
                    }`}>
                      {project.status}
                    </span>
                    <div className={`w-3 h-3 rounded-full bg-${project.color}-500 shadow-sm shadow-${project.color}-500/50`}></div>
                  </div>
                  <h4 className="font-bold text-sm mb-4 relative z-10">{project.name}</h4>
                  <div className="w-full bg-slate-200/30 h-1.5 rounded-full overflow-hidden relative z-10">
                    <div 
                      className={`h-full transition-all duration-1000 ${selectedProjectId === project.id ? 'bg-blue-400' : 'bg-blue-600'}`} 
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 overflow-y-auto custom-dashboard-scrollbar bg-slate-50/30">
            {selectedProject ? (
              <div className="p-10 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Navigation Tabs */}
                <div className="flex items-center gap-2 bg-white p-1.5 rounded-3xl border border-slate-200 w-fit shadow-sm">
                  {[
                    { id: 'overview', label: 'Overview', icon: <LayoutGrid size={16} /> },
                    { id: 'tasks', label: 'Mission Tasks', icon: <ListTodo size={16} /> },
                    { id: 'items', label: 'Asset Nodes', icon: <Package size={16} /> },
                    { id: 'team', label: 'Personnel', icon: <Users2 size={16} /> }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as TabType)}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black transition-all ${
                        activeTab === tab.id 
                          ? 'bg-slate-900 text-white shadow-lg' 
                          : 'text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {tab.icon}
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                {activeTab === 'overview' && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                    {/* Project Overview Card */}
                    <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col lg:flex-row gap-10">
                      <div className="flex-1 space-y-6">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">{selectedProject.name}</h3>
                            <div className="flex flex-wrap gap-3">
                              <span className="flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-[10px] font-black uppercase tracking-wider border border-blue-100">
                                <ShieldCheck size={12} /> Secure Op
                              </span>
                              <span className="flex items-center gap-2 px-4 py-1.5 bg-slate-100 text-slate-600 rounded-full text-[10px] font-black uppercase tracking-wider border border-slate-200">
                                <Zap size={12} /> High Priority
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-6xl font-black text-slate-900 tabular-nums">{selectedProject.progress}%</span>
                            <p className="text-[11px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2">Overall Synced</p>
                          </div>
                        </div>
                        <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden border border-slate-200">
                          <div 
                            className={`h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-1000`} 
                            style={{ width: `${selectedProject.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm group hover:border-blue-400 transition-all">
                        <ListTodo className="text-blue-600 mb-3" />
                        <p className="text-2xl font-black text-slate-900">{(selectedProject.tasks || []).length}</p>
                        <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Active Tasks</p>
                      </div>
                      <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm group hover:border-purple-400 transition-all">
                        <Package className="text-purple-600 mb-3" />
                        <p className="text-2xl font-black text-slate-900">{(selectedProject.items || []).length}</p>
                        <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Asset Nodes</p>
                      </div>
                      <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm group hover:border-green-400 transition-all">
                        <Users2 className="text-green-600 mb-3" />
                        <p className="text-2xl font-black text-slate-900">{(selectedProject.team || []).length || 2}</p>
                        <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Active Personnel</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'tasks' && (
                  <div className="animate-in slide-in-from-bottom-4 duration-300 space-y-6">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xl font-black text-slate-900 flex items-center gap-3">
                        <ListTodo className="text-blue-600" /> Operational Objectives
                      </h4>
                      <button 
                        onClick={handleAddTask}
                        className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-black hover:bg-blue-600 transition-all active:scale-95 shadow-xl shadow-slate-900/10"
                      >
                        <Plus size={18} /> New Mission Task
                      </button>
                    </div>
                    <div className="grid gap-3">
                      {(selectedProject.tasks || []).length > 0 ? (
                        selectedProject.tasks?.map((task) => (
                          <div 
                            key={task.id} 
                            onClick={() => toggleTask(task.id)}
                            className={`group flex items-center justify-between p-6 rounded-[2rem] border transition-all cursor-pointer ${
                              task.completed 
                                ? 'bg-green-50/50 border-green-100 opacity-80' 
                                : 'bg-white border-slate-100 hover:border-blue-300 hover:shadow-lg'
                            }`}
                          >
                            <div className="flex items-center gap-5">
                              <div className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all ${
                                task.completed ? 'bg-green-600 border-green-600 text-white' : 'border-slate-200 text-transparent group-hover:border-blue-400'
                              }`}>
                                <CheckCircle2 size={16} />
                              </div>
                              <div>
                                <h5 className={`font-black text-sm ${task.completed ? 'text-green-800 line-through decoration-2' : 'text-slate-800'}`}>
                                  {task.title}
                                </h5>
                                <div className="flex items-center gap-4 mt-1">
                                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1">
                                    <Clock size={10} /> Due: {task.dueDate}
                                  </span>
                                  <span className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-1 ${
                                    task.priority === 'high' || task.priority === 'critical' ? 'text-red-500' : 'text-blue-500'
                                  }`}>
                                    • {task.priority} priority
                                  </span>
                                </div>
                              </div>
                            </div>
                            <button className="p-2 hover:bg-slate-100 rounded-xl text-slate-300">
                              <MoreVertical size={18} />
                            </button>
                          </div>
                        ))
                      ) : (
                        <div className="py-20 bg-white border-2 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center text-center opacity-60">
                          <ListTodo size={48} className="text-slate-300 mb-4" />
                          <h5 className="font-black text-slate-800">No Mission Objectives</h5>
                          <p className="text-xs text-slate-400 mt-1 uppercase font-bold tracking-widest">Deploy a task to start tracking mission progress</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'items' && (
                  <div className="animate-in slide-in-from-bottom-4 duration-300 space-y-8">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xl font-black text-slate-900 flex items-center gap-3">
                        <Package className="text-purple-600" /> Distributed Asset Nodes
                      </h4>
                      <div className="flex gap-2">
                        {['hardware', 'software', 'cloud', 'cybersecurity'].map(cat => (
                          <button 
                            key={cat}
                            onClick={() => handleAddItem(cat as any)}
                            className="px-4 py-2 bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm active:scale-95"
                          >
                            + {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {(selectedProject.items || []).map((item) => (
                        <div key={item.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 hover:border-blue-400 transition-all shadow-md group relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                             <MoreVertical size={16} className="text-slate-300" />
                          </div>
                          <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 bg-slate-50 rounded-[1.2rem] flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all duration-500">
                              <Package size={24} />
                            </div>
                            <div>
                              <h5 className="font-black text-slate-800 tracking-tight">{item.name}</h5>
                              <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{item.category}</p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between mt-auto">
                            <span className={`text-[9px] font-black px-3 py-1 rounded-full border ${
                              item.status === 'available' ? 'text-green-600 border-green-100 bg-green-50' :
                              item.status === 'in-use' ? 'text-blue-600 border-blue-100 bg-blue-50' :
                              item.status === 'maintenance' ? 'text-amber-600 border-amber-100 bg-amber-50' :
                              'text-red-600 border-red-100 bg-red-50'
                            }`}>
                              {item.status.toUpperCase()}
                            </span>
                            <div className="flex items-center gap-1">
                               <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
                               <span className="text-[9px] font-black text-blue-600 uppercase">Synced</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'team' && (
                  <div className="animate-in slide-in-from-bottom-4 duration-300 space-y-6">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xl font-black text-slate-900 flex items-center gap-3">
                        <Users2 className="text-green-600" /> Personnel Roster
                      </h4>
                      <button className="text-[10px] text-blue-600 font-black uppercase tracking-widest hover:underline">Deploy Personnel</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {(selectedProject.team || [
                        { id: '1', name: 'Altaf Hussain', role: 'Master Admin', avatar: 'https://i.pravatar.cc/150?u=a' },
                        { id: '2', name: 'Alex Rivera', role: 'Security Architect', avatar: 'https://i.pravatar.cc/150?u=b' }
                      ]).map(member => (
                        <div key={member.id} className="bg-white p-5 rounded-3xl border border-slate-100 flex items-center justify-between group hover:border-blue-200 transition-all shadow-sm">
                           <div className="flex items-center gap-4">
                              <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-slate-50 shadow-sm">
                                 <img src={member.avatar} className="w-full h-full object-cover" alt={member.name} />
                              </div>
                              <div>
                                 <h5 className="font-black text-slate-900 tracking-tight">{member.name}</h5>
                                 <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">{member.role}</p>
                              </div>
                           </div>
                           <button className="p-3 hover:bg-slate-50 rounded-2xl text-slate-300 hover:text-blue-600 transition-all">
                              <FileText size={18} />
                           </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-20">
                 <div className="w-24 h-24 bg-slate-100 rounded-[2rem] flex items-center justify-center text-slate-300 mb-8 animate-bounce duration-1000">
                    <Briefcase size={48} />
                 </div>
                 <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Mission Repository</h3>
                 <p className="text-slate-500 mt-4 max-w-sm font-medium leading-relaxed">Access the AHM_Group centralized project intelligence. Select a repository from the left to begin synchronization.</p>
                 <button className="mt-8 px-10 py-4 bg-slate-900 text-white rounded-[1.5rem] font-black text-sm hover:bg-blue-600 transition-all shadow-2xl">
                    INITIALIZE SCAN
                 </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectHub;
