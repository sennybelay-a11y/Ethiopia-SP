import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, 
  Globe, 
  Users, 
  TrendingUp, 
  Eye, 
  BookOpen, 
  Video, 
  MessageSquare, 
  Search, 
  Download, 
  Play, 
  Circle, 
  Send,
  Cpu,
  Menu,
  X,
  ChevronRight,
  FileText,
  Mic,
  Square
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { format } from 'date-fns';
import { cn } from './lib/utils';
import { getStrategicAnalysis } from './services/ai';

// --- Types ---
interface Comment {
  id: number;
  section: string;
  user_name: string;
  content: string;
  created_at: string;
}

interface Publication {
  id: number;
  title: string;
  author: string;
  category: string;
  description: string;
  pdf_url: string;
  created_at: string;
}

// --- Components ---

const Navbar = ({ activeSection, setActiveSection }: { activeSection: string, setActiveSection: (s: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = [
    { id: 'home', label: 'Overview', icon: Globe },
    { id: 'diplomacy', label: 'Diplomacy', icon: Globe },
    { id: 'politics', label: 'Politics', icon: Shield },
    { id: 'society', label: 'Society', icon: Users },
    { id: 'economics', label: 'Economics', icon: TrendingUp },
    { id: 'intelligence', label: 'Intelligence', icon: Eye },
    { id: 'media', label: 'Media Center', icon: Video },
    { id: 'publications', label: 'Publications', icon: BookOpen },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center bg-ethiopia-green rounded-full">
              <div className="w-4 h-4 bg-ethiopia-yellow rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-ethiopia-red rounded-full" />
              </div>
            </div>
            <span className="font-display font-bold text-xl tracking-tight">ETHIOPIA <span className="text-zinc-500 font-light">STRATEGIC</span></span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={cn(
                    "nav-link px-3 py-2 rounded-md transition-all",
                    activeSection === item.id ? "text-white bg-white/10" : "hover:bg-white/5"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-zinc-400 hover:text-white">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setActiveSection(item.id); setIsOpen(false); }}
                  className={cn(
                    "block w-full text-left px-3 py-2 rounded-md text-base font-medium",
                    activeSection === item.id ? "text-white bg-white/10" : "text-zinc-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={18} />
                    {item.label}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const CommentSection = ({ section }: { section: string }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [userName, setUserName] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchComments = async () => {
    try {
      const res = await fetch(`/api/comments/${section}`);
      const data = await res.json();
      setComments(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [section]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !content) return;
    setIsSubmitting(true);
    try {
      await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ section, user_name: userName, content }),
      });
      setUserName('');
      setContent('');
      fetchComments();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-12 space-y-6">
      <h3 className="text-xl font-display font-bold flex items-center gap-2">
        <MessageSquare size={20} className="text-ethiopia-blue" />
        Strategic Discourse
      </h3>
      
      <form onSubmit={handleSubmit} className="glass p-6 rounded-2xl space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Your Name / Organization"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-ethiopia-blue/50"
          />
        </div>
        <textarea
          placeholder="Share your strategic insight..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 h-24 focus:outline-none focus:ring-2 focus:ring-ethiopia-blue/50"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-ethiopia-blue hover:bg-ethiopia-blue/80 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          <Send size={18} />
          Post Comment
        </button>
      </form>

      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="glass p-4 rounded-xl border-l-4 border-ethiopia-blue">
            <div className="flex justify-between items-start mb-2">
              <span className="font-bold text-zinc-200">{comment.user_name}</span>
              <span className="text-xs text-zinc-500">{format(new Date(comment.created_at), 'MMM d, yyyy HH:mm')}</span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">{comment.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const AIAnalyst = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!query) return;
    setIsLoading(true);
    setResponse('');
    try {
      const result = await getStrategicAnalysis(query);
      setResponse(result || 'Analysis unavailable.');
    } catch (err) {
      setResponse('Error connecting to strategic intelligence network.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass p-8 rounded-3xl border-t-4 border-ethiopia-yellow">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-ethiopia-yellow/20 rounded-xl">
          <Cpu className="text-ethiopia-yellow" />
        </div>
        <div>
          <h2 className="text-2xl font-display font-bold">Strategic AI Analyst</h2>
          <p className="text-zinc-500 text-sm">Powered by Gemini Intelligence</p>
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Ask about regional diplomacy, economic trends, or political stability..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ethiopia-yellow/50"
        />
        <button
          onClick={handleAnalyze}
          disabled={isLoading}
          className="bg-ethiopia-yellow text-zinc-950 px-6 py-3 rounded-xl font-bold hover:bg-ethiopia-yellow/90 transition-all disabled:opacity-50"
        >
          {isLoading ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>

      {response && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="prose prose-invert max-w-none bg-black/40 p-6 rounded-2xl border border-white/5"
        >
          <Markdown>{response}</Markdown>
        </motion.div>
      )}
    </div>
  );
};

const MediaCenter = () => {
  const [isLive, setIsLive] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [recordedChunks, setRecordedChunks] = useState<Blob[]>([]);
  const [recordedVideoUrl, setRecordedVideoUrl] = useState<string | null>(null);

  const startStream = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsLive(true);
      }
    } catch (err) {
      alert("Camera access denied or unavailable.");
    }
  };

  const stopStream = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsLive(false);
    }
  };

  const startRecording = () => {
    if (!videoRef.current?.srcObject) return;
    const stream = videoRef.current.srcObject as MediaStream;
    const recorder = new MediaRecorder(stream);
    mediaRecorderRef.current = recorder;
    setRecordedChunks([]);
    
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        setRecordedChunks(prev => [...prev, e.data]);
      }
    };

    recorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      setRecordedVideoUrl(url);
    };

    recorder.start();
    setIsRecording(true);
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="relative aspect-video bg-black rounded-3xl overflow-hidden border border-white/10 group">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-cover"
            />
            {!isLive && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/80">
                <Video size={64} className="text-zinc-700 mb-4" />
                <button
                  onClick={startStream}
                  className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-zinc-200 transition-all flex items-center gap-2"
                >
                  <Play size={20} fill="black" />
                  Initialize Broadcast
                </button>
              </div>
            )}
            {isLive && (
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                <Circle size={8} fill="white" />
                LIVE
              </div>
            )}
          </div>
          
          <div className="flex flex-wrap gap-4">
            {isLive ? (
              <>
                <button
                  onClick={stopStream}
                  className="bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-2 rounded-xl transition-all"
                >
                  Stop Stream
                </button>
                {!isRecording ? (
                  <button
                    onClick={startRecording}
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-xl transition-all flex items-center gap-2"
                  >
                    <Mic size={18} />
                    Start Recording
                  </button>
                ) : (
                  <button
                    onClick={stopRecording}
                    className="bg-zinc-100 text-zinc-950 hover:bg-white px-6 py-2 rounded-xl transition-all flex items-center gap-2"
                  >
                    <Square size={18} fill="black" />
                    Stop Recording
                  </button>
                )}
              </>
            ) : null}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass p-6 rounded-3xl">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Eye size={18} className="text-ethiopia-green" />
              Recent Recordings
            </h3>
            <div className="space-y-4">
              {recordedVideoUrl ? (
                <div className="space-y-2">
                  <video src={recordedVideoUrl} controls className="w-full rounded-xl border border-white/10" />
                  <a
                    href={recordedVideoUrl}
                    download="strategic_briefing.webm"
                    className="block text-center text-xs text-zinc-400 hover:text-white underline"
                  >
                    Download Briefing
                  </a>
                </div>
              ) : (
                <p className="text-zinc-500 text-sm italic">No recent recordings in this session.</p>
              )}
            </div>
          </div>

          <div className="glass p-6 rounded-3xl">
            <h3 className="text-lg font-bold mb-4">Live Stream Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Viewers</span>
                <span className="font-mono">1,242</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Uptime</span>
                <span className="font-mono">00:42:15</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Bitrate</span>
                <span className="font-mono">4.2 Mbps</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <CommentSection section="media" />
    </div>
  );
};

