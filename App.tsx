
// Fix: Use namespace imports for React and Router to solve JSX.IntrinsicElements and missing member errors
import * as React from 'react';
import { useState, useEffect, useRef } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Job, LocationData, PipeCoordinate } from './types';
import { getLocations, saveJob } from './utils/storage';
import { detectPipes } from './services/geminiService';
import { 
  ArrowRight, 
  Camera, 
  Check, 
  ChevronLeft, 
  Home as HomeIcon, 
  Loader2, 
  LogOut, 
  MapPin, 
  Plus, 
  ScanLine, 
  Trash2, 
  User,
  Info,
  Calendar,
  Maximize2,
  ZoomIn,
  RotateCcw,
  RotateCw,
  X,
  Edit3,
  Eye
} from 'lucide-react';

// Fix: Destructure Router components from the namespace with type casting to bypass missing type definitions
const { HashRouter, Routes, Route, useNavigate, useLocation } = ReactRouterDOM as any;

// --- Components ---

const Button: React.FC<{ 
  onClick?: () => void; 
  children: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  className?: string;
  disabled?: boolean;
}> = ({ onClick, children, variant = 'primary', className = '', disabled = false }) => {
  const baseStyle = "px-6 py-3 rounded-2xl font-semibold transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 shadow-sm relative overflow-hidden";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-500/20",
    secondary: "bg-indigo-100 text-indigo-700 hover:bg-indigo-200",
    outline: "border-2 border-slate-200 text-slate-700 hover:bg-slate-50",
    danger: "bg-red-50 text-red-600 hover:bg-red-100",
    ghost: "bg-transparent text-slate-600 hover:bg-slate-100 shadow-none px-4"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

// Partner Logo Component
const PartnerLogo: React.FC<{ light?: boolean }> = ({ light = false }) => (
  <div className="flex flex-col items-end pointer-events-auto">
    <span className={`text-[8px] uppercase font-bold tracking-widest mb-1 ${light ? 'text-white/40' : 'text-slate-400'}`}>Used by</span>
    <a href="https://technopipelineservices.com/" target="_blank" rel="noopener noreferrer" className="block active:scale-95 transition-transform">
      <img 
        src="https://technopipelineservices.com/wp-content/uploads/2023/01/technopipeline.png" 
        className={`h-5 object-contain ${light ? 'brightness-0 invert opacity-80' : 'opacity-90'}`} 
        alt="Techno Pipeline Services" 
      />
    </a>
  </div>
);

// --- Pages ---

const Onboarding = () => {
  const navigate = useNavigate();
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="h-screen flex flex-col items-center justify-center bg-slate-950 text-white p-8 relative overflow-hidden"
    >
      <div className="absolute top-8 right-8 z-20">
        <PartnerLogo light />
      </div>

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-500 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 -right-20 w-80 h-80 bg-purple-500 rounded-full blur-[100px]" />
      </div>

      <div className="z-10 w-full max-w-md flex flex-col items-center text-center space-y-10">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-32 h-32 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-blue-500/20 mb-4"
        >
          <ScanLine size={64} className="text-white" strokeWidth={1.5} />
        </motion.div>
        
        <div className="space-y-4">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400"
          >
            PipeCount AR
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-slate-400 text-lg leading-relaxed max-w-xs mx-auto"
          >
            Precision AI pipe counting for industrial logistics. Capture, verify, and report in seconds.
          </motion.p>
        </div>

        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full pt-8"
        >
          <Button onClick={() => navigate('/login')} className="w-full py-5 text-lg rounded-3xl shadow-blue-900/50">
            Get Started <ArrowRight size={22} />
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
};

const Login = () => {
  const navigate = useNavigate();
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -50 }}
      className="h-screen flex flex-col bg-white p-8"
    >
      <div className="flex justify-end">
        <PartnerLogo />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center space-y-10">
        <div className="space-y-3 text-center">
          <h2 className="text-3xl font-bold text-slate-900">Welcome Back</h2>
          <p className="text-slate-500">Sign in to access your projects</p>
        </div>
        
        <button 
          onClick={() => navigate('/home')}
          className="w-full max-sm flex items-center justify-center gap-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold py-4 px-6 rounded-2xl shadow-lg shadow-slate-200/50 transition-all active:scale-95 group"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-6 h-6 grayscale group-hover:grayscale-0 transition-all" />
          <span>Continue with Google</span>
        </button>
      </div>
      <p className="text-center text-xs text-slate-400 font-medium">Version 1.0.0 • PipeCount Inc.</p>
    </motion.div>
  );
};

