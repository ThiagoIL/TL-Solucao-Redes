import React, { useState } from 'react';
import { 
  Network, Server, Cpu, ShieldCheck, Terminal, Lock, Wifi, Wrench, 
  CheckCircle2, ArrowRight, ChevronDown, ChevronUp, Layers, Sparkles 
} from 'lucide-react';
import { SERVICES_LIST } from '../data/mockData';
import { ServiceItem } from '../types';

export const ServicesSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('cabeamento-estruturado');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Network': return <Network className="w-6 h-6" />;
      case 'Server': return <Server className="w-6 h-6" />;
      case 'Cpu': return <Cpu className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'Terminal': return <Terminal className="w-6 h-6" />;
      case 'Lock': return <Lock className="w-6 h-6" />;
      case 'Wifi': return <Wifi className="w-6 h-6" />;
      case 'Wrench': return <Wrench className="w-6 h-6" />;
      default: return <Network className="w-6 h-6" />;
    }
  };

  return (
    <section id="servicos" className="py-16 sm:py-24 bg-slate-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5" /> Soluções Completas de Infraestrutura
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Nossos Serviços Especializados
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
            Do projeto físico de cabeamento e organização de armários até a configuração lógica de switches L2+, roteadores de borda e servidores Linux.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_LIST.map((service: ServiceItem) => {
            const isExpanded = expandedId === service.id;
            return (
              <div
                key={service.id}
                className={`bg-slate-900/90 border rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between relative group ${
                  isExpanded
                    ? 'border-cyan-500 shadow-xl shadow-cyan-950/40'
                    : 'border-slate-800 hover:border-slate-700 hover:shadow-lg'
                }`}
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400 group-hover:scale-105 group-hover:text-cyan-300 transition-all shadow-inner">
                      {getIcon(service.iconName)}
                    </div>
                    {service.badge && (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-950/80 text-blue-300 border border-blue-800">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">
                    {service.category}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>

                  {/* Expanded Content View */}
                  {isExpanded && (
                    <div className="pt-3 border-t border-slate-800 space-y-3">
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {service.fullDesc}
                      </p>
                      <div>
                        <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold block mb-1.5">
                          Vantagens Principais:
                        </span>
                        <ul className="space-y-1.5">
                          {service.benefits.map((benefit, i) => (
                            <li key={i} className="text-[11px] text-slate-300 flex items-start gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="pt-2">
                        <div className="flex flex-wrap gap-1">
                          {service.specs.map((spec, i) => (
                            <span key={i} className="text-[9px] font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 text-slate-400">
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : service.id)}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                  >
                    {isExpanded ? 'Recolher detalhes' : 'Ver escopo técnico'}
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                  <a
                    href="#simulador"
                    className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
                  >
                    Orçar <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
