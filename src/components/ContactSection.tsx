import React, { useState } from 'react';
import { Mail, Phone, Send, MapPin, Clock, ShieldCheck, CheckCircle2, MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    serviceInterest: 'Cabeamento Estruturado e Racks',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullMsg = `*Novo Contato via Site - TL Soluções*\n\n` +
      `*Nome:* ${formData.name}\n` +
      `*Empresa:* ${formData.company || 'Não informada'}\n` +
      `*Telefone/WhatsApp:* ${formData.phone}\n` +
      `*E-mail:* ${formData.email || 'Não informado'}\n` +
      `*Interesse:* ${formData.serviceInterest}\n` +
      `*Mensagem:* ${formData.message || 'Gostaria de agendar uma visita técnica.'}`;

    const encoded = encodeURIComponent(fullMsg);
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contato" className="py-16 sm:py-24 bg-slate-950 relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Info Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
              <MessageSquare className="w-3.5 h-3.5" /> Fale com Especialistas
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Pronto para elevar o nível da rede da sua empresa?
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              Entre em contato agora para agendar uma visita técnica de avaliação ou tirar dúvidas sobre cabeamento, switches, servidores e segurança.
            </p>

            {/* Direct Cards */}
            <div className="space-y-3 pt-2">
              
              {/* WhatsApp Card */}
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Ol%C3%A1%20Thiago!%20Gostaria%20de%20um%20atendimento%20da%20TL%20Solu%C3%A7%C3%B5es%20em%20Redes.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/60 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-950/80 border border-emerald-800 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">ATENDIMENTO WHATSAPP</span>
                  <span className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                    Falar Direto no WhatsApp
                  </span>
                  <p className="text-xs text-slate-400">Resposta ágil com Thiago Inácio</p>
                </div>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/60 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-950/80 border border-cyan-800 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase block">E-MAIL COMERCIAL</span>
                  <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors font-mono">
                    {COMPANY_INFO.email}
                  </span>
                  <p className="text-xs text-slate-400">Envio de editais e solicitações formais</p>
                </div>
              </a>

              {/* Location Card */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="w-12 h-12 rounded-xl bg-blue-950/80 border border-blue-800 flex items-center justify-center text-blue-400 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-blue-400 font-bold uppercase block">ÁREA DE ATENDIMENTO</span>
                  <span className="text-sm font-bold text-white">
                    {COMPANY_INFO.regions}
                  </span>
                  <p className="text-xs text-slate-400">Atendimento presencial e suporte remoto</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Form (7 cols) */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2">
              Solicitar Contato & Visita Técnica
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Preencha os campos abaixo para receber um atendimento ágil e direcionado à sua necessidade.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-mono mb-1.5 font-semibold">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Seu nome"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-mono mb-1.5 font-semibold">
                    Empresa / Negócio
                  </label>
                  <input
                    type="text"
                    placeholder="Nome da sua empresa"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-mono mb-1.5 font-semibold">
                    WhatsApp / Telefone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(11) 99999-9999"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-mono mb-1.5 font-semibold">
                    E-mail de Contato
                  </label>
                  <input
                    type="email"
                    placeholder="contato@empresa.com.br"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-mono mb-1.5 font-semibold">
                  Principal Serviço de Interesse
                </label>
                <select
                  value={formData.serviceInterest}
                  onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Cabeamento Estruturado e Racks">Cabeamento Estruturado e Organização de Racks</option>
                  <option value="Configuração de Switches e VLANs">Configuração de Switches L2+ e VLANs</option>
                  <option value="Servidores Linux e Omada Controller">Servidores Linux (Ubuntu Server/Samba/Docker)</option>
                  <option value="Segurança de Rede e Firewall EdgeRouter">Segurança de Rede & Firewall EdgeRouter</option>
                  <option value="Wi-Fi Visitantes e Corporativo">Wi-Fi Corporativo e Rede de Visitantes</option>
                  <option value="Contrato de Manutenção Preventiva Mensal">Contrato de Manutenção Preventiva Mensal</option>
                  <option value="Atendimento Emergencial / Chamado Avulso">Atendimento Emergencial / Chamado Avulso</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-mono mb-1.5 font-semibold">
                  Descreva brevemente sua necessidade
                </label>
                <textarea
                  rows={4}
                  placeholder="Ex: Temos 30 computadores e precisamos organizar nosso rack e criar uma rede separada para o Wi-Fi de clientes..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-900/50 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
              >
                <Send className="w-4 h-4" />
                Enviar Mensagem para Thiago Inácio (WhatsApp)
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Seus dados estão protegidos. Retorno técnico garantido.</span>
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
