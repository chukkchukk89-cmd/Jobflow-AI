
import React from 'react';
import { LayoutDashboard, Search, ListTodo, UserCircle, Cpu, BrainCircuit } from 'lucide-react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  onChangeView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView }) => {
  const menuItems = [
    { id: View.AUTOPILOT, label: 'Auto-Pilot Engine', icon: Cpu },
    { id: View.TRACKER, label: 'Job Tracker', icon: ListTodo },
    { id: View.INSIGHTS, label: 'Insights & Learning', icon: BrainCircuit },
    { id: View.PROFILE, label: 'My Profile', icon: UserCircle },
  ];

  return (
    <div className="w-20 lg:w-64 h-screen bg-surface border-r border-zinc-800 flex flex-col sticky top-0">
      <div className="p-6 flex items-center justify-center lg:justify-start gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
          <Search className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold text-white hidden lg:block tracking-tight">JobFlow</span>
      </div>

      <nav className="flex-1 mt-8 px-2 lg:px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-zinc-800/80 text-white shadow-lg shadow-primary/10 border border-zinc-700'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-primary' : ''}`} />
              <span className="hidden lg:block font-medium">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary hidden lg:block animate-pulse" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-800 hidden lg:block">
        <div className="bg-zinc-900/50 rounded-lg p-3 text-xs text-zinc-500 border border-zinc-800">
          <p className="font-medium text-zinc-400 mb-1">System Status</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Gemini 2.5 Flash Active
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
