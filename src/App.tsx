/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Terminal, Server, Cloud, Cpu, Database, ShieldCheck, GitBranch, 
  Workflow, Activity, Send, CheckCircle2, ArrowRight, ExternalLink, 
  Download, Sparkles, Layers, CpuIcon, Network, HardDrive, 
  Check, X, RefreshCw, AlertTriangle, Play, MessageSquare, User, Briefcase, GraduationCap, Menu
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: 'cloud' | 'backend' | 'ai' | 'iot';
  description: string;
  metrics: string;
  image: string;
  tech: string[];
  architecture: string;
  challenges: string;
  demoUrl?: string;
}

const projects: Project[] = [
  {
    id: 'cloud-scaler',
    title: 'CloudScaler Pro: Orquestrador d\'Infraestructura Global',
    category: 'cloud',
    description: 'Plataforma de desplegament automatitzat i auto-scaling multinúvol sobre Kubernetes amb failover geogràfic en temps real.',
    metrics: '99.999% Uptime · 4.2M req/s',
    image: '/src/assets/images/project_cloud_scaler_1796130548169.jpg',
    tech: ['Kubernetes', 'Terraform', 'Go', 'AWS EKS', 'Prometheus'],
    architecture: 'Arquitectura multi-regió activa-activa amb balanceig de càrrega Anycast i sincronització d\'estat en base de dades distribuïda.',
    challenges: 'Reducció de latència inter-regió en un 42% i automatització completa de l\'aprovisionament mitjançant IaC modular.'
  },
  {
    id: 'ai-pipeline',
    title: 'NeuralFlow: Pipeline de Dades i Inferència Distribuïda',
    category: 'ai',
    description: 'Sistema de processament de fluxos de dades a gran escala i inferència de models de llenguatge amb baixa latència i cues Kafka.',
    metrics: '+350% Throughput · 18ms Latència',
    image: '/src/assets/images/project_ai_pipeline_1796130548126.jpg',
    tech: ['Python', 'Apache Kafka', 'TensorRT', 'FastAPI', 'Docker'],
    architecture: 'Pipeline basat en esdeveniments amb particionament dinàmic de tòpics Kafka i workers d\'inferència en GPUs NVIDIA A100.',
    challenges: 'Optimització de la serialització de tensors i gestió de pics de trànsit en streaming sense pèrdua de paquets.'
  },
  {
    id: 'iot-mesh',
    title: 'EdgeMesh IoT: Passarel·la Industrial i Telemetria Segura',
    category: 'iot',
    description: 'Sistema embebut i gateway industrial per a la recollida de telemetria en temps real des de 10.000+ sensors edge.',
    metrics: '10K+ Nodos · Zero Pèrdua',
    image: '/src/assets/images/project_iot_mesh_1796130547773.jpg',
    tech: ['Rust', 'MQTT', 'gRPC', 'TimescaleDB', 'Docker Edge'],
    architecture: 'Arquitectura edge-to-cloud amb emmagatzematge local en memòria cau xifrada i sincronització resilient davant caigudes de xarxa.',
    challenges: 'Garantir la integritat de les dades en entorns industrials amb connectivitat intermitent i alta interferència electromagnètica.'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'all' | 'cloud' | 'backend' | 'ai' | 'iot'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Interactive Simulator State
  const [simState, setSimState] = useState<'idle' | 'running' | 'failover' | 'recovered'>('idle');
  const [simLogs, setSimLogs] = useState<string[]>([]);
  const [tps, setTps] = useState(1250);

  // AI Assistant State
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{role: 'user' | 'assistant', text: string}>>([
    { role: 'assistant', text: '¡Hola! Sóc l\'assistent virtual de Pablo Ríos. Pregunta\'m sobre la seva experiència en arquitectura de sistemes, tecnologies cloud, o els seus projectes destacats.' }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Contact Form State
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  const runSimulation = () => {
    setSimState('running');
    setSimLogs(['[00:01] Inicialitzant clúster Kubernetes a AWS EKS...', '[00:02] Trànsit normal entrant: 1,250 TPS. Latència: 14ms.']);
    setTps(1250);

    setTimeout(() => {
      setSimState('failover');
      setSimLogs(prev => [
        ...prev, 
        '[00:04] ⚠️ ALERTA: Node Primari US-East fora de servei (simulació de fallada de xarxa).',
        '[00:05] Iniciant protocol de commutació per error (Failover automàtic a EU-Central)...'
      ]);
      setTps(450);
    }, 2500);

    setTimeout(() => {
      setSimState('recovered');
      setSimLogs(prev => [
        ...prev,
        '[00:07] ✅ Commutació reeixida. Trànsit redirigit sense pèrdua de dades.',
        '[00:08] Sistema estabilitzat. TPS recuperat a 1,480. Latència: 18ms.'
      ]);
      setTps(1480);
    }, 5000);
  };

  const handleSendAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim() || aiLoading) return;

    const userMsg = inputQuery.trim();
    setInputQuery('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setAiLoading(true);

    try {
      const res = await fetch('/api/ask-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMsg })
      });
      const data = await res.json();
      if (res.ok) {
        setMessages(prev => [...prev, { role: 'assistant', text: data.text }]);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', text: 'Ho sento, hi ha hagut un problema en processar la consulta.' }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', text: 'Error de connexió amb el servidor d\'IA.' }]);
    } finally {
      setAiLoading(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) return;
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#cecece] text-slate-900 font-sans selection:bg-rose-600 selection:text-white flex flex-col lg:flex-row">
      
      {/* MOBILE TOP BAR WITH HAMBURGER */}
      <div className="lg:hidden flex items-center justify-between px-6 py-4 bg-[#cecece] border-b border-slate-400 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-rose-700" />
          <span className="font-bold text-slate-950">Pablo Ríos</span>
        </div>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 bg-white border border-slate-300 rounded-lg text-slate-800"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-[#cecece]/95 backdrop-blur-md p-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-400">
              <span className="font-bold text-slate-950 text-lg">Pablo Ríos</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 bg-white rounded-lg border border-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="space-y-4 font-medium text-slate-800">
              <a href="#proyectos" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-rose-700">Projectes</a>
              <a href="#arquitectura" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-rose-700">Arquitectura</a>
              <a href="#experiencia" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-rose-700">Experiència</a>
              <a href="#habilidades" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-rose-700">Habilitats</a>
              <a href="#contacto" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-rose-700">Contacte</a>
            </nav>
          </div>
          <div className="space-y-3">
            <button 
              onClick={() => { setAiChatOpen(true); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center gap-2 py-3 bg-white border border-slate-400 rounded-xl text-xs font-semibold text-slate-900"
            >
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Assistent IA</span>
            </button>
          </div>
        </div>
      )}

      {/* SIDEBAR NAVIGATION (DESKTOP) */}
      <aside className="hidden lg:flex w-72 bg-[#cecece] border-r border-slate-400 h-screen sticky top-0 flex-col justify-between p-8 z-40 shrink-0 shadow-sm">
        <div className="space-y-8">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-rose-700 font-mono text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              <span>Online</span>
            </div>
            <h1 className="text-xl font-extrabold text-slate-950 tracking-tight">Pablo Ríos</h1>
            <p className="text-xs text-slate-700 font-mono">Enginyer de Sistemes & Cloud</p>
          </div>

          <nav className="space-y-2 text-sm font-medium text-slate-700">
            <a href="#proyectos" className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-white hover:text-slate-950 transition-colors border border-transparent hover:border-slate-300">
              <Workflow className="w-4 h-4 text-rose-700" />
              <span>Projectes</span>
            </a>
            <a href="#arquitectura" className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-white hover:text-slate-950 transition-colors border border-transparent hover:border-slate-300">
              <Server className="w-4 h-4 text-emerald-700" />
              <span>Arquitectura</span>
            </a>
            <a href="#experiencia" className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-white hover:text-slate-950 transition-colors border border-transparent hover:border-slate-300">
              <Briefcase className="w-4 h-4 text-rose-700" />
              <span>Experiència</span>
            </a>
            <a href="#habilidades" className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-white hover:text-slate-950 transition-colors border border-transparent hover:border-slate-300">
              <Cpu className="w-4 h-4 text-emerald-700" />
              <span>Habilitats</span>
            </a>
            <a href="#contacto" className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-white hover:text-slate-950 transition-colors border border-transparent hover:border-slate-300">
              <Send className="w-4 h-4 text-rose-700" />
              <span>Contacte</span>
            </a>
          </nav>
        </div>

        <div className="space-y-4 pt-6 border-t border-slate-400">
          <button 
            onClick={() => setAiChatOpen(!aiChatOpen)}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 hover:bg-slate-50 transition-colors shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Assistent IA</span>
          </button>
          <div className="text-[11px] text-slate-600 text-center font-mono">
            © {new Date().getFullYear()} Pablo Ríos
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-x-hidden">
        
        {/* HERO SECTION */}
        <section className="relative px-6 lg:px-16 pt-16 pb-20 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-300 rounded-full text-xs text-slate-800 font-mono shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              <span className="font-semibold text-emerald-800">Disponible per a consultoria i projectes cloud</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.1] text-wrap balance">
              Arquitectura Cloud & <span className="text-rose-700 underline decoration-emerald-600 decoration-3 underline-offset-8">Sistemes Distribuïts</span>
            </h1>

            <p className="text-base lg:text-lg text-slate-700 leading-relaxed max-w-xl">
              Enginyer de Sistemes Sènior especialitzat en el disseny d'infraestructures de missió crítica, microserveis toleraents a fallades, computació distribuïda i optimització d'alt rendiment.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a 
                href="#proyectos" 
                className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-rose-700 rounded-xl hover:bg-rose-800 transition-colors shadow-md"
              >
                <span>Explorar Projectes</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#contacto" 
                className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
              >
                <span>Agendar Reunió</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-slate-400 bg-white shadow-xl group">
              <img 
                src="/src/assets/images/hero_systems_architecture_1796130547828.jpg" 
                alt="Arquitectura de Sistemes" 
                className="w-full h-auto object-cover transform group-hover:scale-102 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white font-mono bg-slate-950/80 backdrop-blur px-4 py-2.5 rounded-xl border border-slate-700">
                <span className="flex items-center gap-2 text-emerald-400">
                  <Server className="w-4 h-4" />
                  <span>Topologia: Activa-Activa Multi-Regió</span>
                </span>
                <span>K8s / Terraform / Go</span>
              </div>
            </div>
          </div>
        </section>

        {/* MÉTRICAS KPI */}
        <section className="border-y border-slate-400 bg-white/50 backdrop-blur py-10 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-1">
              <div className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-mono tabular-nums">99.999%</div>
              <div className="text-xs text-emerald-800 tracking-wide uppercase font-bold">Disponibilitat SLA</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-mono tabular-nums">50M+</div>
              <div className="text-xs text-rose-800 tracking-wide uppercase font-bold">Sol·licituds Diàries</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-mono tabular-nums">15+</div>
              <div className="text-xs text-emerald-800 tracking-wide uppercase font-bold">Sistemes en Producció</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-mono tabular-nums">8+ Anys</div>
              <div className="text-xs text-rose-800 tracking-wide uppercase font-bold">Experiència Sènior</div>
            </div>
          </div>
        </section>

        {/* PROYECTOS BENTO GRID */}
        <section id="proyectos" className="py-24 px-6 lg:px-16 max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-2">
              <span className="text-rose-700 text-xs font-mono tracking-widest uppercase font-bold">Portafoli Tècnic</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight">Sistemes i Arquitectures Destacades</h2>
            </div>

            {/* PESTAÑAS DE FILTRO */}
            <div className="flex items-center gap-1.5 p-1.5 bg-white border border-slate-300 rounded-xl overflow-x-auto shadow-sm">
              <button 
                onClick={() => setActiveTab('all')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${activeTab === 'all' ? 'bg-slate-900 text-white font-semibold' : 'text-slate-700 hover:text-slate-950'}`}
              >
                Tots
              </button>
              <button 
                onClick={() => setActiveTab('cloud')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${activeTab === 'cloud' ? 'bg-slate-900 text-white font-semibold' : 'text-slate-700 hover:text-slate-950'}`}
              >
                Cloud & DevOps
              </button>
              <button 
                onClick={() => setActiveTab('backend')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${activeTab === 'backend' ? 'bg-slate-900 text-white font-semibold' : 'text-slate-700 hover:text-slate-950'}`}
              >
                Backend
              </button>
              <button 
                onClick={() => setActiveTab('ai')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${activeTab === 'ai' ? 'bg-slate-900 text-white font-semibold' : 'text-slate-700 hover:text-slate-950'}`}
              >
                IA & Data
              </button>
              <button 
                onClick={() => setActiveTab('iot')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${activeTab === 'iot' ? 'bg-slate-900 text-white font-semibold' : 'text-slate-700 hover:text-slate-950'}`}
              >
                IoT Edge
              </button>
            </div>
          </div>

          {/* CUADRÍCULA DE PROYECTOS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div 
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group bg-white border border-slate-300 rounded-2xl overflow-hidden hover:border-slate-500 transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-md"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 right-3 bg-slate-950/90 backdrop-blur px-3 py-1 rounded-full text-xs font-mono text-white border border-slate-700">
                      {project.metrics}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-slate-950 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-slate-200 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5 text-xs text-slate-600 font-mono">
                    {project.tech.slice(0, 3).map((t, i) => (
                      <span key={i}>{t}{i < 2 && ' · '}</span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-rose-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Detalls</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SIMULADOR DE SISTEMAS */}
        <section id="arquitectura" className="py-24 px-6 lg:px-16 max-w-6xl mx-auto border-t border-slate-400">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-emerald-700 text-xs font-mono tracking-widest uppercase font-bold">Laboratori Interactiu</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight">Simulador de Resiliència i Commutació per Error</h2>
              <p className="text-slate-700 text-base leading-relaxed">
                Prova en temps real com els nostres sistemes distribuïts detecten fallades d'infraestructura i executen un failover automàtic sense interrupció per als usuaris.
              </p>
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg mt-1"><ShieldCheck className="w-5 h-5" /></div>
                  <div>
                    <h4 className="text-slate-900 font-semibold text-sm">Alta Disponibilitat Activa-Activa</h4>
                    <p className="text-xs text-slate-600">Ruteig intel·ligent de trànsit Anycast basat en salut de nodes.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-rose-100 text-rose-800 rounded-lg mt-1"><Activity className="w-5 h-5" /></div>
                  <div>
                    <h4 className="text-slate-900 font-semibold text-sm">Monitorització i Telemetria Prometheus</h4>
                    <p className="text-xs text-slate-600">Mètriques de latència i throughput actualitzades instantàniament.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  onClick={runSimulation}
                  disabled={simState === 'running'}
                  className="flex items-center gap-2 px-6 py-3 bg-emerald-700 text-white font-semibold rounded-xl hover:bg-emerald-800 transition-colors disabled:opacity-50 shadow-md"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>{simState === 'running' ? 'Simulant incident...' : 'Executar Simulació de Fallada'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-900 text-slate-100 border border-slate-700 rounded-2xl p-6 font-mono text-sm shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-600"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-600"></div>
                  <span className="text-xs text-slate-400 ml-2">cluster-monitor-us-east.log</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-slate-400">Throughput:</span>
                  <span className="text-emerald-400 font-bold tabular-nums">{tps} TPS</span>
                </div>
              </div>

              <div className="py-6 space-y-3 min-h-[220px]">
                {simState === 'idle' && (
                  <div className="text-slate-400 text-center py-12">
                    Fes clic a "Executar Simulació de Fallada" per provar la resposta del clúster davant la caiguda d'un node principal.
                  </div>
                )}
                {simLogs.map((log, idx) => (
                  <div key={idx} className={`text-xs ${log.includes('⚠️') ? 'text-amber-400 font-bold' : log.includes('✅') ? 'text-emerald-400 font-bold' : 'text-slate-300'}`}>
                    {log}
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${simState === 'failover' ? 'bg-amber-500 animate-ping' : simState === 'recovered' ? 'bg-emerald-500' : 'bg-emerald-400'}`}></span>
                  <span>Estat Clúster: {simState === 'idle' ? 'Normal (Saludable)' : simState === 'running' ? 'Operatiu' : simState === 'failover' ? 'Failover en curs' : 'Recuperat 100%'}</span>
                </span>
                <span>AWS EKS · Multi-AZ</span>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCIA Y TRAYECTORIA */}
        <section id="experiencia" className="py-24 px-6 lg:px-16 max-w-6xl mx-auto border-t border-slate-400">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-rose-700 text-xs font-mono tracking-widest uppercase font-bold">Trajectòria Professional</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight">Experiència i Lideratge Tècnic</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-slate-300 rounded-2xl p-8 space-y-4 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-xs text-emerald-800 font-mono font-semibold">2023 - Present</span>
                <Briefcase className="w-5 h-5 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-slate-950">Lead Cloud Architect</h3>
              <p className="text-sm font-medium text-slate-800">CloudScale Global Technologies</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Lideratge d'arquitectura per a plataformes fintech d'alt trànsit. Migració reeixida de monòlit a arquitectura de microserveis en Kubernetes.
              </p>
            </div>

            <div className="bg-white border border-slate-300 rounded-2xl p-8 space-y-4 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-xs text-rose-800 font-mono font-semibold">2020 - 2023</span>
                <Server className="w-5 h-5 text-rose-700" />
              </div>
              <h3 className="text-xl font-bold text-slate-950">Senior DevOps & Systems Engineer</h3>
              <p className="text-sm font-medium text-slate-800">DataCore Systems</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Disseny de pipelines CI/CD automatitzats, gestió d'infraestructura amb Terraform i implementació d'observabilitat amb Prometheus i Grafana.
              </p>
            </div>

            <div className="bg-white border border-slate-300 rounded-2xl p-8 space-y-4 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-xs text-emerald-800 font-mono font-semibold">2018 - 2020</span>
                <Terminal className="w-5 h-5 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-slate-950">Backend Software Engineer</h3>
              <p className="text-sm font-medium text-slate-800">InnovaSoft Solutions</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Desenvolupament de serveis backend en Go i Python, optimització de consultes SQL en PostgreSQL i disseny d'APIs REST i gRPC.
              </p>
            </div>
          </div>
        </section>

        {/* HABILIDADES Y CERTIFICACIONES */}
        <section id="habilidades" className="py-24 px-6 lg:px-16 max-w-6xl mx-auto border-t border-slate-400">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <span className="text-emerald-700 text-xs font-mono tracking-widest uppercase font-bold">Stack Tecnològic</span>
              <h2 className="text-3xl font-bold text-slate-950 tracking-tight">Competències Tècniques</h2>
              
              <div className="space-y-4 pt-2">
                <div>
                  <div className="flex justify-between text-sm mb-1 font-mono">
                    <span className="text-slate-800 font-medium">Cloud & DevOps (AWS, Kubernetes, Terraform)</span>
                    <span className="text-emerald-700 font-bold">98%</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
                    <div className="h-full bg-emerald-600 rounded-full w-[98%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1 font-mono">
                    <span className="text-slate-800 font-medium">Backend Engineering (Go, Python, Node.js)</span>
                    <span className="text-rose-700 font-bold">95%</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
                    <div className="h-full bg-rose-600 rounded-full w-[95%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1 font-mono">
                    <span className="text-slate-800 font-medium">Bases de Dades & Streaming (PostgreSQL, Kafka, Redis)</span>
                    <span className="text-emerald-700 font-bold">92%</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
                    <div className="h-full bg-emerald-600 rounded-full w-[92%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1 font-mono">
                    <span className="text-slate-800 font-medium">Ciberseguretat & Xarxes (Zero Trust, VPN, gRPC)</span>
                    <span className="text-rose-700 font-bold">90%</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
                    <div className="h-full bg-rose-600 rounded-full w-[90%]"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <span className="text-emerald-700 text-xs font-mono tracking-widest uppercase font-bold">Credencials Oficials</span>
              <h2 className="text-3xl font-bold text-slate-950 tracking-tight">Certificacions Cloud</h2>

              <div className="space-y-4 pt-2">
                <div className="p-5 bg-white border border-slate-300 rounded-xl flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-emerald-100 text-emerald-800 rounded-lg"><Cloud className="w-6 h-6" /></div>
                    <div>
                      <h4 className="text-slate-900 font-semibold">AWS Certified Solutions Architect – Professional</h4>
                      <p className="text-xs text-slate-600 font-mono mt-0.5">Amazon Web Services · Vigent</p>
                    </div>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-emerald-700" />
                </div>

                <div className="p-5 bg-white border border-slate-300 rounded-xl flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-rose-100 text-rose-800 rounded-lg"><Server className="w-6 h-6" /></div>
                    <div>
                      <h4 className="text-slate-900 font-semibold">Certified Kubernetes Administrator (CKA)</h4>
                      <p className="text-xs text-slate-600 font-mono mt-0.5">Cloud Native Computing Foundation</p>
                    </div>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-rose-700" />
                </div>

                <div className="p-5 bg-white border border-slate-300 rounded-xl flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-emerald-100 text-emerald-800 rounded-lg"><Cpu className="w-6 h-6" /></div>
                    <div>
                      <h4 className="text-slate-900 font-semibold">Google Cloud Professional Cloud Architect</h4>
                      <p className="text-xs text-slate-600 font-mono mt-0.5">Google Cloud Platform</p>
                    </div>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-emerald-700" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN CONTACTO */}
        <section id="contacto" className="py-24 px-6 lg:px-16 max-w-4xl mx-auto border-t border-slate-400">
          <div className="bg-white border border-slate-300 rounded-3xl p-8 lg:p-12 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
              <span className="text-rose-700 text-xs font-mono tracking-widest uppercase font-bold">Iniciem Conversa</span>
              <h2 className="text-3xl font-bold text-slate-950 tracking-tight">¿Tens un projecte o desafiament d'enginyeria?</h2>
              <p className="text-slate-600 text-sm">
                Escriu-me per discutir requeriments d'arquitectura cloud, auditoria de sistemes o consultoria tècnica.
              </p>
            </div>

            {formSubmitted ? (
              <div className="text-center py-12 space-y-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-950">¡Missatge enviat amb èxit!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Gràcies per contactar-me. Revisaré el teu missatge i et respondré al més aviat possible.
                </p>
                <button 
                  onClick={() => setFormSubmitted(false)}
                  className="px-5 py-2 text-xs font-semibold text-white bg-rose-700 rounded-xl hover:bg-rose-800 transition-colors shadow-sm"
                >
                  Enviar un altre missatge
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-700 font-semibold">Nom complet</label>
                    <input 
                      type="text" 
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Ex. Carles Mendoza"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-rose-700 transition-colors text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-700 font-semibold">Correu electrònic</label>
                    <input 
                      type="email" 
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="carles@empresa.com"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-rose-700 transition-colors text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-700 font-semibold">Missatge / Detalls del projecte</label>
                  <textarea 
                    required
                    rows={4}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder="Descriu els requeriments tècnics o l'abast del projecte..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-rose-700 transition-colors text-sm resize-none"
                  ></textarea>
                </div>

                <div className="text-center">
                  <button 
                    type="submit"
                    className="w-full md:w-auto px-8 py-3.5 bg-rose-700 text-white font-semibold rounded-xl hover:bg-rose-800 transition-colors shadow-md"
                  >
                    Enviar Missatge
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* PIE DE PÁGINA */}
        <footer className="border-t border-slate-400 py-12 px-6 lg:px-16 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-700">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-rose-700" />
            <span className="text-slate-900 font-semibold">Pablo Ríos</span>
            <span>· Enginyer de Sistemes & Arquitecte Cloud</span>
          </div>
          <div className="flex items-center gap-6 font-medium">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-slate-950 transition-colors">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-slate-950 transition-colors">LinkedIn</a>
            <a href="mailto:pablo.rios@systems.dev" className="hover:text-slate-950 transition-colors">Email</a>
          </div>
          <div>
            © {new Date().getFullYear()} Tots els drets reservats.
          </div>
        </footer>

      </main>

      {/* MODAL DETALLES DE PROYECTO */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-300 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 space-y-6 shadow-2xl relative text-slate-900">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 bg-slate-100 text-slate-700 hover:text-slate-950 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-mono text-rose-700 uppercase tracking-widest font-bold">Detalls del Sistema</span>
              <h2 className="text-2xl font-bold text-slate-950">{selectedProject.title}</h2>
            </div>

            <div className="aspect-video rounded-xl overflow-hidden border border-slate-300 bg-slate-900">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-mono text-slate-700 uppercase mb-1 font-bold">Descripció</h4>
                <p className="text-sm text-slate-700 leading-relaxed">{selectedProject.description}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-slate-700 uppercase mb-1 font-bold">Arquitectura</h4>
                <p className="text-sm text-slate-700 leading-relaxed">{selectedProject.architecture}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-slate-700 uppercase mb-1 font-bold">Repte Tècnic & Solució</h4>
                <p className="text-sm text-slate-700 leading-relaxed">{selectedProject.challenges}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-slate-700 uppercase mb-2 font-bold">Tecnologies</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t, idx) => (
                    <span key={idx} className="px-3 py-1 bg-slate-100 border border-slate-300 rounded-lg text-xs font-mono text-slate-800">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <button 
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 bg-rose-700 hover:bg-rose-800 text-white rounded-xl text-xs font-semibold transition-colors shadow-sm"
              >
                Tancar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ASISTENTE IA (CHAT) */}
      {aiChatOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 bg-white border border-slate-300 rounded-2xl shadow-2xl flex flex-col h-[500px] overflow-hidden text-slate-900">
          <div className="flex items-center justify-between px-5 py-4 bg-slate-900 text-white border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-bold">Assistent IA de Pablo</span>
            </div>
            <button 
              onClick={() => setAiChatOpen(false)}
              className="text-slate-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-sm bg-slate-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${m.role === 'user' ? 'bg-rose-700 text-white font-medium' : 'bg-white border border-slate-300 text-slate-800 shadow-sm'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {aiLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-300 p-3 rounded-2xl text-xs text-slate-600 flex items-center gap-2 shadow-sm">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-rose-700" />
                  <span>Generant resposta experta...</span>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSendAi} className="p-3 bg-white border-t border-slate-300 flex gap-2">
            <input 
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Pregunta sobre la seva experiència..."
              className="flex-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-500 focus:outline-none focus:border-rose-700"
            />
            <button 
              type="submit"
              disabled={aiLoading}
              className="p-2 bg-rose-700 text-white rounded-xl hover:bg-rose-800 transition-colors disabled:opacity-50 shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