const PublicationCenter = () => {
  const [pubs, setPubs] = useState<Publication[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/publications')
      .then(res => res.json())
      .then(setPubs);
  }, []);

  const filteredPubs = pubs.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold">Strategic Library</h2>
          <p className="text-zinc-500">Official publications, research papers, and policy documents.</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input
            type="text"
            placeholder="Search publications..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-ethiopia-green/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPubs.map((pub) => (
          <motion.div
            key={pub.id}
            layout
            className="section-card flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="px-2 py-1 bg-ethiopia-green/20 text-ethiopia-green text-[10px] font-bold uppercase tracking-widest rounded">
                  {pub.category}
                </span>
                <FileText size={20} className="text-zinc-600" />
              </div>
              <h3 className="text-xl font-bold mb-2 leading-tight">{pub.title}</h3>
              <p className="text-zinc-500 text-sm mb-4 line-clamp-3">{pub.description}</p>
              <div className="text-xs text-zinc-600 mb-6">
                By {pub.author} • {format(new Date(pub.created_at), 'MMM yyyy')}
              </div>
            </div>
            <a
              href={pub.pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all text-sm font-bold"
            >
              <Download size={16} />
              Download PDF
            </a>
          </motion.div>
        ))}
      </div>

      <CommentSection section="publications" />
    </div>
  );
};

