
import React, { useState, useEffect, useRef } from 'react';
import { 
  Layout, 
  Cpu, 
  Layers, 
  Terminal, 
  Settings, 
  Plus, 
  Zap, 
  Copy, 
  Check, 
  Smartphone,
  ChevronRight,
  MessageSquare,
  Wrench,
  Image as ImageIcon,
  FileJson,
  Download,
  RefreshCw,
  Rocket,
  Apple,
  Key,
  ShieldCheck,
  ExternalLink,
  Wifi,
  Cast,
  X,
  QrCode,
  Video,
  Monitor,
  Lock,
  Loader2,
  Signal,
  Eye,
  Send,
  History,
  Activity
} from 'lucide-react';
import { AppView, GeneratedCode, ProjectState } from './types';
import { generateComponent, getArchitectureAdvice, debugCode, generateAppIcon } from './services/geminiService';

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: any, 
  label: string, 
  active: boolean, 
  onClick: () => void 
}) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
      active 
        ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.2)]' 
        : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
    }`}
  >
    <Icon size={18} />
    <span className="font-medium text-sm">{label}</span>
  </button>
);

const PhoneSimulator = ({ isConnected, generatedCode }: { isConnected: boolean, generatedCode: GeneratedCode | null }) => {
  return (
    <div className="relative mx-auto border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl overflow-hidden">
      <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
      <div className="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
      
      <div className="rounded-[2rem] overflow-hidden w-full h-full bg-slate-950 flex flex-col relative">
        <div className="h-6 flex justify-between items-center px-6 pt-2 z-20">
          <span className="text-[10px] font-bold text-white">9:41</span>
          <div className="flex space-x-1 items-center">
            <Wifi size={10} className="text-white" />
            <div className="w-4 h-2 rounded-sm border border-white/50 flex items-center p-[1px]">
               <div className="bg-white h-full w-[80%] rounded-[1px]"></div>
            </div>
          </div>
        </div>

        {!isConnected ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
            <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center">
              <Cast size={32} className="text-slate-700" />
            </div>
            <div>
              <p className="text-white text-sm font-bold">Simulator Offline</p>
              <p className="text-slate-500 text-[11px] mt-1">Connect your dev client to see the live preview of generated code.</p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col animate-in fade-in duration-700">
            {generatedCode ? (
              <div className="p-4 space-y-4">
                <div className="bg-blue-600/20 border border-blue-500/30 p-3 rounded-xl">
                  <p className="text-[10px] text-blue-400 font-mono">Rendering: {generatedCode.filename}</p>
                </div>
                <div className="space-y-3">
                  <div className="h-10 w-full bg-slate-900 rounded-lg animate-pulse"></div>
                  <div className="h-24 w-full bg-slate-900 rounded-lg animate-pulse"></div>
                  <div className="flex space-x-2">
                    <div className="h-10 flex-1 bg-slate-900 rounded-lg animate-pulse"></div>
                    <div className="h-10 flex-1 bg-slate-900 rounded-lg animate-pulse"></div>
                  </div>
                </div>
                <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800 mt-10">
                   <p className="text-[11px] text-slate-400 italic">"Gemini is projecting the UI components to this simulator frame..."</p>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg mb-4">
                  <Zap className="text-white" size={24} />
                </div>
                <p className="text-white font-bold text-sm">Waiting for code...</p>
                <p className="text-slate-500 text-[10px] mt-1">Generate a component to see it appear here.</p>
              </div>
            )}
          </div>
        )}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full"></div>
      </div>
    </div>
  );
};

const ConnectionModal = ({ isOpen, onClose, onConnect }: { isOpen: boolean, onClose: () => void, onConnect: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h3 className="text-xl font-bold text-white">Connect Device</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-8 flex flex-col items-center text-center space-y-6">
          <div className="bg-white p-4 rounded-2xl shadow-2xl shadow-blue-500/20">
            <QrCode size={180} className="text-slate-950" />
          </div>
          <div className="space-y-2">
            <p className="font-bold text-slate-200">Scan with Expo Go</p>
            <p className="text-sm text-slate-500">Ensure your phone is on the same Wi-Fi network as this computer.</p>
          </div>
          <div className="w-full space-y-3">
            <button 
              onClick={() => { onConnect(); onClose(); }}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition-all"
            >
              Verify Connection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const RemoteLiveView = ({ project, isConnected, onConnect }: any) => {
  const [password, setPassword] = useState('');
  const [ssid, setSsid] = useState('Akbarov-Network-5G');
  const [connecting, setConnecting] = useState(false);
  const [internalConnected, setInternalConnected] = useState(isConnected);
  const [threadInput, setThreadInput] = useState('');
  const [threadEntries, setThreadEntries] = useState<{id: string, text: string, time: string}[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const threadEndRef = useRef<HTMLDivElement>(null);

  const handleConnect = () => {
    if (!password) return;
    setConnecting(true);
    setTimeout(() => {
      setConnecting(false);
      setInternalConnected(true);
      onConnect();
      startCamera();
    }, 2500);
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access denied", err);
    }
  };

  const addThreadEntry = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!threadInput.trim()) return;
    
    const newEntry = {
      id: Date.now().toString(),
      text: threadInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    
    setThreadEntries(prev => [...prev, newEntry]);
    setThreadInput('');
  };

  useEffect(() => {
    if (isConnected) {
      setInternalConnected(true);
      startCamera();
    }
  }, [isConnected]);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [threadEntries]);

  return (
    <div className="h-full flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-hidden">
      <div className="flex justify-between items-end">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-white mb-2">Monitor Station</h2>
          <p className="text-slate-400">Secure Wi-Fi link to <span className="text-blue-400">{project.name}</span> active device.</p>
        </div>
        {internalConnected && (
           <div className="flex items-center space-x-6">
             <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Signal Strength</span>
                <div className="flex space-x-0.5 mt-1">
                   {[1,2,3,4].map(i => <div key={i} className={`w-1 h-3 rounded-full ${i <= 4 ? 'bg-blue-500' : 'bg-slate-800'}`}></div>)}
                </div>
             </div>
             <button 
              onClick={() => {
                setInternalConnected(false);
                if (videoRef.current?.srcObject) {
                  (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
                }
              }}
              className="px-4 py-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg border border-red-500/20 transition-all text-xs font-bold"
             >
              Terminate
             </button>
           </div>
        )}
      </div>

      {!internalConnected ? (
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-2xl">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-400">
                <Wifi size={24} />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">Network Discovery</h3>
                <p className="text-xs text-slate-500">Find and link your phone over local Wi-Fi.</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Network SSID</label>
                <div className="flex items-center space-x-2 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3">
                  <Wifi size={14} className="text-slate-600" />
                  <input 
                    type="text" 
                    value={ssid} 
                    onChange={e => setSsid(e.target.value)}
                    className="bg-transparent border-none text-slate-300 outline-none w-full text-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Security Password</label>
                <div className="flex items-center space-x-2 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3">
                  <Lock size={14} className="text-slate-600" />
                  <input 
                    type="password" 
                    placeholder="WPA2 Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="bg-transparent border-none text-slate-300 outline-none w-full text-sm"
                  />
                </div>
              </div>
              <button 
                disabled={connecting || !password}
                onClick={handleConnect}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white py-4 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 shadow-lg shadow-blue-600/20"
              >
                {connecting ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Signal size={18} />
                )}
                <span>{connecting ? 'Discovering Devices...' : 'Initialize Link'}</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
          {/* Thread Panel */}
          <div className="lg:col-span-5 flex flex-col bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
              <div className="flex items-center space-x-3">
                <History size={18} className="text-blue-400" />
                <h3 className="font-bold text-sm text-slate-200">Session Thread</h3>
              </div>
              <div className="flex items-center space-x-2">
                <Activity size={14} className="text-emerald-500" />
                <span className="text-[10px] text-emerald-500 font-mono">RECORDING</span>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-xs custom-scrollbar">
              {threadEntries.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-2 opacity-50">
                  <MessageSquare size={32} strokeWidth={1} />
                  <p>No log entries for this session.</p>
                </div>
              ) : (
                threadEntries.map(entry => (
                  <div key={entry.id} className="group flex flex-col space-y-1 animate-in slide-in-from-left-2 duration-200">
                    <div className="flex justify-between items-center opacity-40 group-hover:opacity-100 transition-opacity">
                      <span className="text-[10px] text-blue-400">[{entry.time}] LOG_ENTRY</span>
                      <span className="text-[9px] text-slate-700">ID: {entry.id.slice(-4)}</span>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded-lg border-l-2 border-blue-500 text-slate-300 leading-relaxed">
                      {entry.text}
                    </div>
                  </div>
                ))
              )}
              <div ref={threadEndRef} />
            </div>

            <form onSubmit={addThreadEntry} className="p-4 bg-slate-900 border-t border-slate-800">
              <div className="relative">
                <textarea 
                  rows={2}
                  value={threadInput}
                  onChange={e => setThreadInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      addThreadEntry();
                    }
                  }}
                  placeholder="Record a thought or system observation..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none pr-12"
                />
                <button 
                  type="submit"
                  className="absolute right-3 bottom-3 p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all shadow-lg"
                >
                  <Send size={16} />
                </button>
              </div>
              <p className="text-[9px] text-slate-600 mt-2 px-1">Press Enter to log entry. Thread is synced locally.</p>
            </form>
          </div>

          {/* Monitors Panel */}
          <div className="lg:col-span-7 grid grid-rows-2 gap-6 overflow-hidden">
            {/* Camera View */}
            <div className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden relative flex flex-col">
              <div className="absolute top-4 left-4 z-10 flex items-center space-x-3">
                 <div className="px-3 py-1 bg-slate-900/80 backdrop-blur-md rounded-full border border-slate-800 flex items-center space-x-2">
                   <Video size={12} className="text-red-500" />
                   <span className="text-[10px] font-bold text-white tracking-widest uppercase">Cam_01_Feed</span>
                 </div>
                 <div className="px-2 py-1 bg-emerald-500/20 rounded-md text-[10px] text-emerald-400 font-bold border border-emerald-500/20">
                   1080p_60FPS
                 </div>
              </div>
              <div className="flex-1 relative group">
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  className="w-full h-full object-cover scale-x-[-1] opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 pointer-events-none border-4 border-blue-500/10 group-hover:border-blue-500/30 transition-all"></div>
                {/* Visual Overlays */}
                <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-blue-500/40 m-4 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-blue-500/40 m-4 pointer-events-none"></div>
              </div>
              <div className="p-3 bg-slate-900/50 border-t border-slate-800 flex justify-between items-center px-6">
                <div className="flex items-center space-x-4">
                   <div className="flex items-center space-x-1">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      <span className="text-[9px] text-slate-400 font-mono">AUTOFOCUS_ACTIVE</span>
                   </div>
                   <div className="flex items-center space-x-1">
                      <div className="w-1.5 h-1.5 bg-slate-700 rounded-full"></div>
                      <span className="text-[9px] text-slate-400 font-mono">NIGHT_VISION_OFF</span>
                   </div>
                </div>
                <div className="text-[9px] text-slate-600 font-mono">TIMESTAMP: {new Date().toISOString()}</div>
              </div>
            </div>

            {/* Screen View */}
            <div className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden relative flex flex-col group">
              <div className="absolute top-4 left-4 z-10">
                 <div className="px-3 py-1 bg-slate-900/80 backdrop-blur-md rounded-full border border-slate-800 flex items-center space-x-2">
                   <Monitor size={12} className="text-blue-400" />
                   <span className="text-[10px] font-bold text-white tracking-widest uppercase">Mobile_Screen_Mirror</span>
                 </div>
              </div>
              <div className="flex-1 flex items-center justify-center relative overflow-hidden bg-slate-950">
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,118,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none opacity-20"></div>
                 <div className="relative">
                    <Smartphone size={80} strokeWidth={1} className="text-slate-900 fill-slate-900/50" />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <ShieldCheck size={32} className="text-blue-500/20 animate-pulse" />
                    </div>
                 </div>
                 <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white font-bold text-sm tracking-widest">E2EE STREAM ACTIVE</p>
                    <p className="text-[10px] text-slate-400 mt-2">Displaying raw framebuffer data from Alisher's Device</p>
                 </div>
              </div>
              <div className="p-3 bg-slate-900/50 border-t border-slate-800 flex justify-between items-center px-6">
                 <div className="flex space-x-4">
                    <span className="text-[9px] text-slate-400 font-mono">PROTOCOL: WEBRTC_TCP</span>
                    <span className="text-[9px] text-slate-400 font-mono">ENCRYPTION: AES-256-GCM</span>
                 </div>
                 <div className="flex items-center space-x-2">
                    <span className="text-[9px] text-blue-400 font-bold uppercase">Ready to debug</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [project, setProject] = useState<ProjectState>({
    name: "Alisher App",
    slug: "alisher-app",
    scheme: "Akbarov-team",
    description: "A revolutionary mobile experience by Akbarov Team",
    features: ["Authentication", "Real-time Chat", "Map Integration"],
    techStack: ["Expo", "TypeScript", "Tailwind", "Supabase"]
  });
  
  const [loading, setLoading] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<GeneratedCode | null>(null);
  const [archAdvice, setArchAdvice] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [appIcon, setAppIcon] = useState<string | null>(null);
  const [simulatorVisible, setSimulatorVisible] = useState(true);
  const [isSimulatorConnected, setIsSimulatorConnected] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleGenerate = async (prompt: string) => {
    setLoading(true);
    try {
      const result = await generateComponent(prompt);
      setGeneratedCode(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchArchAdvice = async () => {
    setLoading(true);
    try {
      const advice = await getArchitectureAdvice(project.name, project.features);
      setArchAdvice(advice);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateIcon = async () => {
    setLoading(true);
    try {
      const iconUrl = await generateAppIcon(project.name);
      setAppIcon(iconUrl);
    } catch (error) {
      console.error("Icon generation failed", error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      <ConnectionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onConnect={() => setIsSimulatorConnected(true)} 
      />

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col p-4 z-20">
        <div className="flex items-center space-x-3 mb-10 px-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/40">
            <Zap className="text-white fill-white" size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">ExpoForge AI</h1>
        </div>

        <nav className="flex-1 space-y-2">
          <SidebarItem 
            icon={Layout} 
            label="Dashboard" 
            active={currentView === AppView.DASHBOARD} 
            onClick={() => setCurrentView(AppView.DASHBOARD)} 
          />
          <SidebarItem 
            icon={Plus} 
            label="Component Builder" 
            active={currentView === AppView.BUILDER} 
            onClick={() => setCurrentView(AppView.BUILDER)} 
          />
          <SidebarItem 
            icon={Layers} 
            label="Architecture Lab" 
            active={currentView === AppView.ARCHITECTURE} 
            onClick={() => setCurrentView(AppView.ARCHITECTURE)} 
          />
          <SidebarItem 
            icon={ImageIcon} 
            label="Assets & Icon" 
            active={currentView === AppView.ASSETS} 
            onClick={() => setCurrentView(AppView.ASSETS)} 
          />
          <SidebarItem 
            icon={FileJson} 
            label="App Config" 
            active={currentView === AppView.CONFIG} 
            onClick={() => setCurrentView(AppView.CONFIG)} 
          />
          <SidebarItem 
            icon={Eye} 
            label="Monitor Station" 
            active={currentView === AppView.REMOTE_LIVE} 
            onClick={() => setCurrentView(AppView.REMOTE_LIVE)} 
          />
          <SidebarItem 
            icon={Rocket} 
            label="TestFlight Wizard" 
            active={currentView === AppView.TESTFLIGHT} 
            onClick={() => setCurrentView(AppView.TESTFLIGHT)} 
          />
          <SidebarItem 
            icon={Terminal} 
            label="Debugger" 
            active={currentView === AppView.DEBUGGER} 
            onClick={() => setCurrentView(AppView.DEBUGGER)} 
          />
        </nav>

        <div className="mt-auto pt-4 border-t border-slate-800 space-y-2">
          <SidebarItem 
            icon={Settings} 
            label="Settings" 
            active={currentView === AppView.SETTINGS} 
            onClick={() => setCurrentView(AppView.SETTINGS)} 
          />
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <span>Projects</span>
            <ChevronRight size={14} />
            <span className="text-slate-200 font-medium">{project.name}</span>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className={`flex items-center space-x-2 text-xs px-3 py-1.5 rounded-full border transition-all ${isSimulatorConnected ? 'bg-emerald-600/10 text-emerald-400 border-emerald-500/20' : 'bg-slate-800 text-slate-300 border-slate-700'}`}
            >
              <Smartphone size={14} />
              <span>{isSimulatorConnected ? 'Simulator Connected' : 'Connect Simulator'}</span>
            </button>
            <button 
              onClick={() => setSimulatorVisible(!simulatorVisible)}
              className={`p-2 rounded-lg border transition-all ${simulatorVisible ? 'bg-blue-600/20 text-blue-400 border-blue-500/20' : 'bg-slate-800 text-slate-400 border-slate-700'}`}
            >
              <Cast size={18} />
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden">
              {appIcon ? <img src={appIcon} className="w-full h-full object-cover" /> : <span className="text-xs font-bold text-blue-400">EF</span>}
            </div>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          <main className={`flex-1 overflow-y-auto bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 transition-all duration-300 p-8`}>
            <div className="max-w-6xl mx-auto h-full">
              {currentView === AppView.DASHBOARD && (
                <DashboardView project={project} setProject={setProject} setCurrentView={setCurrentView} appIcon={appIcon} onConnect={() => setIsModalOpen(true)} isConnected={isSimulatorConnected} />
              )}
              {currentView === AppView.BUILDER && (
                <BuilderView 
                  loading={loading} 
                  onGenerate={handleGenerate} 
                  generatedCode={generatedCode} 
                  onCopy={copyToClipboard}
                  copied={copied}
                />
              )}
              {currentView === AppView.ARCHITECTURE && (
                <ArchitectureView 
                  project={project} 
                  onFetchAdvice={fetchArchAdvice} 
                  advice={archAdvice} 
                  loading={loading}
                />
              )}
              {currentView === AppView.ASSETS && (
                <AssetsView 
                  appIcon={appIcon} 
                  loading={loading} 
                  onGenerateIcon={handleGenerateIcon} 
                  projectName={project.name}
                />
              )}
              {currentView === AppView.CONFIG && (
                <ConfigView project={project} onCopy={copyToClipboard} copied={copied} />
              )}
              {currentView === AppView.TESTFLIGHT && (
                <TestFlightView project={project} onCopy={copyToClipboard} copied={copied} />
              )}
              {currentView === AppView.REMOTE_LIVE && (
                <RemoteLiveView project={project} isConnected={isSimulatorConnected} onConnect={() => setIsSimulatorConnected(true)} />
              )}
              {currentView === AppView.DEBUGGER && (
                <DebuggerView loading={loading} />
              )}
            </div>
          </main>

          {/* Simulator Panel */}
          {simulatorVisible && (
            <aside className="w-[380px] border-l border-slate-800 bg-slate-900/50 flex flex-col items-center justify-center animate-in slide-in-from-right duration-300 overflow-y-auto">
              <div className="py-8 w-full flex flex-col items-center space-y-6">
                <div className="flex items-center space-x-2 text-xs font-medium text-slate-500 uppercase tracking-widest">
                  <div className={`w-2 h-2 rounded-full ${isSimulatorConnected ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`}></div>
                  <span>{isSimulatorConnected ? 'Real-time Preview' : 'No Connection'}</span>
                </div>
                <PhoneSimulator isConnected={isSimulatorConnected} generatedCode={generatedCode} />
                <div className="px-8 text-center space-y-2">
                  <h4 className="text-sm font-bold text-slate-200">Interactive Preview</h4>
                  <p className="text-xs text-slate-500">Live reflection of your components as you build them. Use Expo Go for physical testing.</p>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};

const DashboardView = ({ project, setCurrentView, appIcon, onConnect, isConnected }: any) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Project Overview</h2>
          <p className="text-slate-400">Managing project <span className="text-blue-400 font-semibold">{project.name}</span> by Akbarov Team.</p>
        </div>
        <button 
          onClick={() => setCurrentView(AppView.ARCHITECTURE)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg font-medium transition-all flex items-center space-x-2"
        >
          <Cpu size={18} />
          <span>Optimize Architecture</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-colors flex flex-col">
          <div className="flex items-center space-x-3 mb-4 text-blue-400">
            <ImageIcon size={20} />
            <h3 className="font-semibold">App Identity</h3>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-slate-800 rounded-xl border border-slate-700 flex items-center justify-center overflow-hidden">
               {appIcon ? <img src={appIcon} className="w-full h-full object-cover" /> : <ImageIcon className="text-slate-600" size={24} />}
            </div>
            <div>
               <p className="text-sm font-medium text-slate-200">{project.name}</p>
               <p className="text-xs text-slate-500">Slug: {project.slug}</p>
            </div>
          </div>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-colors">
          <div className="flex items-center space-x-3 mb-4 text-emerald-400">
            <Layers size={20} />
            <h3 className="font-semibold">Core Features</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.features.map((feature: string) => (
              <span key={feature} className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded-full border border-slate-700">
                {feature}
              </span>
            ))}
          </div>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-colors">
          <div className="flex items-center space-x-3 mb-4 text-orange-400">
            <MessageSquare size={20} />
            <h3 className="font-semibold">Team Scheme</h3>
          </div>
          <div className="flex flex-col space-y-1">
             <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">App Scheme</span>
             <code className="text-sm text-orange-200 bg-orange-900/20 px-2 py-1 rounded w-fit">{project.scheme}://</code>
          </div>
        </div>
      </div>

      {!isConnected ? (
        <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-12 border-dashed flex flex-col items-center justify-center text-center space-y-4">
          <div className="p-4 bg-slate-800/50 rounded-full text-slate-400">
            <Smartphone size={40} strokeWidth={1.5} />
          </div>
          <div className="max-w-md">
            <h3 className="text-xl font-semibold mb-2">No Active Connection</h3>
            <p className="text-slate-500 text-sm mb-6">Connect your mobile device to see your components in high-fidelity on a real simulator frame.</p>
            <button 
              onClick={onConnect}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-medium transition-all flex items-center space-x-2 mx-auto"
            >
              <Cast size={18} />
              <span>Connect Simulator</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-emerald-600/5 border border-emerald-500/20 rounded-2xl p-8 flex items-center justify-between">
           <div className="flex items-center space-x-6">
              <div className="p-3 bg-emerald-600/20 rounded-xl text-emerald-400">
                <Smartphone size={28} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">iPhone 15 Pro Connected</h3>
                <p className="text-sm text-slate-500">Ready for live component rendering and testing.</p>
              </div>
           </div>
           <div className="flex items-center space-x-2 text-emerald-500 text-sm font-medium">
             <Wifi size={16} />
             <span>Active Session</span>
           </div>
        </div>
      )}
    </div>
  );
};

const BuilderView = ({ loading, onGenerate, generatedCode, onCopy, copied }: any) => {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) onGenerate(prompt);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-bold text-white mb-2">Component Builder</h2>
        <p className="text-slate-400">Describe a React Native component and let Gemini generate production-ready code for you.</p>
      </div>

      <form onSubmit={handleSubmit} className="flex space-x-3">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. A sleek glassmorphism login screen with Apple and Google sign in buttons..."
          className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-200"
        />
        <button
          disabled={loading}
          type="submit"
          className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white px-6 rounded-xl font-medium transition-all flex items-center space-x-2"
        >
          {loading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/20 border-t-white" />
          ) : (
            <>
              <Zap size={18} />
              <span>Generate</span>
            </>
          )}
        </button>
      </form>

      {generatedCode && (
        <div className="grid grid-cols-1 gap-6 mt-8">
          <div className="flex flex-col h-full">
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-[500px]">
              <div className="bg-slate-800/50 px-4 py-2 flex items-center justify-between border-b border-slate-700">
                <span className="text-xs font-mono text-slate-400">{generatedCode.filename}</span>
                <button 
                  onClick={() => onCopy(generatedCode.code)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                </button>
              </div>
              <pre className="flex-1 p-4 overflow-auto text-sm font-mono text-blue-300 leading-relaxed">
                <code>{generatedCode.code}</code>
              </pre>
            </div>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-3 flex items-center space-x-2">
              <Terminal size={18} className="text-blue-400" />
              <span>Explanation</span>
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">
              {generatedCode.explanation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const ArchitectureView = ({ project, onFetchAdvice, advice, loading }: any) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-start">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-white mb-2">Architecture Lab</h2>
          <p className="text-slate-400">Design a scalable file structure and state management pattern for your Expo Router project.</p>
        </div>
        <button 
          onClick={onFetchAdvice}
          disabled={loading}
          className="bg-slate-800 hover:bg-slate-700 text-white px-5 py-2.5 rounded-lg border border-slate-700 flex items-center space-x-2 disabled:opacity-50"
        >
          {loading ? <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/20 border-t-white" /> : <Layers size={18} />}
          <span>Refresh Analysis</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <div className="">
          {advice ? (
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl prose prose-invert max-w-none">
              <div className="whitespace-pre-wrap text-slate-300 font-sans leading-relaxed">
                {advice}
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/30 border border-slate-800 border-dashed p-12 rounded-2xl flex flex-col items-center justify-center text-center">
              <Layers size={48} className="text-slate-700 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Architecture Plan Yet</h3>
              <p className="text-slate-500 mb-6">Click the button above to have Gemini analyze your features and propose a best-practice architecture.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const AssetsView = ({ appIcon, loading, onGenerateIcon, projectName }: any) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold text-white mb-2">Asset Management</h2>
        <p className="text-slate-400">Manage icons and splash screens. Generate production-ready assets with Gemini Flash Image.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl flex flex-col items-center space-y-6">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-1">App Icon</h3>
            <p className="text-sm text-slate-500">assets/icon.png</p>
          </div>
          
          <div className="relative group">
            <div className="w-48 h-48 bg-slate-800 rounded-[40px] border border-slate-700 flex items-center justify-center overflow-hidden shadow-2xl shadow-blue-500/10 transition-transform group-hover:scale-[1.02]">
              {appIcon ? (
                <img src={appIcon} className="w-full h-full object-cover" />
              ) : (
                <ImageIcon size={64} className="text-slate-700" />
              )}
            </div>
            {loading && (
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center rounded-[40px]">
                <RefreshCw size={32} className="text-blue-400 animate-spin" />
              </div>
            )}
          </div>

          <div className="flex space-x-3 w-full max-w-xs">
            <button 
              onClick={onGenerateIcon}
              disabled={loading}
              className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 text-white py-2.5 rounded-xl font-medium transition-all flex items-center justify-center space-x-2"
            >
              <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
              <span>{appIcon ? 'Regenerate' : 'Generate Icon'}</span>
            </button>
            {appIcon && (
              <a 
                href={appIcon} 
                download="icon.png"
                className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 transition-all"
              >
                <Download size={18} />
              </a>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <h4 className="font-semibold mb-3 flex items-center space-x-2">
              <ImageIcon size={18} className="text-blue-400" />
              <span>Splash Screen Config</span>
            </h4>
            <div className="space-y-4">
              <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <p className="text-xs text-slate-500 uppercase font-bold mb-2 tracking-wider">Background Color</p>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 rounded bg-[#020617] border border-slate-600"></div>
                  <span className="text-sm font-mono text-slate-300">#020617</span>
                </div>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <p className="text-xs text-slate-500 uppercase font-bold mb-2 tracking-wider">Resize Mode</p>
                <span className="text-sm text-slate-300">Contain</span>
              </div>
            </div>
          </div>
          
          <div className="bg-amber-600/10 border border-amber-500/20 p-6 rounded-2xl">
             <h4 className="font-semibold text-amber-400 mb-2">Requirements</h4>
             <ul className="text-xs text-slate-400 space-y-2 list-disc list-inside">
               <li>Square image (1024x1024px recommended)</li>
               <li>No transparency for primary app icon</li>
               <li>Valid .png format</li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const TestFlightView = ({ project, onCopy }: any) => {
  const steps = [
    {
      title: "Open Terminal in Cursor",
      icon: Terminal,
      color: "text-blue-400",
      description: "Click Terminal button or use Ctrl + ` and run the deployment utility.",
      command: "bash bunx testflight"
    },
    {
      title: "Account Setup",
      icon: Layout,
      color: "text-emerald-400",
      description: "Install required packages and ensure you have an active EAS account at expo.dev.",
      links: [{ name: "Create EAS Account", url: "https://expo.dev" }]
    },
    {
      title: "iOS Configuration",
      icon: Apple,
      color: "text-slate-200",
      description: "Set your bundle identifier and encryption preferences. Sign in to your Apple Developer account.",
      detail: `Current ID: com.akbarovteam.alisherapp`
    },
    {
      title: "Certificate Generation",
      icon: Key,
      color: "text-orange-400",
      description: "Generate Apple distribution certificates and App Store Connect keys automatically."
    },
    {
      title: "Automatic Build & Submit",
      icon: Rocket,
      color: "text-purple-400",
      description: "EAS will build the app (5-20 min) and automatically submit it to TestFlight."
    },
    {
      title: "Monitor Status",
      icon: ShieldCheck,
      color: "text-emerald-500",
      description: "Check progress in the EAS dashboard and verify submission in App Store Connect.",
      links: [
        { name: "EAS Dashboard", url: "https://expo.dev/projects" },
        { name: "App Store Connect", url: "https://appstoreconnect.apple.com" }
      ]
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold text-white mb-2">TestFlight Wizard</h2>
        <p className="text-slate-400">Step-by-step guide to deploying <span className="text-blue-400 font-semibold">{project.name}</span> to the App Store.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {steps.map((step, idx) => (
          <div key={idx} className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex flex-col hover:border-slate-700 transition-colors">
            <div className={`w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center mb-4 ${step.color}`}>
              <step.icon size={20} />
            </div>
            <h3 className="font-bold text-white mb-2">{step.title}</h3>
            <p className="text-sm text-slate-400 flex-1 leading-relaxed mb-4">{step.description}</p>
            
            {step.command && (
              <button 
                onClick={() => onCopy(step.command)}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 py-2 rounded-lg border border-slate-700 text-xs font-mono flex items-center justify-center space-x-2 transition-all"
              >
                <Copy size={12} />
                <span>{step.command}</span>
              </button>
            )}

            {step.links && (
              <div className="space-y-2">
                {step.links.map(link => (
                  <a 
                    key={link.name} 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 text-xs font-medium"
                  >
                    <span>{link.name}</span>
                    <ExternalLink size={12} />
                  </a>
                ))}
              </div>
            )}

            {step.detail && (
              <div className="px-3 py-1.5 bg-slate-800/50 rounded-md border border-slate-700/50 text-[10px] font-mono text-slate-500">
                {step.detail}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const ConfigView = ({ project, onCopy, copied }: any) => {
  const configJson = `{
  "expo": {
    "name": "${project.name}",
    "slug": "${project.slug}",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "scheme": "${project.scheme}",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/icon.png",
      "resizeMode": "contain",
      "backgroundColor": "#020617"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.akbarovteam.alisherapp"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/icon.png",
        "backgroundColor": "#020617"
      },
      "package": "com.akbarovteam.alisherapp"
    }
  }
}`;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold text-white mb-2">App Configuration</h2>
        <p className="text-slate-400">Configure your <code>app.json</code> file for Expo build systems.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-[600px]">
        <div className="bg-slate-800/50 px-6 py-4 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileJson size={18} className="text-blue-400" />
            <span className="font-mono text-sm text-slate-200">app.json</span>
          </div>
          <button 
            onClick={() => onCopy(configJson)}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700 text-xs flex items-center space-x-2 transition-all"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            <span>{copied ? 'Copied' : 'Copy Config'}</span>
          </button>
        </div>
        <pre className="flex-1 p-6 overflow-auto font-mono text-sm text-blue-300/90 leading-relaxed bg-slate-950/50">
          <code>{configJson}</code>
        </pre>
      </div>
    </div>
  );
};

const DebuggerView = ({ loading }: { loading: boolean }) => {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [solution, setSolution] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const handleDebug = async () => {
    if (!code || !error) return;
    setIsBusy(true);
    try {
      const result = await debugCode(code, error);
      setSolution(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold text-white mb-2">AI Debugger</h2>
        <p className="text-slate-400">Paste your buggy React Native code and the error message to get an instant fix.</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Buggy Code Snippet</label>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-64 bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/50"
              placeholder="Paste component code here..."
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Error Message</label>
            <input
              type="text"
              value={error}
              onChange={(e) => setError(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/50"
              placeholder="Paste terminal error or red box message..."
            />
          </div>
          <button
            onClick={handleDebug}
            disabled={isBusy || !code || !error}
            className="w-full bg-red-600 hover:bg-red-500 disabled:bg-slate-800 disabled:text-slate-600 text-white py-3 rounded-xl font-bold transition-all flex items-center justify-center space-x-2"
          >
            {isBusy ? <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/20 border-t-white" /> : <Terminal size={20} />}
            <span>Analyze & Fix</span>
          </button>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-[500px]">
          <div className="bg-slate-800/50 px-6 py-4 border-b border-slate-700 flex items-center space-x-3">
            <Check size={18} className="text-emerald-500" />
            <span className="font-semibold text-sm">Suggested Fix</span>
          </div>
          <div className="flex-1 p-6 overflow-auto">
            {solution ? (
              <div className="whitespace-pre-wrap font-mono text-sm text-emerald-400/90 leading-relaxed">
                {solution}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-600 space-y-3">
                <Wrench size={40} strokeWidth={1} />
                <p className="text-sm">Submit your code and error to see the AI's diagnosis here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
