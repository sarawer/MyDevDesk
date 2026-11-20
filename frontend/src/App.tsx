import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Calendar, 
  Code2, 
  FolderLock, 
  Terminal, 
  Settings, 
  Sparkles,
  Server,
  ShieldCheck,
  Clock,
  UserPlus
} from 'lucide-react';
import { useWindowStore } from './store/useWindowStore';
import { useAuthStore } from './store/useAuthStore';
import { WindowFrame } from './components/window/WindowFrame';
import { AuthWindow } from './components/apps/AuthWindow';

interface AppIconProps {
  icon: React.ReactNode;
  label: string;
  badge?: string;
  onClick?: () => void;
}

const DesktopIcon: React.FC<AppIconProps> = ({ icon, label, badge, onClick }) => (
  <button 
    onClick={onClick}
    className="group flex flex-col items-center justify-center p-3 w-24 h-24 rounded-xl hover:bg-white/10 active:bg-white/20 transition-all text-center"
  >
    <div className="relative p-3 rounded-2xl bg-slate-900/80 border border-slate-700/60 shadow-lg group-hover:scale-105 group-hover:border-sky-400/50 transition-all text-sky-400 group-hover:text-sky-300">
      {icon}
      {badge && (
        <span className="absolute -top-1 -right-1 px-1.5 py-0.2 text-[10px] font-bold bg-sky-500 text-slate-950 rounded-full">
          {badge}
        </span>
      )}
    </div>
    <span className="mt-2 text-xs font-medium text-slate-200 drop-shadow truncate w-full group-hover:text-white">
      {label}
    </span>
  </button>
);

export default function App() {
  const [time, setTime] = useState<string>('');
  const [backendStatus, setBackendStatus] = useState<'checking' | 'connected' | 'disconnected'>('checking');
  const { windows, openWindow } = useWindowStore();
  const initAuth = useAuthStore((state) => state.initAuth);

  useEffect(() => {
    void initAuth();
  }, [initAuth]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Check if Spring Boot backend is reachable
    fetch('/api/health')
      .then((res) => {
        if (res.ok) setBackendStatus('connected');
        else setBackendStatus('disconnected');
      })
      .catch(() => setBackendStatus('disconnected'));
  }, []);

  // Helper to get the right component for each window
  const renderWindowContent = (windowId: string) => {
    switch (windowId) {
      case 'auth':
        return <AuthWindow defaultMode="login" />;
      case 'register':
        return <AuthWindow defaultMode="register" />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-slate-500 text-sm">
            <p>🚧 Coming soon...</p>
          </div>
        );
    }
  };

  // Helper to get icon for each window
  const getWindowIcon = (windowId: string) => {
    switch (windowId) {
      case 'auth': return <ShieldCheck size={16} />;
      case 'register': return <UserPlus size={16} />;
      case 'notes': return <FileText size={16} />;
      case 'deadlines': return <Calendar size={16} />;
      case 'scratchpad': return <Code2 size={16} />;
      case 'vault': return <FolderLock size={16} />;
      case 'terminal': return <Terminal size={16} />;
      case 'settings': return <Settings size={16} />;
      default: return null;
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden flex flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100 font-sans">
      {/* Subtle Background Mesh Grid */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #38bdf8 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}
      />

      {/* Desktop Main Area */}
      <main className="flex-1 p-6 grid grid-flow-col auto-cols-max grid-rows-6 gap-3 z-10">
        <DesktopIcon icon={<FileText size={28} />} label="DevNotes" onClick={() => openWindow('notes')} />
        <DesktopIcon icon={<Calendar size={28} />} label="Deadlines" onClick={() => openWindow('deadlines')} />
        <DesktopIcon icon={<Code2 size={28} />} label="Scratchpad" badge="Monaco" onClick={() => openWindow('scratchpad')} />
        <DesktopIcon icon={<FolderLock size={28} />} label="Cloud Vault" onClick={() => openWindow('vault')} />
        <DesktopIcon icon={<Terminal size={28} />} label="Terminal" onClick={() => openWindow('terminal')} />
        <DesktopIcon icon={<Settings size={28} />} label="Settings" onClick={() => openWindow('settings')} />
        <DesktopIcon icon={<UserPlus size={28} />} label="Register" onClick={() => openWindow('register')} />
        <DesktopIcon icon={<ShieldCheck size={28} />} label="Sign In" onClick={() => openWindow('auth')} />
      </main>

      {/* Render all open windows */}
      {Object.values(windows).map((win) => (
        <WindowFrame key={win.id} window={win} icon={getWindowIcon(win.id)}>
          {renderWindowContent(win.id)}
        </WindowFrame>
      ))}

      {/* Floating System Architecture Card (Phase 1 Status) */}
      <section className="absolute top-8 right-8 w-96 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-2xl shadow-2xl p-5 z-20">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <h2 className="font-semibold text-sm tracking-wide text-slate-100">MyDevDesk — Phase 1 Active</h2>
          </div>
          <span className="text-[11px] px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-400 border border-sky-500/20 font-mono">
            v0.1.0-alpha
          </span>
        </div>

        <div className="mt-4 space-y-3 text-xs text-slate-300">
          <p className="leading-relaxed">
            Personal cloud computing and productivity hub tailored for CSE students and developers.
          </p>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Server size={14} className="text-sky-400" /> Backend Core
              </span>
              <span className="font-mono text-emerald-400">Java 21 / Spring Boot 3</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck size={14} className="text-purple-400" /> Security
              </span>
              <span className="font-mono text-purple-300">Spring Security + JPA</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Sparkles size={14} className="text-amber-400" /> AI Microservice
              </span>
              <span className="font-mono text-amber-300">FastAPI (Phase 6)</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400">
            <span>Backend link status:</span>
            <span className={`font-mono font-medium ${backendStatus === 'connected' ? 'text-emerald-400' : 'text-amber-400'}`}>
              {backendStatus === 'connected' ? '● Connected (8080)' : '○ Standalone / Ready'}
            </span>
          </div>
        </div>
      </section>

      {/* Desktop Taskbar */}
      <footer className="h-12 bg-slate-900/80 backdrop-blur-xl border-t border-slate-800/80 px-4 flex items-center justify-between z-30 select-none">
        {/* Start / Launcher */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 active:bg-sky-500/30 text-sky-400 border border-sky-500/30 transition-all font-semibold text-xs tracking-wider">
            <span className="w-2 h-2 rounded-full bg-sky-400"></span>
            MYDEVDESK
          </button>

          <span className="text-[11px] text-slate-400 px-2 py-0.5 rounded bg-slate-800/60 border border-slate-700/50">
            Guest Mode: In-Memory
          </span>
        </div>

        {/* System Tray */}
        <div className="flex items-center gap-4 text-xs text-slate-300">
          <div className="flex items-center gap-1.5 font-mono text-slate-200">
            <Clock size={14} className="text-sky-400" />
            <span>{time || '--:--'}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