const SectionView = ({ title, subtitle, icon: Icon, sectionId, children }: { title: string, subtitle: string, icon: any, sectionId: string, children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-8"
  >
    <div className="flex items-center gap-4">
      <div className="p-4 bg-white/5 rounded-2xl">
        <Icon size={32} className="text-ethiopia-blue" />
      </div>
      <div>
        <h1 className="text-4xl font-display font-bold tracking-tight">{title}</h1>
        <p className="text-zinc-500 text-lg">{subtitle}</p>
      </div>
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        {children}
      </div>
      <div className="space-y-8">
        <AIAnalyst />
        <div className="glass p-6 rounded-3xl">
          <h3 className="text-lg font-bold mb-4">Regional Indicators</h3>
          <div className="space-y-4">
            {[
              { label: 'Diplomatic Stability', value: 78, color: 'bg-ethiopia-green' },
              { label: 'Economic Growth', value: 6.2, color: 'bg-ethiopia-yellow', suffix: '%' },
              { label: 'Social Cohesion', value: 65, color: 'bg-ethiopia-red' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-zinc-500 uppercase tracking-tighter">{stat.label}</span>
                  <span className="font-mono">{stat.value}{stat.suffix}</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full rounded-full", stat.color)} 
                    style={{ width: `${stat.value}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    <CommentSection section={sectionId} />
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen pb-20">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <AnimatePresence mode="wait">
          {activeSection === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              <div className="relative rounded-3xl overflow-hidden h-[500px] flex items-center px-12">
                <img 
                  src="https://picsum.photos/seed/ethiopia/1920/1080?blur=2" 
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
                <div className="relative z-10 max-w-2xl">
                  <span className="text-ethiopia-yellow font-mono text-sm tracking-[0.3em] uppercase mb-4 block">National Strategic Intelligence</span>
                  <h1 className="text-6xl font-display font-bold leading-tight mb-6">
                    The Pulse of <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-ethiopia-green via-ethiopia-yellow to-ethiopia-red">
                      Ethiopian Strategy
                    </span>
                  </h1>
                  <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                    A unified platform for high-level analysis of diplomacy, politics, society, and economics in the Horn of Africa.
                  </p>
                  <div className="flex gap-4">
                    <button onClick={() => setActiveSection('intelligence')} className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-zinc-200 transition-all">
                      Access Intelligence
                    </button>
                    <button onClick={() => setActiveSection('media')} className="glass px-8 py-3 rounded-xl font-bold hover:bg-white/10 transition-all">
                      Watch Live
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Diplomacy', desc: 'Regional cooperation and international relations analysis.', icon: Globe, id: 'diplomacy' },
                  { title: 'Politics', desc: 'Internal governance, policy shifts, and legislative updates.', icon: Shield, id: 'politics' },
                  { title: 'Economics', desc: 'Market trends, GDP growth, and investment opportunities.', icon: TrendingUp, id: 'economics' },
                ].map((item) => (
                  <button 
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className="section-card text-left group"
                  >
                    <item.icon className="mb-4 text-zinc-500 group-hover:text-white transition-colors" size={32} />
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-zinc-500 text-sm">{item.desc}</p>
                    <ChevronRight className="mt-4 text-zinc-700 group-hover:text-white transition-all group-hover:translate-x-1" />
                  </button>
                ))}
              </div>

              <AIAnalyst />
            </motion.div>
          )}

          {activeSection === 'diplomacy' && (
            <SectionView 
              key="diplomacy"
              title="Diplomatic Relations" 
              subtitle="Navigating international cooperation and regional stability."
              icon={Globe}
              sectionId="diplomacy"
            >
              <div className="space-y-6">
                <div className="glass p-8 rounded-3xl">
                  <h2 className="text-2xl font-bold mb-4">Horn of Africa Cooperation</h2>
                  <p className="text-zinc-400 leading-relaxed">
                    Ethiopia remains a cornerstone of regional diplomacy, leading initiatives within IGAD and the African Union. 
                    Current focus areas include maritime access agreements, Nile Basin cooperation, and cross-border security frameworks.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass p-6 rounded-2xl">
                    <h4 className="font-bold mb-2">AU Headquarters</h4>
                    <p className="text-sm text-zinc-500">Strengthening the voice of Africa from Addis Ababa.</p>
                  </div>
                  <div className="glass p-6 rounded-2xl">
                    <h4 className="font-bold mb-2">Global Partnerships</h4>
                    <p className="text-sm text-zinc-500">Expanding ties with BRICS and traditional Western allies.</p>
                  </div>
                </div>
              </div>
            </SectionView>
          )}

          {activeSection === 'politics' && (
            <SectionView 
              key="politics"
              title="Political Landscape" 
              subtitle="Governance, institutional reforms, and legislative progress."
              icon={Shield}
              sectionId="politics"
            >
              <div className="space-y-6">
                <div className="glass p-8 rounded-3xl border-l-4 border-ethiopia-red">
                  <h2 className="text-2xl font-bold mb-4">Institutional Reform Agenda</h2>
                  <p className="text-zinc-400 leading-relaxed">
                    The ongoing political transition focuses on strengthening democratic institutions, judicial independence, and federal-regional coordination. 
                    National dialogue processes are central to resolving historical grievances and building a unified future.
                  </p>
                </div>
                <div className="section-card">
                  <h3 className="font-bold mb-4">Key Legislative Updates</h3>
                  <ul className="space-y-3 text-sm text-zinc-400">
                    <li className="flex items-center gap-2"><ChevronRight size={14} className="text-ethiopia-red" /> Electoral law amendments for increased transparency.</li>
                    <li className="flex items-center gap-2"><ChevronRight size={14} className="text-ethiopia-red" /> Civil society empowerment frameworks.</li>
                    <li className="flex items-center gap-2"><ChevronRight size={14} className="text-ethiopia-red" /> Regional state boundary consultations.</li>
                  </ul>
                </div>
              </div>
            </SectionView>
          )}

          {activeSection === 'society' && (
            <SectionView 
              key="society"
              title="Social Fabric" 
              subtitle="Demographics, culture, and human development."
              icon={Users}
              sectionId="society"
            >
              <div className="space-y-6">
                <div className="glass p-8 rounded-3xl">
                  <h2 className="text-2xl font-bold mb-4">Digital Ethiopia 2025</h2>
                  <p className="text-zinc-400 leading-relaxed">
                    Social transformation is being driven by rapid urbanization and digital inclusion. 
                    With a young and dynamic population, the focus is on education, healthcare accessibility, and bridging the digital divide.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass p-6 rounded-2xl">
                    <h4 className="font-bold mb-2">Urbanization Trends</h4>
                    <p className="text-sm text-zinc-500">Addis Ababa as a model for sustainable African megacities.</p>
                  </div>
                  <div className="glass p-6 rounded-2xl">
                    <h4 className="font-bold mb-2">Cultural Heritage</h4>
                    <p className="text-sm text-zinc-500">Preserving 3,000 years of history in a modern era.</p>
                  </div>
                </div>
              </div>
            </SectionView>
          )}

          {activeSection === 'economics' && (
            <SectionView 
              key="economics"
              title="Economic Outlook" 
              subtitle="Growth trajectories, liberalization, and industrialization."
              icon={TrendingUp}
              sectionId="economics"
            >
              <div className="space-y-6">
                <div className="glass p-8 rounded-3xl border-l-4 border-ethiopia-yellow">
                  <h2 className="text-2xl font-bold mb-4">Market Liberalization</h2>
                  <p className="text-zinc-400 leading-relaxed">
                    Ethiopia is transitioning from a state-led model to a private-sector-driven economy. 
                    The opening of the telecom and banking sectors marks a significant milestone in attracting foreign direct investment.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { label: 'GDP Growth', value: '6.2%', trend: '+0.4%' },
                    { label: 'FDI Inflow', value: '$3.4B', trend: '+12%' },
                    { label: 'Inflation', value: '28.5%', trend: '-2.1%' },
                  ].map((stat) => (
                    <div key={stat.label} className="glass p-4 rounded-xl text-center">
                      <div className="text-zinc-500 text-xs uppercase mb-1">{stat.label}</div>
                      <div className="text-xl font-bold">{stat.value}</div>
                      <div className="text-[10px] text-ethiopia-green">{stat.trend}</div>
                    </div>
                  ))}
                </div>
              </div>
            </SectionView>
          )}

          {activeSection === 'intelligence' && (
            <SectionView 
              key="intelligence"
              title="Strategic Intelligence" 
              subtitle="Security analysis and geopolitical risk assessment."
              icon={Eye}
              sectionId="intelligence"
            >
              <div className="space-y-6">
                <div className="glass p-8 rounded-3xl bg-red-950/10 border border-red-900/20">
                  <div className="flex items-center gap-2 text-red-500 mb-4">
                    <Shield size={18} />
                    <span className="text-xs font-bold uppercase tracking-widest">High-Level Security Briefing</span>
                  </div>
                  <h2 className="text-2xl font-bold mb-4">Regional Security Dynamics</h2>
                  <p className="text-zinc-400 leading-relaxed">
                    Intelligence monitoring focuses on maritime security in the Red Sea, counter-terrorism efforts in the sub-region, and cyber-defense infrastructure. 
                    Strategic foresight is required to navigate the complex interplay of global power competition in the Horn.
                  </p>
                </div>
                <div className="glass p-6 rounded-2xl">
                  <h3 className="font-bold mb-4">Risk Heatmap</h3>
                  <div className="h-48 bg-zinc-900 rounded-xl flex items-center justify-center border border-white/5">
                    <span className="text-zinc-600 font-mono text-xs">Interactive Intelligence Map Unavailable in Preview</span>
                  </div>
                </div>
              </div>
            </SectionView>
          )}

          {activeSection === 'media' && (
            <motion.div
              key="media"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="mb-8">
                <h1 className="text-4xl font-display font-bold">Media Center</h1>
                <p className="text-zinc-500">Live broadcasts, strategic briefings, and video archives.</p>
              </div>
              <MediaCenter />
            </motion.div>
          )}

          {activeSection === 'publications' && (
            <motion.div
              key="publications"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <PublicationCenter />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-20 border-t border-white/10 py-12 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 flex items-center justify-center bg-ethiopia-green rounded-full">
              <div className="w-3 h-3 bg-ethiopia-yellow rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-ethiopia-red rounded-full" />
              </div>
            </div>
            <span className="font-display font-bold text-lg">ETHIOPIA STRATEGIC</span>
          </div>
          <div className="flex gap-8 text-xs text-zinc-500 uppercase tracking-widest">
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <button className="hover:text-white transition-colors">Terms of Service</button>
            <button className="hover:text-white transition-colors">Contact Intelligence</button>
          </div>
          <div className="text-zinc-600 text-xs">
            © {new Date().getFullYear()} Ethiopia Strategic Portal. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
