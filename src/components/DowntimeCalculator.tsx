import React, { useState } from 'react';
import { AlertTriangle, TrendingDown, ShieldCheck, DollarSign, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export const DowntimeCalculator: React.FC = () => {
  const [employees, setEmployees] = useState<number>(15);
  const [avgSalary, setAvgSalary] = useState<number>(3500);
  const [monthlyDowntimeHours, setMonthlyDowntimeHours] = useState<number>(4);

  // Hourly cost calculation per employee
  // 3500 salary ~ approx 160h work per month -> R$ 21.87/h + operational charges approx 1.6x = ~ R$ 35/h
  const hourlyEmployeeCost = (avgSalary / 160) * 1.6;
  const directLostCost = Math.round(employees * hourlyEmployeeCost * monthlyDowntimeHours);
  const annualLoss = directLostCost * 12;

  return (
    <section className="py-16 sm:py-20 bg-slate-900/60 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left explanation (6 cols) */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold">
                <AlertTriangle className="w-3.5 h-3.5" /> Análise de Risco Operacional
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Quanto as quedas e lentidões de rede custam para sua empresa?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Cabos mal conectados, switches travando e Wi-Fi sobrecarregado paralisam atendentes, geram perda de vendas e derrubam o faturamento.
              </p>

              {/* Sliders */}
              <div className="space-y-4 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                    <span>Número de Colaboradores Conectados:</span>
                    <span className="text-cyan-400 font-bold">{employees} pessoas</span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="100"
                    value={employees}
                    onChange={(e) => setEmployees(Number(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                    <span>Salário Médio da Equipe:</span>
                    <span className="text-cyan-400 font-bold">R$ {avgSalary.toLocaleString('pt-BR')}</span>
                  </div>
                  <input
                    type="range"
                    min="1500"
                    max="12000"
                    step="500"
                    value={avgSalary}
                    onChange={(e) => setAvgSalary(Number(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                    <span>Horas de Lentidão/Queda por Mês:</span>
                    <span className="text-red-400 font-bold">{monthlyDowntimeHours} horas/mês</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={monthlyDowntimeHours}
                    onChange={(e) => setMonthlyDowntimeHours(Number(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-400"
                  />
                </div>
              </div>
            </div>

            {/* Right Result Card (6 cols) */}
            <div className="lg:col-span-6 bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl text-center space-y-5">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block font-bold">
                ESTIMATIVA DE PREJUÍZO OPERACIONAL
              </span>

              <div className="space-y-1">
                <div className="text-3xl sm:text-4xl font-extrabold text-red-400 font-mono">
                  R$ {directLostCost.toLocaleString('pt-BR')} <span className="text-xs font-sans text-slate-400">/ mês</span>
                </div>
                <div className="text-sm font-mono text-slate-400">
                  Ou até <span className="text-red-300 font-bold">R$ {annualLoss.toLocaleString('pt-BR')} por ano</span> em horas improdutivas
                </div>
              </div>

              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2 text-left">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <ShieldCheck className="w-4 h-4" /> A Solução da TL Soluções em Redes:
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Com cabeamento estruturado homologado, switches L2+ gerenciados e manutenção preventiva mensal, sua empresa reduz em mais de 98% os chamados de parada de rede.
                </p>
              </div>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Ol%C3%A1%20Thiago!%20Fiz%20o%20c%C3%A1lculo%20de%20downtime%20no%20site%20da%20TL%20Solu%C3%A7%C3%B5es%20e%20gostaria%20de%20eliminar%20as%20quedas%20de%20rede%20na%20minha%20empresa.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-blue-900/40 text-xs sm:text-sm cursor-pointer"
              >
                <span>Proteger Minha Empresa de Paradas</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
