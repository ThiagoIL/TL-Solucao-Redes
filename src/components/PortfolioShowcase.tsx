import React, { useState } from 'react';
import { 
  Server, Cpu, ShieldCheck, Terminal, Wrench, CheckCircle2, 
  ExternalLink, Layers, ArrowUpRight, Maximize2, X, Send, Sparkles 
} from 'lucide-react';
import { REAL_PROJECTS_GALLERY, COMPANY_INFO } from '../data/mockData';
import { ProjectCase, ProjectCategory } from '../types';
import { RackArmarioVisual } from './visuals/RackArmarioVisual';
import { EdgeRouterDashboardVisual } from './visuals/EdgeRouterDashboardVisual';
import { LinuxServerTerminalVisual } from './visuals/LinuxServerTerminalVisual';

export const PortfolioShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [activeModalProject, setActiveModalProject] = useState<ProjectCase | null>(null);

  const filteredProjects = REAL_PROJECTS_GALLERY.filter((project) => {
    if (selectedCategory === 'all') return true;
    return project.category === selectedCategory;
  });

  const renderProjectVisual = (type: ProjectCase['type']) => {
    switch (type) {
      case 'rack_setup':
        return <RackArmarioVisual />;
      case 'router_os':
      case 'switch_install':
        return <EdgeRouterDashboardVisual />;
      case 'server_terminal':
        return <LinuxServerTerminalVisual />;
      case 'field_work':
        return <RackArmarioVisual />;
      default:
        return <RackArmarioVisual />;
    }
  };

  return (
    <section id="projetos" className="py-16 sm:py-24 bg-slate-950 relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Casos Reais & Projetos Entregues
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Nossos Trabalhos e Infraestruturas em Produção
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
            Confira como aplicamos cabeamento estruturado, organização cirúrgica de racks, switches gerenciáveis e servidores Linux na prática.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {[
            { id: 'all', label: 'Todos os Cases' },
            { id: 'racks', label: 'Racks & Armários' },
            { id: 'vlans', label: 'VLANs & EdgeOS' },
            { id: 'switches', label: 'Switches L2+ Omada' },
            { id: 'servidores', label: 'Servidores Linux' },
            { id: 'cabeamento', label: 'Atendimento On-Site' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id as ProjectCategory)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                selectedCategory === tab.id
                  ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-900/50'
                  : 'bg-slate-900/90 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects List */}
        <div className="space-y-16">
          {filteredProjects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={project.id}
                className="bg-slate-900/80 border border-slate-800/90 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left or Right info column (5 cols) */}
                  <div className={`lg:col-span-5 space-y-4 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-blue-950 text-cyan-400 border border-blue-800">
                        {project.tag}
                      </span>
                      <span className="text-xs font-mono text-slate-500">Padrão TL Soluções</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Context callout */}
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 text-xs text-slate-400">
                      <strong className="text-slate-200 block mb-1">Desafio do Cliente:</strong>
                      {project.clientContext}
                    </div>

                    {/* Technical details bullets */}
                    <div>
                      <span className="text-[11px] font-mono text-cyan-400 font-bold uppercase tracking-wider block mb-2">
                        Escopo Executado:
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {project.technicalDetails.slice(0, 3).map((detail, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      {project.specs.map((sp, i) => (
                        <div key={i} className="bg-slate-950 p-2 rounded-lg border border-slate-800 text-[11px]">
                          <span className="text-slate-500 block text-[10px]">{sp.label}</span>
                          <span className="font-semibold text-white font-mono">{sp.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Modal button */}
                    <div className="pt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        Inspecionar Detalhes Completos
                      </button>
                    </div>
                  </div>

                  {/* Visual Interface Column (7 cols) */}
                  <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="relative group">
                      {renderProjectVisual(project.type)}
                      <div className="mt-2 text-center text-[11px] font-mono text-slate-500">
                        {project.imageCaption}
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Detail Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-blue-950 text-cyan-400 border border-blue-800">
                {activeModalProject.tag}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
              {activeModalProject.title}
            </h3>

            <p className="text-sm text-slate-300 mb-6 leading-relaxed">
              {activeModalProject.description}
            </p>

            <div className="space-y-6 text-sm">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <h4 className="font-bold text-cyan-400 mb-2 font-mono text-xs uppercase tracking-wider">
                  Especificações Técnicas:
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {activeModalProject.technicalDetails.map((td, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{td}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <h4 className="font-bold text-cyan-400 mb-2 font-mono text-xs uppercase tracking-wider">
                  Entregáveis ao Cliente:
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {activeModalProject.deliverables.map((del, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800">
                <div className="text-xs text-slate-400">
                  Deseja uma implementação similar na sua empresa?
                </div>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Ol%C3%A1%20Thiago!%20Vi%20o%20projeto%20"${encodeURIComponent(activeModalProject.title)}"%20no%20site%20da%20TL%20Solu%C3%A7%C3%B5es%20e%20gostaria%20de%20um%20or%C3%A7amento%20similar.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-5 rounded-xl flex items-center justify-center gap-2 text-xs shadow cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Solicitar Projeto Semelhante no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
