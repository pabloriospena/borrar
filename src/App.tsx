/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Terminal, Server, Cloud, Cpu, Database, ShieldCheck, GitBranch, 
  Workflow, Activity, Send, CheckCircle2, ArrowRight, ExternalLink, 
  Download, Sparkles, Layers, CpuIcon, Network, HardDrive, 
  Check, X, RefreshCw, AlertTriangle, Play, MessageSquare, User, Briefcase, GraduationCap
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
    title: 'CloudScaler Pro: Orquestador de Infraestructura Global',
    category: 'cloud',
    description: 'Plataforma de despliegue automatizado y auto-scaling multinube sobre Kubernetes con failover geográfico en tiempo real.',
    metrics: '99.999% Uptime · 4.2M req/s',
    image: '/src/assets/images/project_cloud_scaler_1796130548169.jpg',
    tech: ['Kubernetes', 'Terraform', 'Go', 'AWS EKS', 'Prometheus'],
    architecture: 'Arquitectura multi-región activa-activa con balanceo de carga Anycast y sincronización de estado en base de datos distribuida.',
    challenges: 'Reducción de latencia inter-región en un 42% y automatización completa del aprovisionamiento mediante IaC modular.'
  },
  {
    id: 'ai-pipeline',
    title: 'NeuralFlow: Pipeline de Datos e Inferencia Distribuida',
    category: 'ai',
    description: 'Sistema de procesamiento de flujos de datos a gran escala e inferencia de modelos de lenguaje con baja latencia y colas Kafka.',
    metrics: '+350% Throughput · 18ms Latencia',
    image: '/src/assets/images/project_ai_pipeline_1796130548126.jpg',
    tech: ['Python', 'Apache Kafka', 'TensorRT', 'FastAPI', 'Docker'],
    architecture: 'Pipeline basado en eventos con particionamiento dinámico de tópicos Kafka y workers de inferencia en GPUs NVIDIA A100.',
    challenges: 'Optimización de la serialización de tensores y gestión de picos de tráfico en streaming sin pérdida de paquetes.'
  },
  {
    id: 'iot-mesh',
    title: 'EdgeMesh IoT: Pasarela Industrial y Telemetría Segura',
    category: 'iot',
    description: 'Sistema embebido y gateway industrial para recolección de telemetría en tiempo real desde 10,000+ sensores edge.',
    metrics: '10K+ Nodos · Cero Pérdida',
    image: '/src/assets/images/project_iot_mesh_1796130547773.jpg',
    tech: ['Rust', 'MQTT', 'gRPC', 'TimescaleDB', 'Docker Edge'],
    architecture: 'Arquitectura edge-to-cloud con almacenamiento local en búfer cifrado y sincronización resiliente ante caídas de red.',
    challenges: 'Garantizar la integridad de los datos en entornos industriales con conectividad intermitente y alta interferencia electromagnética.'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'all' | 'cloud' | 'backend' | 'ai' | 'iot'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Interactive Simulator State
  const [simState, setSimState] = useState<'idle' | 'running' | 'failover' | 'recovered'>('idle');
  const [simLogs, setSimLogs] = useState<string[]>([]);
  const [tps, setTps] = useState(1250);

  // AI Assistant State
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{role: 'user' | 'assistant', text: string}>>([
    { role: 'assistant', text: '¡Hola! Soy el asistente virtual de Pablo Ríos. Pregúntame sobre su experiencia en arquitectura de sistemas, tecnologías cloud, o sus proyectos destacados.' }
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
    setSimLogs(['[00:01] Inicializando clúster Kubernetes en AWS EKS...', '[00:02] Tráfico normal entrante: 1,250 TPS. Latencia: 14ms.']);
    setTps(1250);

    setTimeout(() => {
      setSimState('failover');
      setSimLogs(prev => [
        ...prev, 
        '[00:04] ⚠️ ALERTA: Nodo Primario US-East fuera de servicio (simulación de fallo de red).',
        '[00:05] Iniciando protocolo de conmutación por error (Failover automático a EU-Central)...'
      ]);
      setTps(450);
    }, 2500);

    setTimeout(() => {
      setSimState('recovered');
      setSimLogs(prev => [
        ...prev,
        '[00:07] ✅ Conmutación exitosa. Tráfico redirigido sin pérdida de datos.',
        '[00:08] Sistema estabilizado. TPS recuperado a 1,480. Latencia: 18ms.'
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
        setMessages(prev => [...prev, { role: 'assistant', text: 'Lo siento, hubo un problema al procesar la consulta.' }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', text: 'Error de conexión con el servidor de IA.' }]);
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
    <div className="min-h-screen bg-[#cecece] text-slate-900 font-sans selection:bg-slate-900 selection:text-white">
      
      {/* BARRA DE NAVEGACIÓN SUPERIOR */}
      <header className="sticky top-0 z-50 flex items-center justify-between gap-8 px-8 py-4 bg-[#cecece]/90 backdrop-blur-md border-b border-slate-400">
        <a href="#" className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-slate-900" />
          <span>Pablo Ríos</span>
          <span className="text-xs text-slate-700 font-mono font-normal">· Ingeniero de Sistemas</span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
          <a href="#proyectos" className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0">Proyectos</a>
          <a href="#arquitectura" className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0">Arquitectura</a>
          <a href="#experiencia" className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0">Experiencia</a>
          <a href="#habilidades" className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0">Habilidades</a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button 
            onClick={() => setAiChatOpen(!aiChatOpen)}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-900 bg-white/80 border border-slate-400 rounded-lg hover:bg-white transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-slate-900" />
            <span>Asistente IA</span>
          </button>
          <a 
            href="#contacto" 
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            Contactar
          </a>
        </div>
      </header>

      {/* SECCIÓN HERO */}
      <section className="relative px-6 lg:px-16 pt-16 pb-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-300 rounded-full text-xs text-slate-800 font-mono shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
            <span>Disponible para consultoría y proyectos cloud</span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.1] text-wrap balance">
            Arquitectura Cloud & <span className="text-slate-700 underline decoration-slate-400 decoration-2 underline-offset-8">Sistemas Distribuidos</span>
          </h1>

          <p className="text-base lg:text-lg text-slate-700 leading-relaxed max-w-xl">
            Ingeniero de Sistemas Senior especializado en el diseño de infraestructuras de misión crítica, microservicios tolerantes a fallos, computación distribuida y optimización de alto rendimiento.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a 
              href="#proyectos" 
              className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors shadow-md"
            >
              <span>Explorar Proyectos</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="#contacto" 
              className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
            >
              <span>Agendar Reunión</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-2xl overflow-hidden border border-slate-400 bg-white shadow-xl group">
            <img 
              src="/src/assets/images/hero_systems_architecture_1796130547828.jpg" 
              alt="Arquitectura de Sistemas" 
              className="w-full h-auto object-cover transform group-hover:scale-102 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none"></div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white font-mono bg-slate-950/80 backdrop-blur px-4 py-2.5 rounded-xl border border-slate-700">
              <span className="flex items-center gap-2 text-cyan-400">
                <Server className="w-4 h-4" />
                <span>Topología: Activa-Activa Multi-Región</span>
              </span>
              <span>K8s / Terraform / Go</span>
            </div>
          </div>
        </div>
      </section>

      {/* MÉTRICAS KPI */}
      <section className="border-y border-slate-400 bg-white/50 backdrop-blur py-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-1">
            <div className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-mono tabular-nums">99.999%</div>
            <div className="text-xs text-slate-600 tracking-wide uppercase font-semibold">Disponibilidad SLA</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-mono tabular-nums">50M+</div>
            <div className="text-xs text-slate-600 tracking-wide uppercase font-semibold">Solicitudes Diarias</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-mono tabular-nums">15+</div>
            <div className="text-xs text-slate-600 tracking-wide uppercase font-semibold">Sistemas en Producción</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-mono tabular-nums">8+ Años</div>
            <div className="text-xs text-slate-600 tracking-wide uppercase font-semibold">Experiencia Senior</div>
          </div>
        </div>
      </section>

      {/* PROYECTOS BENTO GRID */}
      <section id="proyectos" className="py-24 px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <span className="text-slate-700 text-xs font-mono tracking-widest uppercase font-bold">Portafolio Técnico</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight">Sistemas y Arquitecturas Destacadas</h2>
          </div>

          {/* PESTAÑAS DE FILTRO */}
          <div className="flex items-center gap-1.5 p-1.5 bg-white border border-slate-300 rounded-xl overflow-x-auto shadow-sm">
            <button 
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${activeTab === 'all' ? 'bg-slate-900 text-white font-semibold' : 'text-slate-700 hover:text-slate-950'}`}
            >
              Todos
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
                <span className="text-xs font-semibold text-slate-900 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Detalles</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SIMULADOR DE SISTEMAS */}
      <section id="arquitectura" className="py-24 px-6 lg:px-16 max-w-7xl mx-auto border-t border-slate-400">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-slate-700 text-xs font-mono tracking-widest uppercase font-bold">Laboratorio Interactivo</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight">Simulador de Resiliencia y Conmutación por Error</h2>
            <p className="text-slate-700 text-base leading-relaxed">
              Prueba en tiempo real cómo nuestros sistemas distribuidos detectan fallos de infraestructura y ejecutan un failover automático sin interrupción para los usuarios.
            </p>
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-slate-200 text-slate-900 rounded-lg mt-1"><ShieldCheck className="w-5 h-5" /></div>
                <div>
                  <h4 className="text-slate-900 font-semibold text-sm">Alta Disponibilidad Activa-Activa</h4>
                  <p className="text-xs text-slate-600">Ruteo inteligente de tráfico Anycast basado en salud de nodos.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-slate-200 text-slate-900 rounded-lg mt-1"><Activity className="w-5 h-5" /></div>
                <div>
                  <h4 className="text-slate-900 font-semibold text-sm">Monitoreo y Telemetría Prometheus</h4>
                  <p className="text-xs text-slate-600">Métricas de latencia y throughput actualizadas instantáneamente.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button 
                onClick={runSimulation}
                disabled={simState === 'running'}
                className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-50 shadow-md"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>{simState === 'running' ? 'Simulando incidente...' : 'Ejecutar Simulación de Fallo'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900 text-slate-100 border border-slate-700 rounded-2xl p-6 font-mono text-sm shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-xs text-slate-400 ml-2">cluster-monitor-us-east.log</span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="text-slate-400">Throughput:</span>
                <span className="text-cyan-400 font-bold tabular-nums">{tps} TPS</span>
              </div>
            </div>

            <div className="py-6 space-y-3 min-h-[220px]">
              {simState === 'idle' && (
                <div className="text-slate-400 text-center py-12">
                  Haz clic en "Ejecutar Simulación de Fallo" para probar la respuesta del clúster ante la caída de un nodo principal.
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
                <span className={`w-2 h-2 rounded-full ${simState === 'failover' ? 'bg-amber-500 animate-ping' : simState === 'recovered' ? 'bg-emerald-500' : 'bg-cyan-400'}`}></span>
                <span>Estado Clúster: {simState === 'idle' ? 'Normal (Saludable)' : simState === 'running' ? 'Operativo' : simState === 'failover' ? 'Failover en curso' : 'Recuperado 100%'}</span>
              </span>
              <span>AWS EKS · Multi-AZ</span>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCIA Y TRAYECTORIA */}
      <section id="experiencia" className="py-24 px-6 lg:px-16 max-w-7xl mx-auto border-t border-slate-400">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-slate-700 text-xs font-mono tracking-widest uppercase font-bold">Trayectoria Profesional</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight">Experiencia y Liderazgo Técnico</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-slate-300 rounded-2xl p-8 space-y-4 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-700 font-mono font-semibold">2023 - Presente</span>
              <Briefcase className="w-5 h-5 text-slate-900" />
            </div>
            <h3 className="text-xl font-bold text-slate-950">Lead Cloud Architect</h3>
            <p className="text-sm font-medium text-slate-800">CloudScale Global Technologies</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Liderazgo de arquitectura para plataformas fintech de alto tráfico. Migración exitosa de monolito a arquitectura de microservicios en Kubernetes.
            </p>
          </div>

          <div className="bg-white border border-slate-300 rounded-2xl p-8 space-y-4 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-700 font-mono font-semibold">2020 - 2023</span>
              <Server className="w-5 h-5 text-slate-900" />
            </div>
            <h3 className="text-xl font-bold text-slate-950">Senior DevOps & Systems Engineer</h3>
            <p className="text-sm font-medium text-slate-800">DataCore Systems</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Diseño de pipelines CI/CD automatizados, gestión de infraestructura con Terraform e implementación de observabilidad con Prometheus y Grafana.
            </p>
          </div>

          <div className="bg-white border border-slate-300 rounded-2xl p-8 space-y-4 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-700 font-mono font-semibold">2018 - 2020</span>
              <Terminal className="w-5 h-5 text-slate-900" />
            </div>
            <h3 className="text-xl font-bold text-slate-950">Backend Software Engineer</h3>
            <p className="text-sm font-medium text-slate-800">InnovaSoft Solutions</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Desarrollo de servicios backend en Go y Python, optimización de consultas SQL en PostgreSQL y diseño de APIs REST y gRPC.
            </p>
          </div>
        </div>
      </section>

      {/* HABILIDADES Y CERTIFICACIONES */}
      <section id="habilidades" className="py-24 px-6 lg:px-16 max-w-7xl mx-auto border-t border-slate-400">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <span className="text-slate-700 text-xs font-mono tracking-widest uppercase font-bold">Stack Tecnológico</span>
            <h2 className="text-3xl font-bold text-slate-950 tracking-tight">Competencias Técnicas</h2>
            
            <div className="space-y-4 pt-2">
              <div>
                <div className="flex justify-between text-sm mb-1 font-mono">
                  <span className="text-slate-800 font-medium">Cloud & DevOps (AWS, Kubernetes, Terraform)</span>
                  <span className="text-slate-950 font-bold">98%</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
                  <div className="h-full bg-slate-900 rounded-full w-[98%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1 font-mono">
                  <span className="text-slate-800 font-medium">Backend Engineering (Go, Python, Node.js)</span>
                  <span className="text-slate-950 font-bold">95%</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
                  <div className="h-full bg-slate-900 rounded-full w-[95%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1 font-mono">
                  <span className="text-slate-800 font-medium">Bases de Datos & Streaming (PostgreSQL, Kafka, Redis)</span>
                  <span className="text-slate-950 font-bold">92%</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
                  <div className="h-full bg-slate-900 rounded-full w-[92%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1 font-mono">
                  <span className="text-slate-800 font-medium">Ciberseguridad & Redes (Zero Trust, VPN, gRPC)</span>
                  <span className="text-slate-950 font-bold">90%</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
                  <div className="h-full bg-slate-900 rounded-full w-[90%]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <span className="text-slate-700 text-xs font-mono tracking-widest uppercase font-bold">Credenciales Oficiales</span>
            <h2 className="text-3xl font-bold text-slate-950 tracking-tight">Certificaciones Cloud</h2>

            <div className="space-y-4 pt-2">
              <div className="p-5 bg-white border border-slate-300 rounded-xl flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 text-slate-900 rounded-lg"><Cloud className="w-6 h-6" /></div>
                  <div>
                    <h4 className="text-slate-900 font-semibold">AWS Certified Solutions Architect – Professional</h4>
                    <p className="text-xs text-slate-600 font-mono mt-0.5">Amazon Web Services · Vigente</p>
                  </div>
                </div>
                <ShieldCheck className="w-5 h-5 text-slate-900" />
              </div>

              <div className="p-5 bg-white border border-slate-300 rounded-xl flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 text-slate-900 rounded-lg"><Server className="w-6 h-6" /></div>
                  <div>
                    <h4 className="text-slate-900 font-semibold">Certified Kubernetes Administrator (CKA)</h4>
                    <p className="text-xs text-slate-600 font-mono mt-0.5">Cloud Native Computing Foundation</p>
                  </div>
                </div>
                <ShieldCheck className="w-5 h-5 text-slate-900" />
              </div>

              <div className="p-5 bg-white border border-slate-300 rounded-xl flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 text-slate-900 rounded-lg"><Cpu className="w-6 h-6" /></div>
                  <div>
                    <h4 className="text-slate-900 font-semibold">Google Cloud Professional Cloud Architect</h4>
                    <p className="text-xs text-slate-600 font-mono mt-0.5">Google Cloud Platform</p>
                  </div>
                </div>
                <ShieldCheck className="w-5 h-5 text-slate-900" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN CONTACTO */}
      <section id="contacto" className="py-24 px-6 lg:px-16 max-w-4xl mx-auto border-t border-slate-400">
        <div className="bg-white border border-slate-300 rounded-3xl p-8 lg:p-12 shadow-xl">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
            <span className="text-slate-700 text-xs font-mono tracking-widest uppercase font-bold">Iniciemos Conversación</span>
            <h2 className="text-3xl font-bold text-slate-950 tracking-tight">¿Tienes un proyecto o desafío de ingeniería?</h2>
            <p className="text-slate-600 text-sm">
              Escríbeme para discutir requerimientos de arquitectura cloud, auditoría de sistemas o consultoría técnica.
            </p>
          </div>

          {formSubmitted ? (
            <div className="text-center py-12 space-y-4 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="w-12 h-12 bg-slate-200 text-slate-900 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-950">¡Mensaje enviado con éxito!</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Gracias por contactarme. Revisaré tu mensaje y te responderé a la brevedad posible.
              </p>
              <button 
                onClick={() => setFormSubmitted(false)}
                className="px-5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors shadow-sm"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-700 font-semibold">Nombre completo</label>
                  <input 
                    type="text" 
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 transition-colors text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-700 font-semibold">Correo electrónico</label>
                  <input 
                    type="email" 
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="carlos@empresa.com"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 transition-colors text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-700 font-semibold">Mensaje / Detalles del proyecto</label>
                <textarea 
                  required
                  rows={4}
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  placeholder="Describe los requerimientos técnicos o el alcance del proyecto..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 transition-colors text-sm resize-none"
                ></textarea>
              </div>

              <div className="text-center">
                <button 
                  type="submit"
                  className="w-full md:w-auto px-8 py-3.5 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-colors shadow-md"
                >
                  Enviar Mensaje
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* PIE DE PÁGINA */}
      <footer className="border-t border-slate-400 py-12 px-6 lg:px-16 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-700">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-slate-900" />
          <span className="text-slate-900 font-semibold">Pablo Ríos</span>
          <span>· Ingeniero de Sistemas & Arquitecto Cloud</span>
        </div>
        <div className="flex items-center gap-6 font-medium">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-slate-950 transition-colors">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-slate-950 transition-colors">LinkedIn</a>
          <a href="mailto:pablo.rios@systems.dev" className="hover:text-slate-950 transition-colors">Email</a>
        </div>
        <div>
          © {new Date().getFullYear()} Todos los derechos reservados.
        </div>
      </footer>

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
              <span className="text-xs font-mono text-slate-700 uppercase tracking-widest font-bold">Detalles del Sistema</span>
              <h2 className="text-2xl font-bold text-slate-950">{selectedProject.title}</h2>
            </div>

            <div className="aspect-video rounded-xl overflow-hidden border border-slate-300 bg-slate-900">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-mono text-slate-700 uppercase mb-1 font-bold">Descripción</h4>
                <p className="text-sm text-slate-700 leading-relaxed">{selectedProject.description}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-slate-700 uppercase mb-1 font-bold">Arquitectura</h4>
                <p className="text-sm text-slate-700 leading-relaxed">{selectedProject.architecture}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-slate-700 uppercase mb-1 font-bold">Reto Técnico & Solución</h4>
                <p className="text-sm text-slate-700 leading-relaxed">{selectedProject.challenges}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-slate-700 uppercase mb-2 font-bold">Tecnologías</h4>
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
                className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-colors shadow-sm"
              >
                Cerrar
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
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-bold">Asistente IA de Pablo</span>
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
                <div className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${m.role === 'user' ? 'bg-slate-900 text-white font-medium' : 'bg-white border border-slate-300 text-slate-800 shadow-sm'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {aiLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-300 p-3 rounded-2xl text-xs text-slate-600 flex items-center gap-2 shadow-sm">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-slate-900" />
                  <span>Generando respuesta experta...</span>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSendAi} className="p-3 bg-white border-t border-slate-300 flex gap-2">
            <input 
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Pregunta sobre su experiencia o proyectos..."
              className="flex-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-500 focus:outline-none focus:border-slate-900"
            />
            <button 
              type="submit"
              disabled={aiLoading}
              className="p-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-50 shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
