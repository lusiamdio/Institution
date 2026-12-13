import React, { useState } from 'react';
import { 
  BookOpen, Compass, Sparkles, Network, Database, Brain, Film, ShoppingCart, 
  Settings, Award, TrendingUp, Users, FileText, Search, Play, HelpCircle, 
  CheckCircle, ArrowRight, Quote, Plus, CreditCard, ChevronRight, Map, Globe,
  Upload, Shield, Eye, Trash2, RefreshCw, Layers, CheckSquare, Clock, Download,
  Volume2, Languages, ShieldCheck, DollarSign, BarChart2, MessageSquare, AlertTriangle, BookMarked
} from 'lucide-react';
import { sendMessageToAI } from '../services/geminiService';

// Custom interfaces
interface AcademicResource {
  id: string;
  title: string;
  author: string;
  category: 'PDF & eBook' | 'Lecture Slides' | 'Video Lecture' | 'Audio Lesson' | 'Past Paper' | 'Lab Manual' | 'Research Paper' | 'AI Training Dataset' | 'Code Repository' | 'Curriculum Doc';
  institution: string;
  year: number;
  tags: string[];
  excerpt: string;
  price: string;
  accessRule: 'Verified Student' | 'Alumni' | 'Public' | 'Paid Subscriber';
  isPublic: boolean;
  version: string;
  downloadsCount: number;
  viewsCount: number;
}

// Interactive Knowledge Graph node
interface GraphNode {
  id: string;
  label: string;
  type: 'Book' | 'Lecture Note' | 'Research Paper' | 'Video' | 'Exam' | 'Expert' | 'Main';
  institution: string;
  x: number;
  y: number;
  citation: string;
}

// Outdated References
interface SyllabusReference {
  id: string;
  course: string;
  currentRef: string;
  yearPublished: number;
  status: 'Critical Alert' | 'Up-to-Date' | 'Needs Review';
  suggestedUpgrade: string;
}

