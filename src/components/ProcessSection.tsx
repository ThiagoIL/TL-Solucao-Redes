import React from 'react';
import { Search, Compass, Wrench, CheckCircle2, ArrowRight } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Diagnóstico & Levantamento',
      desc: 'Visita técnica detalhada para mapear a planta física, avaliar switches, testar a integridade dos cabos existentes e identificar pontos cegos de Wi-Fi.',
      icon: Search,
      highlight: 'Sem custos na Grande SP'
    },
    {
      number: '02',
      title: 'Planejamento de Topologia',
      desc: 'Desenho da arquitetura de rede, plano de endereçamento IP, especificação de VLANs (CFTV, ADM, Visitantes) e lista de materiais necessários.',
      icon: Compass,
      highlight: 'Projetos sob medida'
    },
    {
      number: '03',
      title: 'Execução & Identificação Rigorosa',
      desc: 'Instalação física limpa no rack, conectorização de patch panels, crimpagem de alta precisão e fixação com ferramentas profissionais.',
      icon: Wrench,
      highlight: '100% dos cabos etiquetados'
    },
    {
      number: '04',
      title: 'Homologação & Suporte Contínuo',
      desc: 'Testes de throughput, validação das regras de firewall e entrega do relatório técnico. Suporte ágil e monitoramento preventivo contínuo.',
      icon: CheckCircle2,
      highlight: 'Garantia e SLA Rápido'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold mb-3">
            <span>Metodologia Comprovada</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Como Trabalhamos do Início ao Fim
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Processo transparente e estruturado para garantir máxima estabilidade e zero dores de cabeça para sua empresa.
          </p>
        </div>

        {/* 4 Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.number}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 relative flex flex-col justify-between hover:border-cyan-500/60 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl sm:text-3xl font-mono font-extrabold text-slate-700 group-hover:text-cyan-400 transition-colors">
                      {st.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {st.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {st.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80">
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800">
                    {st.highlight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
