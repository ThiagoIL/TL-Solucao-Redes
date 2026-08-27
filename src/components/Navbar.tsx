import React, { useState } from 'react';
import { Network, Phone, Menu, X, Shield, Clock, Send, ChevronRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Cases & Projetos', href: '#projetos' },
    { name: 'Topologia & VLANs', href: '#topologia' },
    { name: 'Simulador', href: '#simulador' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 transition-all">
      {/* Top micro-bar for Emergency Status and Agility */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-cyan-950 px-4 py-1 border-b border-slate-800/50 text-[11px] text-slate-300 hidden sm:flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-emerald-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 led-blink"></span>
            Suporte Técnico Ativo: Plantão e Atendimento Rápido
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-300 flex items-center gap-1">
            <Shield className="w-3 h-3 text-blue-400" /> Especialistas em Cabeamento, Switches e Linux
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-slate-400">
          <span>{COMPANY_INFO.regions}</span>
          <span className="text-slate-600">|</span>
          <a 
            href={`mailto:${COMPANY_INFO.email}`} 
            className="hover:text-cyan-400 transition-colors"
          >
            {COMPANY_INFO.email}
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 p-0.5 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Network className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white font-sans">
                TL <span className="text-cyan-400 font-light">SOLUÇÕES</span>
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] font-mono tracking-widest text-slate-400 uppercase">
              Em Redes de Computadores
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-cyan-400 transition-colors relative py-1 text-xs xl:text-sm"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Ol%C3%A1%20Thiago!%20Gostaria%20de%20um%20suporte%20ou%20or%C3%A7amento%20com%20a%20TL%20Solu%C3%A7%C3%B5es%20em%20Redes.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl shadow-md shadow-emerald-900/40 transition-all hover:shadow-emerald-700/50 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-emerald-600 text-white sm:hidden"
            aria-label="WhatsApp"
          >
            <Send className="w-4 h-4" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 text-slate-300 hover:text-white border border-slate-800"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2 pb-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-slate-900 hover:text-cyan-400 transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Ol%C3%A1%20Thiago!%20Gostaria%20de%20um%20suporte%20ou%20or%C3%A7amento%20com%20a%20TL%20Solu%C3%A7%C3%B5es%20em%20Redes.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 text-sm shadow"
            >
              <Send className="w-4 h-4" />
              Solicitar Atendimento Ágil no WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
