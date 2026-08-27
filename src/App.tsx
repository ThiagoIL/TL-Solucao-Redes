import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AgilityAndSupportBanner } from './components/AgilityAndSupportBanner';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { InteractiveTopologySimulator } from './components/InteractiveTopologySimulator';
import { DowntimeCalculator } from './components/DowntimeCalculator';
import { InteractiveBudgetSimulator } from './components/InteractiveBudgetSimulator';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-600 selection:text-white flex flex-col">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section with Core Proposition and Live Status */}
        <Hero />

        {/* 2. Suporte Especializado e Agilidade em Destaque */}
        <AgilityAndSupportBanner />

        {/* 3. Catálogo Detalhado de Serviços */}
        <ServicesSection />

        {/* 4. Galeria de Projetos Reais (Baseada nas Fotos do Cliente) */}
        <PortfolioShowcase />

        {/* 5. Simulador Interativo de Topologia e Isolamento de VLANs */}
        <section id="topologia" className="py-16 sm:py-24 bg-slate-950 border-t border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <InteractiveTopologySimulator />
          </div>
        </section>

        {/* 6. Calculadora de Custo de Inatividade / ROI de Rede Estável */}
        <DowntimeCalculator />

        {/* 7. Simulador de Orçamento e Diagnóstico com Envio Direto ao WhatsApp */}
        <section className="py-16 sm:py-24 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <InteractiveBudgetSimulator />
          </div>
        </section>

        {/* 8. Metodologia de Trabalho em 4 Etapas */}
        <ProcessSection />

        {/* 9. Depoimentos e Perguntas Frequentes */}
        <TestimonialsAndFaq />

        {/* 10. Seção de Contato e Agendamento de Visita Técnica */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* WhatsApp Flutuante com Alerta de Atendimento Rápido */}
      <FloatingWhatsApp />
    </div>
  );
}