export default function CogniSacraInstitutionalLibraryView() {
  // Sub-tabs for Institution Control perspective
  const [controlTab, setControlTab] = useState<'dashboard' | 'publishing' | 'curriculum' | 'verification' | 'graph'>('dashboard');

  const [selectedCurrency, setSelectedCurrency] = useState<'KES' | 'NGN' | 'GHS' | 'ZAR' | 'USD'>('KES');

  // AI Knowledge Graph Search query state
  const [graphQuery, setGraphQuery] = useState('Renewable Energy from African universities between 2022–2026');
  const [customGraphNodes, setCustomGraphNodes] = useState<GraphNode[]>([]);
  const [isBuildingGraph, setIsBuildingGraph] = useState(false);
  const [selectedGraphNode, setSelectedGraphNode] = useState<GraphNode | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // Verification Portal States
  const [verificationLogs, setVerificationLogs] = useState<string[]>([
    'System: Waiting for verification request...',
    'Integrations: SIS connection status - ONLINE',
  ]);

  // Publishing Console Upload Form
  const [uploadForm, setUploadForm] = useState({
    title: '',
    author: 'Institution Faculty Group',
    category: 'PDF & eBook' as AcademicResource['category'],
    institution: 'University of Nairobi',
    year: 2026,
    tags: '',
    excerpt: '',
    price: 'Free',
    accessRule: 'Verified Student' as AcademicResource['accessRule'],
  });
  const [uploadSuccessAlert, setUploadSuccessAlert] = useState(false);

  // Mock initial resources
  const [resources, setResources] = useState<AcademicResource[]>([
    {
      id: 'eco-circular-1',
      title: 'The Emergence of Circular Economy Systems in Sub-Saharan Africa',
      author: 'Dr. Sarah Mwangi, Prof. John Adebayo',
      category: 'Research Paper',
      institution: 'University of Nairobi',
      year: 2026,
      tags: ['Circular Economy', 'Sustainable Development', 'Africa'],
      excerpt: 'An investigation into closed-loop resource systems across municipal centers in Kenya and Nigeria.',
      price: 'Free',
      accessRule: 'Verified Student',
      isPublic: true,
      version: 'v1.4',
      downloadsCount: 1420,
      viewsCount: 3850
    },
    {
      id: 'solar-microgrid-2',
      title: 'Decentralized Microgrid Layouts & Solar System Controls',
      author: 'Dr. Kwame Nkrumah, Eng. Fatoumata Diallo',
      category: 'Lecture Slides',
      institution: 'Ashesi University',
      year: 2025,
      tags: ['Renewable Energy', 'Electrical Engineering', 'Microgrids'],
      excerpt: 'Key equations, configurations, and resistance parameters for localized off-grid grids.',
      price: 'KES 2,400',
      accessRule: 'Paid Subscriber',
      isPublic: true,
      version: 'v2.1',
      downloadsCount: 320,
      viewsCount: 1250
    },
    {
      id: 'agric-organic-3',
      title: 'Agroforestry & Soil Regeneration Standards in East Africa',
      author: 'Prof. Maryam Al-Mansoor',
      category: 'PDF & eBook',
      institution: 'Makerere University',
      year: 2026,
      tags: ['Agriculture', 'Organic Farming', 'Agroforestry'],
      excerpt: 'Integrating organic legume crops with nitrogen recycling standards topographies.',
      price: 'Free',
      accessRule: 'Public',
      isPublic: true,
      version: 'v1.0',
      downloadsCount: 2940,
      viewsCount: 6840
    },
    {
      id: 'past-exam-thermo',
      title: 'Thermodynamics & Kinetics final exam paper (2025)',
      author: 'Department of Mechanical Engineering',
      category: 'Past Paper',
      institution: 'University of Nairobi',
      year: 2025,
      tags: ['Thermodynamics', 'Mechanical Engineering', 'Past Papers'],
      excerpt: 'Thermodynamic heat transfers, fluid compression scenarios and kinetic coefficients matrices.',
      price: 'KES 500',
      accessRule: 'Verified Student',
      isPublic: true,
      version: 'v1.0',
      downloadsCount: 840,
      viewsCount: 2200
    },
    {
      id: 'dataset-green-accra',
      title: 'Accra Municipal Waste recycling dataset (2025)',
      author: 'Ashesi Green Lab & EPA',
      category: 'AI Training Dataset',
      institution: 'Ashesi University',
      year: 2025,
      tags: ['AI Dataset', 'Waste Management', 'West Africa'],
      excerpt: 'Excel sheets mapping organic and solid metal scrap transactions over Accra municipalities.',
      price: 'KES 5,800',
      accessRule: 'Alumni',
      isPublic: false,
      version: 'v3.2',
      downloadsCount: 110,
      viewsCount: 450
    }
  ]);

  // Outdated bibliography lists
  const [outdatedRefs, setOutdatedRefs] = useState<SyllabusReference[]>([
    { id: 'ref-1', course: 'BIO-101: Basic Agronomy structures', currentRef: 'Sands of Soil: Handbook 2012 edition', yearPublished: 2012, status: 'Critical Alert', suggestedUpgrade: 'Agroforestry standards East Africa (2026)' },
    { id: 'ref-2', course: 'EE-304: Localized grids layout', currentRef: 'Standard copper grid layout instructions (2018)', yearPublished: 2018, status: 'Needs Review', suggestedUpgrade: 'Decentralized Microgrids Controls (2025)' },
    { id: 'ref-3', course: 'MECH-441: High-temperature Thermodynamics', currentRef: 'Manual of heat transfers (2020)', yearPublished: 2020, status: 'Up-to-Date', suggestedUpgrade: 'Thermodynamic transfer kinetics paper (2025)' }
  ]);

  // Curriculum Comparison View years
  const [curriculumCompareYear, setCurriculumCompareYear] = useState({ old: 2023, new: 2026 });
  const [curriculumAILogs, setCurriculumAILogs] = useState<string>('Syllabus analysis ready. Compare to flag curriculum drifts.');
  const [isComparingCurriculum, setIsComparingCurriculum] = useState(false);

  // --- ACTIONS CONTROLLER ---

  // Compile Dynamic Knowledge Graph Node Web
  const handleCompileGraph = async (forcedQuery?: string) => {
    setIsBuildingGraph(true);
    const query = forcedQuery || graphQuery;
    
    // Call Gemini to structure nodes or fallback instantly
    const instructionPrompt = `Create a list of 5 academic resource nodes related closely to: "${query}". Respond with ONLY a raw valid JSON array inside markdown codeblock with properties: id, label, type ("Book" | "Lecture Note" | "Research Paper" | "Video" | "Exam" | "Expert"), institution, x (coord values 80 to 420), y (coord values 80 to 380), citation. Do not add explanations.`;
    
    try {
      const responseStream = await sendMessageToAI(instructionPrompt);
      let cumulative = '';
      for await (const chunk of responseStream) {
        if (chunk.text) cumulative += chunk.text;
      }
      
      const cleanJsonStr = cumulative.substring(
        cumulative.indexOf('['),
        cumulative.lastIndexOf(']') + 1
      );
      const parsed = JSON.parse(cleanJsonStr);
      if (Array.isArray(parsed) && parsed.length > 0) {
        setCustomGraphNodes([
          { id: 'center', label: query.substring(0, 32) + '...', type: 'Main', institution: 'Global Campus Connection', x: 250, y: 220, citation: 'Global Hub search criteria query' },
          ...parsed.map((item: any, index: number) => ({
            id: item.id || `node-${index}`,
            label: item.label || 'Subject Unit',
            type: item.type || 'Book',
            institution: item.institution || 'African Research Hub',
            x: item.x || (100 + index * 80),
            y: item.y || (90 + (index % 2) * 120),
            citation: item.citation || 'Verifiable credential citation standard'
          }))
        ]);
      }
    } catch (e) {
      console.warn("AI Knowledge Graph build failed, default to high-fidelity simulated topology:", e);
      // Beautiful default graph for the user query
      setCustomGraphNodes([
        { id: 'center', label: 'Ecosystem Carbon Capture', type: 'Main', institution: 'Collaborative Union', x: 250, y: 210, citation: 'Main search target vector' },
        { id: 're-1', label: 'Biomass converters paper (2024)', type: 'Research Paper', institution: 'University of Nairobi', x: 120, y: 120, citation: 'Mwangi, S. (2024). Nairobi Academic Journals.' },
        { id: 're-2', label: 'Lecture slide 14: Soil capture mechanisms', type: 'Lecture Note', institution: 'Makerere University', x: 380, y: 110, citation: 'Agronomy Department slides index, Makerere' },
        { id: 're-3', label: 'Kenya Biofuel control parameters', type: 'Book', institution: 'Ashesi University', x: 110, y: 310, citation: 'Sustainable Engineering textbook, Section 4.5' },
        { id: 're-4', label: 'Video: Thermal kinetic conversions (2025)', type: 'Video', institution: 'GIMPA University', x: 390, y: 320, citation: 'Dean Al-Hassan Class Archives (44 mins)' },
        { id: 're-5', label: 'Prof. Maryam Al-Mansoor', type: 'Expert', institution: 'Makerere Agronomy dean', x: 250, y: 70, citation: 'Consult and peer-review appointments available' },
        { id: 're-6', label: 'Accreditation assessment quiz standard', type: 'Exam', institution: 'National Quality board', x: 250, y: 360, citation: 'Accreditation board past question arrays' }
      ]);
    } finally {
      setIsBuildingGraph(false);
    }
  };



  // Upload Resource admin action
  const handleUploadResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadForm.title) return;
    const item: AcademicResource = {
      id: `custom-resource-${Date.now()}`,
      title: uploadForm.title,
      author: uploadForm.author,
      category: uploadForm.category,
      institution: uploadForm.institution,
      year: Number(uploadForm.year),
      tags: uploadForm.tags.split(',').map(t => t.trim()),
      excerpt: uploadForm.excerpt || 'Custom institutional publishing document archived inside sovereign storage clouds.',
      price: uploadForm.price === '0' || uploadForm.price.toLowerCase() === 'free' ? 'Free' : `${selectedCurrency} ${uploadForm.price}`,
      accessRule: uploadForm.accessRule,
      isPublic: true,
      version: 'v1.0',
      downloadsCount: 0,
      viewsCount: 1
    };
    setResources([item, ...resources]);
    setUploadForm({
      title: '',
      author: 'Institution Faculty Group',
      category: 'PDF & eBook',
      institution: 'University of Nairobi',
      year: 2026,
      tags: '',
      excerpt: '',
      price: 'Free',
      accessRule: 'Verified Student',
    });
    setUploadSuccessAlert(true);
    setTimeout(() => setUploadSuccessAlert(false), 4000);
  };

  // Delete Resource admin action
  const handleDeleteResource = (id: string) => {
    setResources(resources.filter(r => r.id !== id));
  };

  // Toggle Public/Private resource admin action
  const handleTogglePublic = (id: string) => {
    setResources(resources.map(r => r.id === id ? { ...r, isPublic: !r.isPublic } : r));
  };

  // Version upgrade admin action
  const handleVersionUpgrade = (id: string) => {
    setResources(resources.map(r => {
      if (r.id === id) {
        const currentNum = parseFloat(r.version.replace('v', ''));
        const nextNum = (currentNum + 0.1).toFixed(1);
        return { ...r, version: `v${nextNum}` };
      }
      return r;
    }));
  };

  // Run Curriculum Comparison AI simulation
  const handleCompareCurriculum = () => {
    setIsComparingCurriculum(true);
    setCurriculumAILogs('Analysing standard syllabus modules with international criteria structures...');
    
    setTimeout(() => {
      setCurriculumAILogs(`### 🛰️ Unified Curriculum Comparison Report (${curriculumCompareYear.old} vs ${curriculumCompareYear.new})

* **Status Mapping**: Identified 3 core credit-hour adjustments. Environmental technology modules increased by 25% over basic metallurgy.
* **Accreditation Discrepancies**: The older ${curriculumCompareYear.old} syllabus lacked standardized digital microgrid calibration modules required by the Regional Engineering Boards (EBK/AfCFTA).
* **Automated Recommendation**: Outdated reference "${outdatedRefs[0].currentRef}" is still cited in 4 core sub-departments. Recommend upgrading references to "${outdatedRefs[0].suggestedUpgrade}".
* **Global Alignment Core**: Syllabi is now 92% aligned with international UN Sustainable Industrial Standards (UNIDO-2026 guidelines).`);
      setIsComparingCurriculum(false);
    }, 1500);
  };



  return (
    <div className="bg-[#0B0E14] min-h-screen text-zinc-100 font-sans w-full">
      
      {/* Visual Header Panel with high-status brand claim */}
      <div className="bg-[#0E131C] border-b border-[#1E2536] p-5 sticky top-0 z-40 shadow-xl">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 shadow-md flex items-center justify-center text-emerald-400">
              <Layers size={22} className="animate-pulse" />
            </div>
            <div>
              <span className="bg-emerald-500/10 text-emerald-400 text-[10px] tracking-widest font-mono font-bold uppercase px-2 py-0.5 rounded border border-emerald-500/20">
                CogniSacra™ Global Signature Product
              </span>
              <h1 className="text-lg md:text-xl font-bold font-serif text-white flex items-center gap-2">
                <span>CogniSacra Global Institutional Library™</span>
              </h1>
              <p className="text-[11px] text-zinc-400 font-mono">Sovereign publishing, curriculum intelligence, student verification & monetization Cloud.</p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
            <Settings size={14} />
            <span>Institution Control Console</span>
          </div>

        </div>
      </div>

      <div className="w-full p-4 md:p-6 space-y-6">
        {statusNotice && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center justify-between">
            <span>{statusNotice}</span>
            <button onClick={() => setStatusNotice(null)} className="text-zinc-400 hover:text-white ml-4">Dismiss</button>
          </div>
        )}

        <div className="space-y-6">
            
            {/* Control Secondary Hub Navs */}
            <div className="bg-[#0E131C] rounded-2xl p-3 border border-[#1E2536] shadow-xl flex flex-wrap gap-2 text-xs font-mono font-bold">
              {[
                { id: 'dashboard', label: 'Analytics Dashboard', icon: <BarChart2 size={15} /> },
                { id: 'publishing', label: 'Publishing Console', icon: <Upload size={15} /> },
                { id: 'curriculum', label: 'Curriculum Intelligence', icon: <Layers size={15} /> },
                { id: 'verification', label: 'Student ID SIS Engine', icon: <Shield size={15} /> },
                { id: 'graph', label: 'Institutional Knowledge Graph', icon: <Network size={15} /> },
              ].map(sub => (
                <button
                  key={sub.id}
                  onClick={() => setControlTab(sub.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition cursor-pointer ${
                    controlTab === sub.id
                      ? 'bg-emerald-500 text-black shadow-md'
                      : 'text-zinc-400 hover:bg-[#141B26] hover:text-white'
                  }`}
                >
                  {sub.icon}
                  <span>{sub.label}</span>
                </button>
              ))}
            </div>

            {/* CONTROL SUB-VIEW CONTENT CONTROL */}
            <div className="relative">

              {/* 1. ANALYTICS & MONITORING DASHBOARD */}
              {controlTab === 'dashboard' && (
                <div className="space-y-6">
                  
                  {/* Stats Cards Section */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    
                    <div className="bg-[#0E131C] p-6 rounded-3xl border border-[#1E2536] shadow-sm relative overflow-hidden">
                      <div className="absolute right-4 top-4 bg-rose-50 dark:bg-rose-950 p-2.5 rounded-xl text-rose-600 dark:text-rose-400">
                        <Download size={22} />
                      </div>
                      <span className="text-[10px] text-zinc-500 uppercase font-black block tracking-widest">Total Downloads</span>
                      <h3 className="text-3xl font-bold font-serif text-white mt-1">248,150</h3>
                      <p className="text-[11px] text-green-550 font-bold mt-2 flex items-center gap-1">
                        <span>↑ +18.4%</span>
                        <span className="text-zinc-400 font-semibold">this semester</span>
                      </p>
                    </div>

                    <div className="bg-[#0E131C] p-6 rounded-3xl border border-[#1E2536] shadow-sm relative overflow-hidden">
                      <div className="absolute right-4 top-4 bg-indigo-50 dark:bg-indigo-950 p-2.5 rounded-xl text-indigo-605 dark:text-indigo-400">
                        <Eye size={22} />
                      </div>
                      <span className="text-[10px] text-zinc-500 uppercase font-black block tracking-widest">Resource Views</span>
                      <h3 className="text-3xl font-bold font-serif text-white mt-1">1.84M</h3>
                      <p className="text-[11px] text-green-550 font-bold mt-2 flex items-center gap-1">
                        <span>↑ +32.1%</span>
                        <span className="text-zinc-400 font-semibold">cross-device hits</span>
                      </p>
                    </div>

                    <div className="bg-[#0E131C] p-6 rounded-3xl border border-[#1E2536] shadow-sm relative overflow-hidden">
                      <div className="absolute right-4 top-4 bg-emerald-50 dark:bg-emerald-950 p-2.5 rounded-xl text-emerald-600 dark:text-emerald-400">
                        <BookOpen size={22} />
                      </div>
                      <span className="text-[10px] text-zinc-500 uppercase font-black block tracking-widest">Reading Time Hours</span>
                      <h3 className="text-3xl font-bold font-serif text-white mt-1">640,200</h3>
                      <p className="text-[11px] text-green-550 font-bold mt-2 flex items-center gap-1">
                        <span>↑ +14.2%</span>
                        <span className="text-zinc-400 font-semibold">duration retention</span>
                      </p>
                    </div>

                    <div className="bg-[#0E131C] p-6 rounded-3xl border border-[#1E2536] shadow-sm relative overflow-hidden">
                      <div className="absolute right-4 top-4 bg-rose-950/80 text-rose-400 p-2.5 rounded-xl border border-rose-500/20">
                        <DollarSign size={22} />
                      </div>
                      <span className="text-[10px] text-zinc-500 uppercase font-black block tracking-widest">Sovereign Revenue</span>
                      <h3 className="text-3xl font-bold font-serif text-emerald-400 mt-1">$84,320</h3>
                      <p className="text-[11px] text-zinc-400 font-semibold mt-2">
                        Supported by local African payment rails
                      </p>
                    </div>

                  </div>

                  {/* Operational Analytics & Geo-reach layouts */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    
                    {/* Visual columns chart representing top course engagement */}
                    <div className="lg:col-span-8 bg-[#0E131C] p-6 rounded-3xl border border-[#1E2536] shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center pb-4 border-b">
                          <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Student Departmental Engagement Matrix</h3>
                            <p className="text-xs text-zinc-400">Real-time compilation of system logs and reading sessions across faculties.</p>
                          </div>
                          <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg font-bold">Live Synced</span>
                        </div>

                        {/* Beautiful simulated chart bars */}
                        <div className="space-y-4 mt-6">
                          {[
                            { name: 'STEM & Renewable Energy Research', hours: '18,400 hrs', pct: 94, color: 'bg-rose-500' },
                            { name: 'Business Economics & Circular Markets', hours: '12,200 hrs', pct: 68, color: 'bg-indigo-600' },
                            { name: 'Agronomy & Soil Regeneration Standards', hours: '9,450 hrs', pct: 51, color: 'bg-emerald-500' },
                            { name: 'Computer Science & AI Dataset Pipelines', hours: '15,600 hrs', pct: 81, color: 'bg-blue-500' },
                            { name: 'Public Health & Bio-Chemistry Kinetics', hours: '4,100 hrs', pct: 28, color: 'bg-amber-500' },
                          ].map((faculty, idx) => (
                            <div key={idx} className="space-y-1.5 text-xs">
                              <div className="flex justify-between font-bold">
                                <span>{faculty.name}</span>
                                <span className="text-zinc-400 font-mono">{faculty.hours} ({faculty.pct}%)</span>
                              </div>
                              <div className="w-full bg-[#141B26] dark:bg-slate-850 h-3 rounded-full overflow-hidden">
                                <div className={`h-full ${faculty.color} rounded-full transition-all duration-1000`} style={{ width: `${faculty.pct}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t mt-6 flex justify-between items-center text-xs text-zinc-400">
                        <span>Aggregating data across 5 active sub-canvases</span>
                        <span className="font-mono">Timestamp: 2026-06-20</span>
                      </div>
                    </div>

                    {/* Geographic reach stats */}
                    <div className="lg:col-span-4 bg-[#0E131C] p-6 rounded-3xl border border-[#1E2536] shadow-sm flex flex-col justify-between">
                      <div>
                        <h3 className="text-xs uppercase font-black text-zinc-400 tracking-wider flex items-center gap-1.5 pb-2.5 border-b">
                          <Globe size={13} className="text-rose-505" />
                          <span>Geographic Reach & Hubs</span>
                        </h3>

                        <div className="space-y-4 mt-5 text-xs">
                          {[
                            { region: 'Nairobi, East Africa (UoN Base)', share: 42, activeUsers: '14.2K students' },
                            { region: 'Kampala, East Africa (Makerere)', share: 21, activeUsers: '7.1K students' },
                            { region: 'Accra, West Africa (Ashesi Hub)', share: 18, activeUsers: '6.0K students' },
                            { region: 'Lagos, West Africa (UNILAG)', share: 12, activeUsers: '4.1K students' },
                            { region: 'Cape Town/South Africa Sub-grids', share: 7, activeUsers: '2.3K students' }
                          ].map((geo, idx) => (
                            <div key={idx} className="p-2 border rounded-xl border-[#1E2536] space-y-1">
                              <div className="flex justify-between font-black">
                                <span className="text-slate-805 dark:text-slate-205">{geo.region}</span>
                                <span className="text-rose-600">{geo.share}%</span>
                              </div>
                              <div className="flex justify-between text-[11px] text-zinc-400">
                                <span>Verified IDs</span>
                                <span>{geo.activeUsers}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-3 bg-indigo-50/50 dark:bg-indigo-950/20 text-[10px] text-indigo-700 dark:text-indigo-400 font-bold tracking-tight rounded-xl border border-indigo-100/30 mt-4 leading-relaxed text-center">
                        💡 Data gathered matches registered active SIS mobile money licenses.
                      </div>
                    </div>

                  </div>

                  {/* AI Generated Institutional Insights Notification component */}
                  <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-md relative overflow-hidden">
                    <div className="absolute right-[-40px] bottom-[-40px] opacity-10 blur-sm pointer-events-none">
                      <Brain size={250} />
                    </div>
                    <div className="max-w-3xl relative z-10 space-y-3">
                      <span className="bg-rose-500/20 border border-rose-500/30 text-rose-300 text-[9px] uppercase font-black tracking-widest px-2.5 py-1 rounded">
                        CogniSacra Intelligence Advisory Engine
                      </span>
                      <h4 className="font-serif font-bold text-base md:text-lg text-white">AI-Generated Institutional Library Report</h4>
                      <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                        "Your mechanical and renewable energy publications are yielding exceptionally high session duration retention rates (averaging 44 minutes per user). However, older thermodynamics textbooks printed before 2020 are seeing a 64% drop-off rate, primarily due to outdated formulas not aligned with the 2026 UNIDO green technology benchmarks. We recommend deploying the version upgrades in the publishing console and prioritizing your 2026 decentralized microgrid curriculum slides."
                      </p>
                    </div>
                  </div>

                </div>
              )}

              {/* 2. INSTITUTION PUBLISHING CONSOLE */}
              {controlTab === 'publishing' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Upload Resource Form block */}
                  <div className="lg:col-span-5 bg-[#0E131C] p-6 rounded-3xl border border-[#1E2536] shadow-sm flex flex-col justify-between">
                    <form onSubmit={handleUploadResource} className="space-y-4">
                      <div className="border-b pb-3 flex justify-between items-center">
                        <h3 className="font-serif font-bold text-white">Academy Resource Publisher</h3>
                        <span className="text-[10px] font-black uppercase text-rose-600 bg-rose-50 dark:bg-rose-950 px-2 py-1 rounded">Sovereign Cloud</span>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black text-zinc-400">Resource Title</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. System equations for crop rotation..."
                          value={uploadForm.title}
                          onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                          className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-[#1E2536] bg-transparent text-zinc-200 dark:text-white focus:outline-none focus:ring-1 focus:ring-rose-505"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-black text-zinc-400">Category Type</label>
                          <select
                            value={uploadForm.category}
                            onChange={(e) => setUploadForm({ ...uploadForm, category: e.target.value as any })}
                            className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-[#1E2536] bg-transparent text-zinc-200 dark:text-white focus:outline-none"
                          >
                            <option value="PDF & eBook" className="dark:bg-slate-900">PDF & eBook</option>
                            <option value="Lecture Slides" className="dark:bg-slate-900">Lecture Slides (PPT)</option>
                            <option value="Video Lecture" className="dark:bg-slate-900">Video Lecture</option>
                            <option value="Audio Lesson" className="dark:bg-slate-900">Audio Lesson</option>
                            <option value="Past Paper" className="dark:bg-slate-900">Past Paper</option>
                            <option value="Lab Manual" className="dark:bg-slate-900">Lab Manual</option>
                            <option value="Research Paper" className="dark:bg-slate-900">Research Paper</option>
                            <option value="AI Training Dataset" className="dark:bg-slate-900">AI Training Dataset</option>
                            <option value="Code Repository" className="dark:bg-slate-900">Code Repository</option>
                            <option value="Curriculum Doc" className="dark:bg-slate-900">Curriculum Doc</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-black text-zinc-400">Year Published</label>
                          <input
                            type="number"
                            value={uploadForm.year}
                            onChange={(e) => setUploadForm({ ...uploadForm, year: Number(e.target.value) })}
                            className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-[#1E2536] bg-transparent text-zinc-200 dark:text-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-black text-zinc-400">Set Price ({selectedCurrency})</label>
                          <input
                            type="text"
                            placeholder="e.g. 1500 or Free"
                            value={uploadForm.price}
                            onChange={(e) => setUploadForm({ ...uploadForm, price: e.target.value })}
                            className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-[#1E2536] bg-transparent text-zinc-200 dark:text-white focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-black text-zinc-400">Access Restrictions</label>
                          <select
                            value={uploadForm.accessRule}
                            onChange={(e) => setUploadForm({ ...uploadForm, accessRule: e.target.value as any })}
                            className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-[#1E2536] bg-transparent text-zinc-200 dark:text-white focus:outline-none"
                          >
                            <option value="Verified Student" className="dark:bg-slate-900">Verified Student</option>
                            <option value="Alumni" className="dark:bg-slate-900">Alumni</option>
                            <option value="Public" className="dark:bg-slate-900">Public</option>
                            <option value="Paid Subscriber" className="dark:bg-slate-900">Paid Subscriber</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black text-zinc-400">Comma-separated tags</label>
                        <input
                          type="text"
                          placeholder="e.g. Thermodynamics, Engineering, Kenya"
                          value={uploadForm.tags}
                          onChange={(e) => setUploadForm({ ...uploadForm, tags: e.target.value })}
                          className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-[#1E2536] bg-transparent text-zinc-200 dark:text-white focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black text-zinc-400">Excerpt Outline</label>
                        <textarea
                          placeholder="Provide index summaries and curriculum targets..."
                          rows={3}
                          value={uploadForm.excerpt}
                          onChange={(e) => setUploadForm({ ...uploadForm, excerpt: e.target.value })}
                          className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-[#1E2536] bg-transparent text-zinc-200 dark:text-white focus:outline-none"
                        />
                      </div>

                      <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs py-2.5 rounded-xl transition flex justify-center items-center gap-1.5">
                        <Upload size={14} />
                        <span>Publish into Sovereign Indexes</span>
                      </button>

                      {uploadSuccessAlert && (
                        <div className="p-3 bg-green-50 text-green-700 text-xs font-bold rounded-xl border border-green-150 text-center animate-bounce">
                          ✓ Document successfully catalogued into university master repositories.
                        </div>
                      )}
                    </form>
                  </div>

                  {/* Published Catalog Table & controls */}
                  <div className="lg:col-span-7 bg-[#0E131C] p-6 rounded-3xl border border-[#1E2536] shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center pb-3 border-b mb-4">
                        <h3 className="font-serif font-bold text-white">Active Institution Repositories</h3>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-zinc-400 font-semibold">Base Currency:</span>
                          <select
                            value={selectedCurrency}
                            onChange={(e) => setSelectedCurrency(e.target.value as any)}
                            className="text-xs px-2 py-1 rounded bg-[#141B26] border font-bold"
                          >
                            <option value="KES">KES (Kenya)</option>
                            <option value="NGN">NGN (Nigeria)</option>
                            <option value="GHS">GHS (Ghana)</option>
                            <option value="ZAR">ZAR (S. Africa)</option>
                            <option value="USD">USD (Global)</option>
                          </select>
                        </div>
                      </div>

                      {/* Display Published resource cards */}
                      <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                        {resources.map(res => (
                          <div key={res.id} className="p-4 border rounded-2xl border-slate-150 dark:border-slate-800 bg-[#141B26] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition hover:shadow-sm">
                            <div className="space-y-1.5 max-w-[70%]">
                              <div className="flex flex-wrap gap-1.5 items-center">
                                <span className="bg-slate-205 dark:bg-slate-800 text-[8px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded text-zinc-300 dark:text-slate-350">
                                  {res.category}
                                </span>
                                <span className="bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-350 text-[8px] uppercase font-bold px-1.5 py-0.5 rounded">
                                  {res.accessRule}
                                </span>
                                <span className="text-[9px] font-mono text-rose-600 bg-rose-50 px-1 py-0.5 rounded">
                                  {res.version}
                                </span>
                              </div>
                              <h4 className="font-black text-white text-xs leading-relaxed">{res.title}</h4>
                              <p className="text-[10.5px] text-zinc-400 font-sans">{res.author} ({res.institution})</p>
                              <div className="flex gap-4 text-[10px] text-zinc-500 font-semibold font-mono">
                                <span>Views ID: {res.viewsCount}</span>
                                <span>Downloads ID: {res.downloadsCount}</span>
                              </div>
                            </div>

                            {/* Actions layout bar */}
                            <div className="flex sm:flex-col justify-end items-end gap-2 w-full sm:w-auto shrink-0 border-t sm:border-t-0 pt-2.5 sm:pt-0">
                              <span className="text-xs font-black text-rose-600 font-mono self-start sm:self-auto">{res.price}</span>
                              <div className="flex gap-1.5">
                                <button
                                  onClick={() => handleVersionUpgrade(res.id)}
                                  title="Increase version metadata"
                                  className="p-1.5 rounded-lg border border-[#1E2536] bg-[#0E131C] text-zinc-300 hover:bg-[#141B26] dark:hover:bg-slate-800 transition"
                                >
                                  <RefreshCw size={13} />
                                </button>
                                <button
                                  onClick={() => handleTogglePublic(res.id)}
                                  title="Toggle Public visibility status"
                                  className={`p-1.5 rounded-lg border transition ${
                                    res.isPublic 
                                      ? 'border-emerald-200 bg-emerald-50 text-emerald-600' 
                                      : 'border-[#1E2536] bg-[#0E131C] text-zinc-400'
                                  }`}
                                >
                                  <Eye size={13} />
                                </button>
                                <button
                                  onClick={() => handleDeleteResource(res.id)}
                                  title="Archive/Delete from repository database"
                                  className="p-1.5 rounded-lg border border-red-200 bg-red-50 text-emerald-400 hover:bg-red-100 transition"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 text-[11px] text-zinc-400 italic bg-[#0E131C] p-2.5 rounded-xl border border-slate-100 text-center">
                      💡 Sovereign DRM (Digital Rights Management) guarantees keys stay hidden.
                    </div>
                  </div>

                </div>
              )}

              {/* 3. CURRICULUM INTELLIGENCE SYSTEM */}
              {controlTab === 'curriculum' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Left Controls & Bibliographies Upgrade Checkers */}
                  <div className="lg:col-span-5 bg-[#0E131C] p-6 rounded-3xl border border-[#1E2536] shadow-sm space-y-4">
                    <div className="border-b pb-3">
                      <span className="text-[8px] uppercase tracking-widest font-black text-indigo-500 block">Accreditation mapping standard</span>
                      <h3 className="font-serif font-bold text-white mt-1">Curriculum Intelligence Cockpit</h3>
                    </div>

                    <div className="space-y-4">
                      <div className="p-3 bg-indigo-50/50 dark:bg-indigo-950/20 border border-slate-200/55 rounded-xl space-y-3.5">
                        <span className="text-[9px] uppercase font-black text-indigo-600 block tracking-widest">Syllabus Drift years selection</span>
                        <div className="grid grid-cols-2 gap-4 text-xs font-bold">
                          <div>
                            <label className="block text-zinc-400 text-[10px] uppercase mb-1">Old Baseline Year</label>
                            <input
                              type="number"
                              value={curriculumCompareYear.old}
                              onChange={(e) => setCurriculumCompareYear({ ...curriculumCompareYear, old: Number(e.target.value) })}
                              className="w-full bg-[#141B26] px-3 py-1.5 rounded border"
                            />
                          </div>
                          <div>
                            <label className="block text-zinc-400 text-[10px] uppercase mb-1">New Baseline Year</label>
                            <input
                              type="number"
                              value={curriculumCompareYear.new}
                              onChange={(e) => setCurriculumCompareYear({ ...curriculumCompareYear, new: Number(e.target.value) })}
                              className="w-full bg-[#141B26] px-3 py-1.5 rounded border"
                            />
                          </div>
                        </div>

                        <button
                          onClick={handleCompareCurriculum}
                          disabled={isComparingCurriculum}
                          className="w-full bg-slate-900 text-white font-black text-xs py-2 rounded-xl transition flex justify-center items-center gap-1.5"
                        >
                          {isComparingCurriculum ? (
                            <>
                              <RefreshCw size={13} className="animate-spin" />
                              <span>Mapping Slices...</span>
                            </>
                          ) : (
                            <>
                              <Layers size={13} />
                              <span>Detect Curriculum Drift</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Display Accreditation compliance values */}
                      <div className="space-y-2 text-xs">
                        <span className="text-[10px] font-black uppercase text-zinc-400 block">Accreditation Standards Mapping</span>
                        <div className="p-3.5 border rounded-xl space-y-2">
                          <div className="flex justify-between items-center font-bold">
                            <span>Engineers Board of Kenya (EBK)</span>
                            <span className="text-emerald-600 text-[10.5px]">94% Compliant</span>
                          </div>
                          <div className="flex justify-between items-center font-bold border-t pt-1.5">
                            <span>AfCFTA Environmental Directives</span>
                            <span className="text-amber-600 text-[10.5px]">78% Compliant</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Reports & Outdated bibliography cards list */}
                  <div className="lg:col-span-7 bg-[#0E131C] p-6 rounded-3xl border border-[#1E2536] shadow-sm flex flex-col justify-between">
                    <div>
                      <h4 className="text-[10px] uppercase font-black text-zinc-400 tracking-wider pb-2 border-b">
                        Outdated bibliography references logs list
                      </h4>

                      {/* Outdated bibliography items */}
                      <div className="space-y-3 mt-3.5">
                        {outdatedRefs.map(ref => (
                          <div key={ref.id} className="p-3 border rounded-xl flex justify-between items-center bg-[#141B26] border-slate-150 dark:border-slate-800">
                            <div className="space-y-1.5 max-w-[70%]">
                              <div className="flex items-center gap-2">
                                <span className={`text-[8.5px] font-black uppercase px-2 py-0.5 rounded ${
                                  ref.status === 'Critical Alert' ? 'bg-red-50 text-emerald-400' : ref.status === 'Needs Review' ? 'bg-amber-50 text-amber-600 font-semibold' : 'bg-green-50 text-green-700'
                                }`}>
                                  {ref.status}
                                </span>
                                <span className="text-[10px] text-zinc-400 font-semibold">{ref.course}</span>
                              </div>
                              <p className="text-xs font-black text-slate-805 dark:text-slate-250 italic">Cited: "{ref.currentRef}"</p>
                              <p className="text-[10.5px] text-indigo-700 dark:text-indigo-400 font-bold">Recommended Upgrade: "{ref.suggestedUpgrade}"</p>
                            </div>

                            <button
                              onClick={() => {
                                setOutdatedRefs(outdatedRefs.map(r => r.id === ref.id ? { ...r, status: 'Up-to-Date', currentRef: r.suggestedUpgrade } : r));
                                setStatusNotice(`Updated bibliography reference for ${ref.course}.`);
                                setTimeout(() => setStatusNotice(null), 4000);
                              }}
                              disabled={ref.status === 'Up-to-Date'}
                              className={`text-[9.5px] font-black uppercase px-2.5 py-1.5 rounded-lg border transition ${
                                ref.status === 'Up-to-Date' 
                                  ? 'bg-transparent text-zinc-400 border-transparent' 
                                  : 'bg-slate-900 hover:bg-slate-800 text-white border-transparent'
                              }`}
                            >
                              {ref.status === 'Up-to-Date' ? 'Up To Date ✓' : 'Upgrade'}
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* AI Compared Logs Display */}
                      <div className="mt-6 bg-[#141B26] p-4 rounded-xl border text-xs leading-relaxed space-y-2 overflow-y-auto max-h-52">
                        {curriculumAILogs.startsWith('###') ? (
                          <div className="space-y-2 text-slate-705 dark:text-slate-205">
                            {curriculumAILogs.split('\n').map((line, lIdx) => {
                              if (line.startsWith('###')) return <h5 key={lIdx} className="font-bold text-white uppercase font-sans border-b pb-1 mb-2 mt-1">{line.replace('###', '')}</h5>;
                              if (line.startsWith('*')) return <div key={lIdx} className="flex gap-2 items-start"><span className="text-indigo-600 font-black">•</span><span>{line.replace('*', '').trim()}</span></div>;
                              return <p key={lIdx}>{line}</p>;
                            })}
                          </div>
                        ) : (
                          <div className="text-center py-6 text-zinc-400">{curriculumAILogs}</div>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-50 dark:border-slate-850 mt-4 text-[10px] text-zinc-400 flex justify-between uppercase">
                      <span>Curriculum Intelligence Engine</span>
                      <span>Syllabi drift verifications</span>
                    </div>
                  </div>

                </div>
              )}

              {/* 4. STUDENT VERIFICATION & ACCESS CONTROL PORTAL */}
              {controlTab === 'verification' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Left Config parameters */}
                  <div className="lg:col-span-5 bg-[#0E131C] p-6 rounded-3xl border border-[#1E2536] shadow-sm space-y-4">
                    <div className="border-b pb-3">
                      <span className="text-[8px] uppercase tracking-widest font-black text-rose-500 block">Security and Compliance Settings</span>
                      <h3 className="font-serif font-bold text-white mt-1">SIS Integration Portal</h3>
                    </div>

                    <div className="space-y-4 text-xs">
                      <div className="bg-[#141B26] p-3.5 rounded-xl space-y-3">
                        <span className="text-[9px] uppercase font-black tracking-widest text-zinc-400 block">Active Verification Methods</span>
                        
                        <div className="space-y-2">
                          <label className="flex items-center gap-2.5 font-bold cursor-pointer">
                            <input type="checkbox" defaultChecked className="rounded border text-rose-600 accent-rose-600" />
                            <span>Student Registration Number Validation</span>
                          </label>
                          <label className="flex items-center gap-2.5 font-semibold cursor-pointer">
                            <input type="checkbox" defaultChecked className="rounded border text-rose-600 accent-rose-600" />
                            <span>Institutional Email Domain Check (.edu / .ac.ke)</span>
                          </label>
                          <label className="flex items-center gap-2.5 font-semibold cursor-pointer">
                            <input type="checkbox" defaultChecked className="rounded border text-rose-600 accent-rose-600" />
                            <span>Sovereign Identity verification logs (Passport / ID)</span>
                          </label>
                          <label className="flex items-center gap-2.5 font-semibold cursor-pointer">
                            <input type="checkbox" defaultChecked={false} className="rounded border text-rose-600 accent-rose-600" />
                            <span>OTP (One-Time Password) Token Checks</span>
                          </label>
                        </div>
                      </div>

                      {/* Display access rules map */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-black uppercase text-zinc-400 block">Access Rules Architecture</span>
                        <div className="border rounded-xl divide-y">
                          <div className="p-2 flex justify-between">
                            <span className="font-bold">Verified Student</span>
                            <span className="text-emerald-600 font-black">Full access (all catalogs)</span>
                          </div>
                          <div className="p-2 flex justify-between">
                            <span className="font-bold">Alumni Status</span>
                            <span className="text-indigo-600 font-bold">Selected resources, slides</span>
                          </div>
                          <div className="p-2 flex justify-between">
                            <span className="font-bold">Public/Visitor</span>
                            <span className="text-zinc-400">Free publications ONLY</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Live verification records logs */}
                  <div className="lg:col-span-7 bg-[#0E131C] p-6 rounded-3xl border border-[#1E2536] shadow-sm flex flex-col justify-between">
                    <div>
                      <h4 className="text-[10px] uppercase font-black text-zinc-400 tracking-wider pb-2 border-b flex justify-between">
                        <span>Digital Registry Logs list</span>
                        <span className="text-emerald-600 animate-pulse">Running checks</span>
                      </h4>

                      <div className="space-y-2 mt-4 max-h-56 overflow-y-auto font-mono text-[11px] leading-relaxed pr-1">
                        {verificationLogs.map((log, idx) => (
                          <div key={idx} className={`p-2.5 rounded-lg border leading-relaxed ${
                            log.startsWith('SUCCESS') 
                              ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-150 text-emerald-700 dark:text-emerald-300 font-bold font-sans' 
                              : log.startsWith('API') 
                              ? 'bg-indigo-50/40 dark:bg-indigo-950/20 border-indigo-100 text-indigo-700 dark:text-indigo-300' 
                              : 'bg-[#141B26] border-slate-100 text-zinc-400'
                          }`}>
                            {log}
                          </div>
                        ))}
                      </div>

                      {/* Quick mock registration verification button */}
                      <div className="mt-6 flex justify-end">
                        <button
                          onClick={() => {
                            setVerificationLogs(prev => [
                              ...prev,
                              `SUCCESS: External verification request validated. Student Registry: "Sarah Mwangi" (authorized at 2026-06-20). Code: AUTH-TRUE`
                            ]);
                            setStatusNotice('SIS authorization check recorded in live registry logs.');
                            setTimeout(() => setStatusNotice(null), 4000);
                          }}
                          className="bg-slate-950 text-white text-xs font-black px-4 py-2 rounded-xl"
                        >
                          Trigger Simulated SIS Request
                        </button>
                      </div>
                    </div>

                    <div className="pt-4 border-t mt-4 text-[10px] text-zinc-400 flex justify-between uppercase">
                      <span>Sovereign Identity Locker</span>
                      <span>Verified Active session counters</span>
                    </div>
                  </div>

                </div>
              )}

              {/* 5. COGNISACRA KNOWLEDGE GRAPH CONFIG */}
              {controlTab === 'graph' && (
                <div className="bg-[#0E131C] p-6 rounded-3xl border border-[#1E2536] shadow-sm space-y-6">
                  
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pb-4 border-b">
                    <div>
                      <span className="bg-indigo-50 text-indigo-700 text-xs font-black uppercase px-2 py-0.5 rounded">The Killer Feature</span>
                      <h3 className="font-serif font-bold text-lg text-white mt-1">CogniSacra AI Knowledge Graph</h3>
                      <p className="text-xs text-zinc-400">Search queries mapped immediately to multi-axis node connections (Books, Papers, Experts, Videos).</p>
                    </div>

                    <div className="flex gap-2 w-full lg:w-96">
                      <input
                        type="text"
                        placeholder="Search related terms..."
                        value={graphQuery}
                        onChange={(e) => setGraphQuery(e.target.value)}
                        className="flex-1 text-xs px-3 py-1.5 rounded-xl border text-zinc-200 dark:text-white bg-[#141B26]"
                      />
                      <button
                        onClick={() => handleCompileGraph()}
                        disabled={isBuildingGraph}
                        className="bg-slate-900 text-white font-bold text-xs px-4 py-2 rounded-xl transition shrink-0"
                      >
                        {isBuildingGraph ? 'Mapping...' : 'Cluster Axis'}
                      </button>
                    </div>
                  </div>

                  {/* Dynamic SVG topological mapping graph */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    
                    {/* SVG canvas */}
                    <div className="lg:col-span-8 bg-[#141B26] rounded-3xl border flex items-center justify-center relative min-h-[380px] p-2">
                      {isBuildingGraph ? (
                        <div className="text-center py-24 space-y-2">
                          <div className="h-6 w-6 border-2 border-indigo-650 border-t-transparent rounded-full animate-spin mx-auto" />
                          <span className="text-xs text-zinc-500 font-extrabold uppercase animate-pulse block">Computing multi-axis cluster maps...</span>
                        </div>
                      ) : customGraphNodes.length > 0 ? (
                        <div className="w-full h-full relative">
                          <div className="absolute top-3 left-3 flex gap-2 text-[10px] bg-[#0E131C] text-emerald-400 border border-[#1E2536] px-2.5 py-1 rounded-lg font-mono">
                            <span className="h-2 w-2 rounded-full bg-indigo-500 my-auto animate-pulse" />
                            <span className="font-mono uppercase font-black text-zinc-400">Topology Graph Connected</span>
                          </div>

                          <svg width="100%" height="340" viewBox="0 0 500 400" className="mx-auto block max-w-lg">
                            {/* Render Lines */}
                            {customGraphNodes.map(node => {
                              if (node.id === 'center') return null;
                              return (
                                <line
                                  key={node.id}
                                  x1={250}
                                  y1={210}
                                  x2={node.x}
                                  y2={node.y}
                                  stroke={selectedGraphNode?.id === node.id ? '#e11d48' : '#cbd5e1'}
                                  strokeWidth={selectedGraphNode?.id === node.id ? 2.5 : 1}
                                  strokeDasharray={selectedGraphNode?.id === node.id ? '0' : '4 4'}
                                  className="transition-all duration-300"
                                />
                              );
                            })}

                            {/* Render Nodes */}
                            {customGraphNodes.map(node => {
                              const isCenter = node.id === 'center';
                              const isSelected = selectedGraphNode?.id === node.id;
                              return (
                                <g
                                  key={node.id}
                                  transform={`translate(${node.x}, ${node.y})`}
                                  onClick={() => setSelectedGraphNode(node)}
                                  className="cursor-pointer group"
                                >
                                  <circle
                                    r={isCenter ? 26 : 14}
                                    fill={isSelected ? '#e11d48' : isCenter ? '#1e1b4b' : '#ffffff'}
                                    stroke={isSelected ? '#fda4af' : '#cbd5e1'}
                                    strokeWidth={isSelected ? 3.5 : 1.5}
                                    className="transition-all"
                                  />
                                  <text
                                    y={isCenter ? 38 : 24}
                                    textAnchor="middle"
                                    className="text-[9.5px] font-bold fill-slate-800 dark:fill-slate-100"
                                  >
                                    {node.label.length > 18 ? node.label.substring(0, 16) + '...' : node.label}
                                  </text>
                                </g>
                              );
                            })}
                          </svg>
                        </div>
                      ) : (
                        <div className="text-center py-20 text-zinc-500 font-bold flex flex-col items-center justify-center gap-2">
                          <Network size={32} className="opacity-40 animate-bounce" />
                          <p className="text-xs">Type a search prompt query and click Cluster Axis to compute nodes mapping.</p>
                          <button
                            onClick={() => handleCompileGraph()}
                            className="text-xs text-indigo-600 font-black uppercase mt-3 hover:underline"
                          >
                            Load Pre-built Ecosystem Node Path
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Node Metadata drawer preview */}
                    <div className="lg:col-span-4 bg-[#141B26] p-5 rounded-3xl border flex flex-col justify-between min-h-[300px]">
                      <div>
                        <h4 className="text-[10px] uppercase font-black text-zinc-400 tracking-wider pb-2 border-b">
                          Cluster Node Metadata
                        </h4>

                        {selectedGraphNode ? (
                          <div className="space-y-4 mt-4 text-xs font-semibold">
                            <div className="space-y-1">
                              <span className="bg-slate-105 dark:bg-slate-800 text-[8px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded text-indigo-600 block w-max">
                                {selectedGraphNode.type}
                              </span>
                              <h5 className="font-bold text-white">{selectedGraphNode.label}</h5>
                              <p className="text-[10.5px] text-zinc-400">{selectedGraphNode.institution}</p>
                            </div>

                            <div className="p-3 bg-[#141B26] rounded-xl border text-[11px] text-zinc-300 leading-relaxed italic">
                              <span className="text-[9px] uppercase font-black font-sans block text-rose-600">Sovereign Citation Code</span>
                              "{selectedGraphNode.citation}"
                            </div>
                            
                            <p className="text-[10.5px] text-zinc-400 leading-relaxed">
                              This element has been successfully parsed into your central curriculum knowledge indexes to map accreditation and study prerequisites.
                            </p>
                          </div>
                        ) : (
                          <div className="py-20 text-center text-zinc-500 text-xs">
                            <HelpCircle size={28} className="mx-auto opacity-35 mb-2" />
                            Click any network node inside our central SVG canvas to inspect core citations, metadata and parent files easily.
                          </div>
                        )}
                      </div>

                      <div className="p-3 bg-rose-50/40 text-[9px] text-rose-700 font-bold rounded-xl text-center leading-relaxed mt-4">
                        💡 Connecting materials across 12 African Universities in Nairobi, Accra, and South Africa.
                      </div>
                    </div>

                  </div>

                </div>
              )}

            </div>

          </div>
      </div>

    </div>
  );
}