const Home = () => {
  const navigate = useNavigate();
  const [locations, setLocations] = useState<LocationData[]>([]);

  useEffect(() => {
    setLocations(getLocations());
  }, []);

  const handleDeleteJob = (locationId: string, jobId: string) => {
    if (window.confirm("Are you sure you want to delete this job image?")) {
      const updated = locations.map(loc => {
        if (loc.id === locationId) {
          return { ...loc, jobs: loc.jobs.filter(j => j.id !== jobId) };
        }
        return loc;
      });
      setLocations(updated);
      localStorage.setItem('pipecount_data', JSON.stringify(updated));
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="min-h-screen bg-slate-50 pb-28"
    >
      <header className="bg-white px-6 pt-14 pb-4 sticky top-0 z-20 shadow-[0_4px_20px_-12px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Locations</h1>
            <p className="text-slate-500 text-sm">Active jobs & sites</p>
          </div>
          <PartnerLogo />
        </div>
        
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {['All Sites', 'Pending', 'Completed', 'Archived'].map((label, i) => (
            <button key={label} className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${i === 0 ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>
              {label}
            </button>
          ))}
        </div>
      </header>

      <div className="p-6 space-y-8">
        {locations.map((loc, i) => (
          <motion.div key={loc.id} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.1 }} className="space-y-4">
            <div className="flex justify-between items-center px-1">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg leading-tight">{loc.name}</h3>
                  <p className="text-xs text-slate-500">{loc.address}</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/camera?locationId=${loc.id}`)}
                className="aspect-[4/3] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border-2 border-dashed border-blue-200 flex flex-col items-center justify-center gap-3 text-blue-600 cursor-pointer shadow-inner"
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <Plus size={24} />
                </div>
                <span className="text-sm font-semibold">New Count</span>
              </motion.div>

              {loc.jobs.map(job => (
                <motion.div key={job.id} whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 relative group flex flex-col">
                  <div className="aspect-video bg-slate-100 relative overflow-hidden">
                     <img 
                       src={job.thumbnailUrl || job.feedbackImageUrl || job.imageUrl} 
                       alt="Pipe Stack" 
                       className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                       loading="lazy"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                     <div className="absolute bottom-2 right-2 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-lg border border-white/20">
                       CNT: {job.verifiedCount}
                     </div>
                     <button 
                       onClick={(e) => { e.stopPropagation(); handleDeleteJob(loc.id, job.id); }}
                       className="absolute top-2 right-2 p-1.5 bg-black/40 backdrop-blur-md text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                     >
                       <X size={12} />
                     </button>
                  </div>
                  <div className="p-3 flex flex-col justify-between flex-1">
                    <div className="flex items-center gap-1.5 text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-1">
                      <Calendar size={10} />
                      {new Date(job.timestamp).toLocaleDateString()}
                    </div>
                    <p className="text-xs font-semibold text-slate-700 truncate">{job.userName}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-200 px-6 py-4 pb-8 flex justify-between items-center z-30 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)]">
        <button className="flex flex-col items-center gap-1.5 text-blue-600 w-16">
          <HomeIcon size={24} strokeWidth={2.5} />
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <div className="relative -top-8">
           <motion.button 
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             onClick={() => navigate('/camera')}
             className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-white shadow-2xl shadow-slate-900/40 border-4 border-slate-50"
           >
             <Camera size={28} />
           </motion.button>
        </div>
        <button onClick={() => navigate('/')} className="flex flex-col items-center gap-1.5 text-slate-400 hover:text-slate-600 w-16 transition-colors">
          <LogOut size={24} strokeWidth={2} />
          <span className="text-[10px] font-medium">Logout</span>
        </button>
      </nav>
    </motion.div>
  );
};

const CameraCapture = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const locationId = new URLSearchParams(location.search).get('locationId') || 'loc-1';
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } } });
        setStream(mediaStream);
        if (videoRef.current) videoRef.current.srcObject = mediaStream;
      } catch (err) {
        console.error("Camera error:", err);
        alert("Unable to access camera. Please check permissions.");
      }
    };
    startCamera();
    return () => { if (stream) stream.getTracks().forEach(track => track.stop()); };
  }, []);

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageUrl = canvas.toDataURL('image/jpeg', 0.9);
        navigate('/analysis', { state: { imageUrl, locationId } });
      }
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-screen bg-black relative overflow-hidden flex flex-col">
      <div className="absolute top-0 left-0 right-0 p-6 pt-12 z-20 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
        <button onClick={() => navigate(-1)} className="text-white p-3 bg-white/10 rounded-full backdrop-blur-md hover:bg-white/20 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <div className="flex flex-col items-end">
          <PartnerLogo light />
        </div>
      </div>
      <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
        <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
        <canvas ref={canvasRef} className="hidden" />
        <div className="absolute inset-0 pointer-events-none">
           <div className="absolute top-1/4 left-8 w-16 h-16 border-t-4 border-l-4 border-white/30 rounded-tl-3xl" />
           <div className="absolute top-1/4 right-8 w-16 h-16 border-t-4 border-r-4 border-white/30 rounded-tr-3xl" />
           <div className="absolute bottom-1/4 left-8 w-16 h-16 border-b-4 border-l-4 border-white/30 rounded-bl-3xl" />
           <div className="absolute bottom-1/4 right-8 w-16 h-16 border-b-4 border-r-4 border-white/30 rounded-br-3xl" />
        </div>
      </div>
      <div className="h-40 bg-black/90 backdrop-blur-sm flex items-center justify-center pb-8 relative z-20">
        <button onClick={takePhoto} className="w-24 h-24 rounded-full border-[6px] border-white/30 flex items-center justify-center relative group transition-all active:scale-95 active:border-white/50">
          <div className="w-20 h-20 bg-white rounded-full transition-transform duration-200 group-active:scale-90 shadow-[0_0_20px_rgba(255,255,255,0.3)]" />
        </button>
      </div>
    </motion.div>
  );
};

const Analysis = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { imageUrl: string, locationId: string } | null;
  
  const [analyzing, setAnalyzing] = useState(true);
  const [isEditMode, setIsEditMode] = useState(false);
  const [pipes, setPipes] = useState<PipeCoordinate[]>([]);
  const [count, setCount] = useState(0);
  const imageRef = useRef<HTMLImageElement>(null);
  
  // History for Undo/Redo
  const [history, setHistory] = useState<PipeCoordinate[][]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Zoom & Pan State
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
  const gestureRef = useRef({
    startX: 0, startY: 0, startDist: 0, startScale: 1,
    startTransformX: 0, startTransformY: 0, isPanning: false, isPinching: false
  });
  
  useEffect(() => {
    if (!state?.imageUrl) { navigate('/home'); return; }
    
    const runAnalysis = async () => {
      const result = await detectPipes(state.imageUrl);
      setPipes(result.pipes);
      setCount(result.count);
      setHistory([result.pipes]);
      setHistoryIndex(0);
      setAnalyzing(false);
    };
    runAnalysis();
  }, [state, navigate]);

  const pushHistory = (newPipes: PipeCoordinate[]) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newPipes);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setPipes(newPipes);
    setCount(newPipes.length);
  };

  const undo = () => {
    if (historyIndex > 0) {
      const prev = history[historyIndex - 1];
      setHistoryIndex(historyIndex - 1);
      setPipes(prev);
      setCount(prev.length);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      const next = history[historyIndex + 1];
      setHistoryIndex(historyIndex + 1);
      setPipes(next);
      setCount(next.length);
    }
  };

  const togglePipe = (index: number) => {
    if (!isEditMode) return;
    const newPipes = [...pipes];
    newPipes.splice(index, 1);
    pushHistory(newPipes);
  };

  const addPipe = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isEditMode) return;
    if (gestureRef.current.isPanning || gestureRef.current.isPinching) return;
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    if (x >= 0 && x <= 1 && y >= 0 && y <= 1) {
      pushHistory([...pipes, { x, y, id: crypto.randomUUID() }]);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      gestureRef.current.isPinching = true;
      gestureRef.current.startDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      gestureRef.current.startScale = transform.scale;
    } else if (e.touches.length === 1) {
      gestureRef.current.isPanning = false;
      gestureRef.current.startX = e.touches[0].clientX;
      gestureRef.current.startY = e.touches[0].clientY;
      gestureRef.current.startTransformX = transform.x;
      gestureRef.current.startTransformY = transform.y;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (gestureRef.current.isPinching && e.touches.length === 2) {
      const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      const scaleChange = dist / gestureRef.current.startDist;
      setTransform(prev => ({ ...prev, scale: Math.min(Math.max(1, gestureRef.current.startScale * scaleChange), 5) }));
    } else if (e.touches.length === 1) {
      const dx = e.touches[0].clientX - gestureRef.current.startX;
      const dy = e.touches[0].clientY - gestureRef.current.startY;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) gestureRef.current.isPanning = true;
      if (gestureRef.current.isPanning && transform.scale > 1) {
         setTransform(prev => ({ ...prev, x: gestureRef.current.startTransformX + dx, y: gestureRef.current.startTransformY + dy }));
      }
    }
  };

  const handleTouchEnd = () => {
    gestureRef.current.isPinching = false;
    setTimeout(() => { gestureRef.current.isPanning = false; }, 100);
  };
  
  const resetZoom = () => setTransform({ x: 0, y: 0, scale: 1 });

  const generateFeedbackImage = async (): Promise<string | null> => {
    if (!imageRef.current) return null;
    const canvas = document.createElement('canvas');
    const img = imageRef.current;
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    const pipeColor = '#00E676';
    const strokeWidth = Math.max(3, canvas.width * 0.005);
    const radius = Math.max(15, canvas.width * 0.02);
    ctx.lineWidth = strokeWidth;
    ctx.strokeStyle = pipeColor;
    ctx.fillStyle = 'rgba(0, 230, 118, 0.25)';
    pipes.forEach(pipe => {
      const px = pipe.x * canvas.width;
      const py = pipe.y * canvas.height;
      ctx.beginPath(); ctx.arc(px, py, radius, 0, 2 * Math.PI); ctx.stroke(); ctx.fill();
      ctx.beginPath(); ctx.arc(px, py, strokeWidth, 0, 2 * Math.PI); ctx.fillStyle = pipeColor; ctx.fill();
      ctx.fillStyle = 'rgba(0, 230, 118, 0.25)'; 
    });
    ctx.font = `bold ${Math.max(24, canvas.width * 0.04)}px Inter, sans-serif`;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillText(`Count: ${count}`, 40, canvas.height - 40);
    return canvas.toDataURL('image/jpeg', 0.9);
  };

  const handleSave = async () => {
    if (!state) return;
    const feedbackUrl = await generateFeedbackImage();
    const newJob: Job = {
      id: `job-${Date.now()}`,
      locationName: state.locationId, 
      timestamp: Date.now(),
      userName: 'Current User',
      imageUrl: state.imageUrl,
      feedbackImageUrl: feedbackUrl || state.imageUrl,
      detectedCount: count,
      verifiedCount: count,
      pipes: pipes,
      status: 'completed'
    };
    saveJob(state.locationId, newJob);
    navigate('/home');
  };

  if (analyzing) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/10 animate-pulse" />
        <div className="z-10 flex flex-col items-center space-y-6">
          <Loader2 size={64} className="animate-spin text-blue-500" />
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight">AI Processing</h2>
            <p className="text-slate-400 mt-2 text-sm uppercase tracking-widest">Detecting Cross-Sections</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-slate-950">
      <div className="px-6 py-4 pt-10 flex justify-between items-start bg-slate-900/80 backdrop-blur-md border-b border-white/5 z-20 sticky top-0">
         <div className="flex items-center gap-2">
           <button onClick={() => navigate('/home')} className="text-white/80 p-2 hover:bg-white/10 rounded-full transition-colors">
              <ChevronLeft />
           </button>
           <div className="flex flex-col">
              <h1 className="text-white font-bold text-sm">Verification</h1>
              <p className="text-[10px] text-green-400 font-medium tracking-tight">AUTO-COUNT SUCCESS</p>
           </div>
         </div>
         
         <div className="flex flex-col items-end gap-3">
           <PartnerLogo light />
           <div className="flex items-center gap-2">
             <button 
               onClick={undo} 
               disabled={historyIndex <= 0 || !isEditMode}
               className="p-2 bg-white/10 text-white rounded-lg disabled:opacity-30 active:scale-95 transition-all"
             >
               <RotateCcw size={18} />
             </button>
             <button 
               onClick={redo} 
               disabled={historyIndex >= history.length - 1 || !isEditMode}
               className="p-2 bg-white/10 text-white rounded-lg disabled:opacity-30 active:scale-95 transition-all"
             >
               <RotateCw size={18} />
             </button>
           </div>
         </div>
      </div>

      {/* Edit Mode Toggle Banner */}
      <div className="bg-slate-800/50 backdrop-blur flex items-center justify-between px-6 py-2 border-b border-white/5 z-20">
         <div className="flex items-center gap-2">
           {isEditMode ? <Edit3 size={14} className="text-blue-400" /> : <Eye size={14} className="text-slate-400" />}
           <span className={`text-[10px] font-bold uppercase tracking-widest ${isEditMode ? 'text-blue-400' : 'text-slate-400'}`}>
             {isEditMode ? 'Feedback Mode Active' : 'View Mode'}
           </span>
         </div>
         <button 
           onClick={() => setIsEditMode(!isEditMode)}
           className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none ${isEditMode ? 'bg-blue-600' : 'bg-slate-700'}`}
         >
           <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${isEditMode ? 'translate-x-6' : 'translate-x-1'}`} />
         </button>
      </div>

      <div className="flex-1 bg-black/50 overflow-hidden relative flex items-center justify-center">
         {/* Instruction Overlay */}
         <AnimatePresence>
           {isEditMode && (
             <motion.div 
               initial={{ opacity: 0, y: -10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0 }}
               className="absolute top-4 bg-blue-600/90 backdrop-blur-md rounded-full px-4 py-1.5 pointer-events-none border border-white/10 flex items-center gap-2 z-30 shadow-xl"
             >
               <Plus size={14} className="text-white" />
               <p className="text-[10px] text-white font-bold uppercase tracking-wider">Tap anywhere to add markers</p>
             </motion.div>
           )}
         </AnimatePresence>

         <div className="w-full h-full flex items-center justify-center touch-none" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
             <div className="relative shadow-2xl transition-transform duration-75 ease-linear will-change-transform" style={{ transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`, display: 'flex', maxHeight: '100%', maxWidth: '100%' }}>
                <img ref={imageRef} src={state?.imageUrl} className="block h-auto w-auto max-h-[70vh] max-w-full select-none object-contain" alt="Analysis Target" crossOrigin="anonymous" draggable={false} />
                <div className={`absolute inset-0 cursor-crosshair z-10 touch-none ${isEditMode ? 'pointer-events-auto' : 'pointer-events-none'}`} onClick={addPipe}>
                  <AnimatePresence>
                    {pipes.map((pipe, idx) => (
                      <motion.button
                        key={pipe.id} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className={`absolute w-12 h-12 -ml-6 -mt-6 flex items-center justify-center z-20 focus:outline-none group ${!isEditMode && 'pointer-events-none'}`}
                        style={{ left: `${pipe.x * 100}%`, top: `${pipe.y * 100}%` }}
                        onClick={(e) => { e.stopPropagation(); if (!gestureRef.current.isPanning && isEditMode) togglePipe(idx); }}
                      >
                        <div className={`absolute inset-0 rounded-full border border-green-400/30 opacity-75 ${isEditMode ? 'animate-ping' : ''}`} />
                        <div className={`w-6 h-6 rounded-full border-2 border-green-400 bg-green-500/30 shadow-[0_0_12px_rgba(74,222,128,0.6)] transition-all duration-200 flex items-center justify-center ${isEditMode ? 'group-hover:bg-red-500/40 group-hover:border-red-400' : ''}`}>
                           <div className={`w-1.5 h-1.5 bg-green-300 rounded-full ${isEditMode ? 'group-hover:bg-red-200' : ''}`} />
                        </div>
                      </motion.button>
                    ))}
                  </AnimatePresence>
                </div>
             </div>
         </div>
         {transform.scale > 1.1 && (
             <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} onClick={resetZoom} className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-slate-800/90 backdrop-blur text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg flex items-center gap-2 border border-slate-700 z-30">
                <Maximize2 size={14} /> Reset View
             </motion.button>
         )}
      </div>

      <div className="bg-slate-900 border-t border-white/5 p-6 pb-8 safe-area-bottom z-20">
         <div className="flex items-center justify-between mb-4 px-1">
            <div className="text-slate-400 text-sm font-medium uppercase tracking-widest text-[10px] font-bold">Verified Count</div>
            <div className="text-4xl font-bold text-white tabular-nums tracking-tight">{count}</div>
         </div>
         <div className="grid grid-cols-4 gap-4">
           <Button variant="secondary" className="col-span-1 !bg-slate-800 !text-slate-300 hover:!bg-slate-700" onClick={() => navigate('/home')}>
             <Trash2 size={20} />
           </Button>
           <Button onClick={handleSave} className="col-span-3 !bg-blue-600 hover:!bg-blue-500 !text-white !shadow-blue-500/20">
             <Check size={20} /> Save & Finalize
           </Button>
         </div>
      </div>
    </div>
  );
};

// --- Router Wrapper ---

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode='wait'>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/camera" element={<CameraCapture />} />
        <Route path="/analysis" element={<Analysis />} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <HashRouter>
      <AnimatedRoutes />
    </HashRouter>
  );
}
