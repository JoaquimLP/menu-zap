'use client';

import React from 'react';
import Link from 'next/link';
import { 
  QrCode, 
  MessageSquare, 
  TrendingUp, 
  Share2, 
  BarChart3, 
  ArrowRight, 
  CheckCircle,
  HelpCircle,
  Smartphone,
  Store,
  ChevronRight
} from 'lucide-react';

/**
 * Landing page of the MenuZap SaaS product.
 * Features hero, features benefits, stepper process, dynamic plans pricing, and call to action footer.
 */
export default function LandingPage() {
  const benefits = [
    {
      title: 'Cardápio Online por QR Code',
      description: 'Seus clientes acessam o cardápio instantaneamente no celular ao escanear o QR Code na mesa ou balcão.',
      icon: QrCode,
      color: 'bg-orange-100 text-brand-orange-500',
    },
    {
      title: 'Pedido Direto no WhatsApp',
      description: 'O pedido chega organizado e limpo no seu WhatsApp. Sem taxas abusivas de aplicativos de delivery.',
      icon: MessageSquare,
      color: 'bg-green-100 text-brand-green-600',
    },
    {
      title: 'Promoções em Destaque',
      description: 'Crie ofertas relâmpago, pratos do dia ou combos especiais que aparecem no topo do seu cardápio.',
      icon: TrendingUp,
      color: 'bg-orange-100 text-brand-orange-500',
    },
    {
      title: 'Compartilhamento de Pratos',
      description: 'Clientes podem compartilhar pratos específicos com amigos, aumentando a divulgação do seu restaurante.',
      icon: Share2,
      color: 'bg-indigo-100 text-indigo-600',
    },
    {
      title: 'Relatórios Simples de Acesso',
      description: 'Acompanhe acessos, pratos mais visualizados e cliques para pedir ou compartilhar diretamente no painel.',
      icon: BarChart3,
      color: 'bg-blue-100 text-blue-600',
    },
  ];

  const steps = [
    {
      num: '1',
      title: 'Cadastre seu restaurante',
      desc: 'Insira o nome, endereço, logo e telefone WhatsApp que receberá os pedidos de forma rápida.',
    },
    {
      num: '2',
      title: 'Adicione seus pratos',
      desc: 'Insira fotos, descrições, preços normais e adicione preços promocionais com validade quando quiser.',
    },
    {
      num: '3',
      title: 'Gere o QR Code exclusivo',
      desc: 'Baixe o QR Code do seu restaurante direto no painel e imprima para colocar nas mesas, displays ou balcão.',
    },
    {
      num: '4',
      title: 'Receba os pedidos direto no WhatsApp',
      desc: 'Pronto! Seu cliente lê o QR Code, escolhe o prato e clica em pedir. O pedido vai direto para você.',
    },
  ];

  const plans = [
    {
      name: 'Demonstração',
      price: 'Grátis',
      period: 'para testar',
      desc: 'Ideal para conhecer a plataforma e simular o funcionamento.',
      features: [
        'Acesso ao cardápio de testes',
        '1 Restaurante cadastrado',
        'Até 5 pratos cadastrados',
        'QR Code dinâmico mockado',
        'Suporte por email',
      ],
      cta: 'Ver demonstração',
      href: '/r/burger-house',
      featured: false,
    },
    {
      name: 'Plano Piloto',
      price: 'R$ 49',
      period: '/mês',
      desc: 'Perfeito para pequenos negócios e restaurantes que estão decolando.',
      features: [
        'Cardápio digital ilimitado',
        'Até 3 restaurantes parceiros',
        'Pratos e categorias ilimitadas',
        'Painel administrativo completo',
        'Relatórios de acesso em tempo real',
        'Suporte dedicado via WhatsApp',
      ],
      cta: 'Falar no WhatsApp',
      href: 'https://api.whatsapp.com/send?phone=5511999999999&text=Ol%C3%A1%21+Gostaria+de+saber+mais+sobre+o+Plano+Piloto+do+MenuZap.',
      featured: true,
    },
    {
      name: 'Painel Admin',
      price: 'Simular',
      period: 'gerenciamento',
      desc: 'Para quem deseja gerenciar o cardápio e ver as estatísticas.',
      features: [
        'Acesso total ao Painel Admin',
        'Cadastro/edição de restaurante',
        'Gerenciamento de pratos e preços',
        'Criação de promoções dinâmicas',
        'Download de QR Codes',
        'Métricas de cliques e acessos',
      ],
      cta: 'Acessar Painel',
      href: '/admin',
      featured: false,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation Top bar */}
      <nav className="glass-effect sticky top-0 z-50 px-6 py-4 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-brand-orange-500 flex items-center justify-center shadow-md shadow-brand-orange-500/10">
            <span className="font-display font-black text-white text-lg">M</span>
          </div>
          <span className="font-display font-extrabold text-xl tracking-tight text-slate-800">
            MenuZap
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link 
            href="/admin" 
            className="text-sm font-semibold text-slate-600 hover:text-brand-orange-500 transition-colors px-3 py-2 rounded-lg cursor-pointer"
          >
            Painel Admin
          </Link>
          <Link 
            href="/r/burger-house" 
            className="bg-brand-orange-500 hover:bg-brand-orange-600 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-brand-orange-500/10 cursor-pointer"
          >
            Ver Demonstração
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-50 to-white pt-16 pb-20 px-6 overflow-hidden">
        {/* Abstract decorative orange circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange-100/40 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-green-50/50 rounded-full blur-3xl -z-10" />

        <div className="max-w-5xl mx-auto text-center relative">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold text-brand-orange-600 bg-brand-orange-50 border border-brand-orange-100 tracking-wide uppercase">
            ⚡ MVP Prático e Comercial
          </span>
          
          <h1 className="font-display font-black text-slate-800 text-4xl sm:text-6xl tracking-tight leading-tight mt-6 max-w-4xl mx-auto">
            Transforme seu cardápio em uma experiência digital com{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange-500 to-orange-600">
              QR Code
            </span>{' '}
            e{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green-600 to-emerald-600">
              WhatsApp
            </span>
          </h1>
          
          <p className="text-slate-500 text-base sm:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
            Seus clientes pedem com facilidade escaneando o QR Code na mesa e você recebe a comanda organizada direto no WhatsApp do restaurante. Sem taxas abusivas por pedido!
          </p>

          {/* Call to action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link
              href="/r/burger-house"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-bold rounded-2xl transition-all shadow-lg shadow-brand-orange-500/15 transform hover:-translate-y-0.5 cursor-pointer text-base"
              id="cta-demo"
            >
              <span>Ver demonstração</span>
              <ArrowRight size={18} />
            </Link>
            <a
              href="https://api.whatsapp.com/send?phone=5511999999999&text=Ol%C3%A1%21+Estou+interessado+no+MenuZap+e+gostaria+de+falar+com+um+atendente."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 border-2 border-slate-200 hover:border-slate-300 bg-white text-slate-700 font-bold rounded-2xl transition-all transform hover:-translate-y-0.5 cursor-pointer text-base"
              id="cta-whatsapp"
            >
              <MessageSquare size={18} className="text-brand-green-500 fill-brand-green-500" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>

          {/* Micro preview mock devices */}
          <div className="mt-16 relative mx-auto max-w-4xl border border-slate-200/60 rounded-3xl overflow-hidden shadow-2xl bg-slate-900 aspect-video p-1.5 sm:p-3">
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-800 flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&h=700&fit=crop&q=80"
                alt="MenuZap App preview"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-slate-950/20" />
              <div className="absolute flex flex-col items-center">
                <Link
                  href="/r/burger-house"
                  className="p-4 rounded-full bg-brand-orange-500 text-white shadow-xl hover:bg-brand-orange-600 transition-colors transform hover:scale-105"
                >
                  <Smartphone size={32} />
                </Link>
                <span className="text-white text-sm font-bold mt-3 drop-shadow">Clique para acessar o cardápio mobile demo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-slate-50 px-6 border-y border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display font-extrabold text-slate-800 text-3xl sm:text-4xl tracking-tight">
              Tudo o que você precisa para turbinar suas vendas
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-3">
              Descubra os recursos pensados exclusivamente para facilitar a vida do cliente e do dono de restaurante.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${benefit.color}`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="font-display font-bold text-slate-800 text-lg">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display font-extrabold text-slate-800 text-3xl sm:text-4xl tracking-tight">
              Como funciona o MenuZap?
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-3">
              Em apenas quatro passos simplificados você revoluciona o atendimento do seu negócio.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 relative">
            {steps.map((step, idx) => (
              <div key={idx} className="relative flex flex-col items-center text-center p-4">
                <div className="w-12 h-12 rounded-full bg-slate-900 text-brand-orange-500 border border-slate-800 font-display font-black text-xl flex items-center justify-center shadow-md mb-4 relative z-10">
                  {step.num}
                </div>
                <h3 className="font-display font-bold text-slate-800 text-base mt-2">
                  {step.title}
                </h3>
                <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Packages Section */}
      <section className="py-20 bg-slate-50 px-6 border-t border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display font-extrabold text-slate-800 text-3xl sm:text-4xl tracking-tight">
              Planos e Pacotes para o seu Negócio
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-3">
              Escolha a melhor modalidade e comece a rodar o seu piloto comercial hoje mesmo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {plans.map((plan, idx) => (
              <div 
                key={idx}
                className={`bg-white rounded-3xl border p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  plan.featured 
                    ? 'border-brand-orange-500 shadow-xl shadow-brand-orange-500/5 ring-4 ring-brand-orange-500/10 md:-translate-y-2' 
                    : 'border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                {plan.featured && (
                  <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-brand-orange-500 text-white font-bold text-[10px] tracking-wider px-3.5 py-1 rounded-full uppercase shadow">
                    RECOMENDADO
                  </span>
                )}
                
                <div>
                  <h3 className="font-display font-extrabold text-slate-800 text-xl tracking-tight">
                    {plan.name}
                  </h3>
                  <p className="text-slate-400 text-xs mt-1">
                    {plan.desc}
                  </p>
                  
                  <div className="flex items-baseline gap-1 mt-6">
                    <span className="text-3xl sm:text-4xl font-display font-extrabold text-slate-800">
                      {plan.price}
                    </span>
                    <span className="text-slate-500 text-xs font-semibold">
                      {plan.period}
                    </span>
                  </div>

                  <ul className="mt-8 space-y-3.5">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 font-medium">
                        <CheckCircle size={16} className="text-brand-orange-500 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10">
                  <Link
                    href={plan.href}
                    className={`w-full text-center inline-flex items-center justify-center font-bold px-6 py-3.5 rounded-2xl transition-all cursor-pointer ${
                      plan.featured
                        ? 'bg-brand-orange-500 hover:bg-brand-orange-600 text-white shadow-lg shadow-brand-orange-500/15'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="bg-slate-900 text-white py-16 px-6 relative overflow-hidden">
        {/* Gradient abstract backgrounds */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-brand-orange-500/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-green-500/10 rounded-full blur-3xl -z-10" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight leading-tight">
            Pronto para revolucionar o atendimento do seu restaurante?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Cadastre-se na plataforma, imprima seus QR Codes e reduza custos operacionais enquanto melhora a experiência do seu cliente.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link
              href="/admin"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-brand-orange-500/20 transform hover:-translate-y-0.5 cursor-pointer"
            >
              Criar Meu Cardápio Grátis
              <ArrowRight size={16} />
            </Link>
            <a
              href="https://api.whatsapp.com/send?phone=5511999999999&text=Olá! Quero solicitar o MenuZap para o meu restaurante."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all border border-slate-700 cursor-pointer"
            >
              Falar com Consultor
            </a>
          </div>
        </div>
      </section>

      {/* Footer copyright */}
      <footer className="bg-slate-950 text-slate-500 py-8 px-6 text-center text-xs border-t border-slate-800">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-brand-orange-500 flex items-center justify-center">
              <span className="font-display font-black text-white text-xs">M</span>
            </div>
            <span className="font-display font-bold text-sm text-slate-300">MenuZap</span>
          </div>
          <p>© 2026 MenuZap MVP. Todos os direitos reservados. Feito com amor para restaurantes.</p>
        </div>
      </footer>
    </div>
  );
}
