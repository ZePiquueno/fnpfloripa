import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, ChevronRight, Maximize, ArrowRight, 
  Target, Users, TrendingUp, Calendar, CheckCircle, AlertCircle, 
  DollarSign, BarChart, Zap, Clock, Shield, Award, Check, X,
  MousePointerClick, Search, MessageCircle, Printer, Utensils, Heart, Flame, CalendarDays
} from 'lucide-react';

// --- ASTRUS LOGO COMPONENT ---
const AstrusLogo = ({ className = "", size = "h-24 md:h-32" }) => (
  <div className={`flex items-center justify-center select-none ${className}`}>
    <img 
      src="https://i.ibb.co/3bVZfNc/Untitled-design.png" 
      alt="Agência Astrus Logo" 
      className={`object-contain ${size}`}
      referrerPolicy="no-referrer"
    />
  </div>
);

// Icon component for DoorOpen since it's not in lucide-react default export sometimes or named differently
const DoorOpenIcon = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M13 4h3a2 2 0 0 1 2 2v14" />
    <path d="M2 20h3" />
    <path d="M13 20h9" />
    <path d="M10 12v.01" />
    <path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z" />
  </svg>
);

// --- SLIDE DATA ---
const slides = [
  {
    id: 'intro',
    content: (
      <div className="flex flex-col items-center justify-center min-h-full text-center px-6 md:px-12 relative z-10 py-20 md:py-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-12"
        >
          <AstrusLogo size="h-32 md:h-48" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-2xl md:text-4xl font-light tracking-wide text-zinc-300 max-w-3xl"
        >
          Elevando sua marca ao <span className="font-semibold text-white">espaço digital</span>.
        </motion.h1>
      </div>
    ),
  },
  {
    id: 'proposal-cover',
    content: (
      <div className="flex flex-col items-center justify-center min-h-full text-center px-6 md:px-12 relative z-10 py-20 md:py-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-orange-500 font-semibold tracking-widest uppercase text-sm md:text-base mb-6">Proposta Comercial</h2>
          <h1 className="text-4xl md:text-7xl font-display font-bold leading-tight mb-8">
            Estratégia de <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">Tráfego para Delivery</span>
          </h1>
          <div className="w-24 h-1 bg-white/10 mx-auto mb-8 rounded-full" />
          <img 
            src="https://i.ibb.co/3GSdvq8/Untitled-design-1.png" 
            alt="FNP Floripa Logo" 
            className="h-32 md:h-40 object-contain mx-auto mb-6"
            referrerPolicy="no-referrer"
          />
          <h3 className="text-2xl md:text-3xl font-light text-white mb-2">FNP Floripa</h3>
          <p className="text-zinc-400 text-lg mb-8">Região Central de Florianópolis/SC</p>
        </motion.div>
      </div>
    ),
  },
  {
    id: 'challenge',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-5xl font-display font-bold mb-12"
        >
          O Desafio do <span className="text-orange-500">Delivery Competitivo</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-900/50 p-8 rounded-3xl border border-green-500/20"
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-green-400">
              <CheckCircle className="w-6 h-6" /> Vocês têm:
            </h3>
            <ul className="space-y-4 text-lg text-zinc-300">
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2.5"/> Franquia consolidada desde 2018</li>
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2.5"/> 12k seguidores no Instagram</li>
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2.5"/> Conteúdo profissional e de qualidade</li>
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2.5"/> Estrutura de delivery estabelecida</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-900/50 p-8 rounded-3xl border border-red-500/20"
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-red-400">
              <AlertCircle className="w-6 h-6" /> Mas...
            </h3>
            <ul className="space-y-4 text-lg text-zinc-300">
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2.5"/> Já investiram em tráfego sem retorno</li>
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2.5"/> Mercado competitivo (fast foods, etc)</li>
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2.5"/> Potencial de vendas não explorado</li>
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2.5"/> Região central com grande público</li>
            </ul>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-2xl md:text-3xl font-light text-white">
            A pergunta: <span className="font-semibold text-orange-500">Como transformar tráfego pago em pedidos reais?</span>
          </p>
        </motion.div>
      </div>
    ),
  },
  {
    id: 'difference',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12 text-center">Gastar vs. Investir</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-zinc-900/30 p-8 rounded-3xl border border-zinc-800"
          >
            <h3 className="text-2xl font-bold mb-6 text-zinc-500">Tráfego Mal Executado</h3>
            <ul className="space-y-4 text-zinc-400">
              <li className="flex gap-3"><X className="w-5 h-5 text-zinc-600"/> Campanhas genéricas sem segmentação</li>
              <li className="flex gap-3"><X className="w-5 h-5 text-zinc-600"/> Criativos fracos que não convertem</li>
              <li className="flex gap-3"><X className="w-5 h-5 text-zinc-600"/> Sem rastreamento de resultados</li>
              <li className="flex gap-3"><X className="w-5 h-5 text-zinc-600"/> Orçamento desperdiçado</li>
              <li className="flex gap-3"><X className="w-5 h-5 text-zinc-600"/> Sem otimização contínua</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-b from-orange-900/20 to-zinc-900 p-8 rounded-3xl border border-orange-500/30"
          >
            <h3 className="text-2xl font-bold mb-6 text-orange-500">Tráfego Estratégico</h3>
            <ul className="space-y-4 text-white">
              <li className="flex gap-3"><Check className="w-5 h-5 text-orange-500"/> Foco em conversão (pedidos)</li>
              <li className="flex gap-3"><Check className="w-5 h-5 text-orange-500"/> Criativos que geram desejo</li>
              <li className="flex gap-3"><Check className="w-5 h-5 text-orange-500"/> Rastreamento completo (cada real)</li>
              <li className="flex gap-3"><Check className="w-5 h-5 text-orange-500"/> Público qualificado</li>
              <li className="flex gap-3"><Check className="w-5 h-5 text-orange-500"/> Otimização diária baseada em dados</li>
            </ul>
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    id: 'why-us',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">Por Que Confiar em Nós?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-zinc-900 p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-bold text-orange-400 mb-2">Experiência Comprovada</h3>
            <p className="text-zinc-400 text-sm">Mais de 5 anos atuando com tráfego pago, +100 clientes atendidos e mais de R$ 1 milhão operado.</p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-bold text-orange-400 mb-2">Conhecemos Seu Modelo</h3>
            <p className="text-zinc-400 text-sm">Já operamos outra unidade FNP em Florianópolis com resultados positivos. Sabemos o que funciona.</p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-bold text-orange-400 mb-2">Transparência Total</h3>
            <p className="text-zinc-400 text-sm">Acesso a todos os dados, métricas reais, login compartilhado. Sem caixa preta.</p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-bold text-orange-400 mb-2">Foco em Performance</h3>
            <p className="text-zinc-400 text-sm">Não vendemos curtidas. Vendemos pedidos no Anota Aí com ROI positivo.</p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl border border-white/5 md:col-span-2">
            <h3 className="text-lg font-bold text-orange-400 mb-2">Suporte Próximo</h3>
            <p className="text-zinc-400 text-sm">Reports semanais com resultados + reunião mensal + WhatsApp direto com o gestor.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'mix',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12 text-center">O Que Vamos Promover</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900/50 p-6 rounded-3xl border border-orange-500/30"
          >
            <div className="flex items-center gap-3 mb-4">
              <Utensils className="w-8 h-8 text-orange-500" />
              <h3 className="text-xl font-bold text-orange-500">Combos Família</h3>
            </div>
            <ul className="space-y-2 text-zinc-300 text-sm">
              <li>• Balde de frango + acomp.</li>
              <li>• Ticket mais alto</li>
              <li>• Ideal para finais de semana</li>
              <li>• Público: Famílias, reuniões</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-900/50 p-6 rounded-3xl border border-white/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-8 h-8 text-red-500" />
              <h3 className="text-xl font-bold text-white">Combos Casal</h3>
            </div>
            <ul className="space-y-2 text-zinc-300 text-sm">
              <li>• Opções menores</li>
              <li>• Conversão mais rápida</li>
              <li>• Dia a dia</li>
              <li>• Público: Casais, individuais</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-900/50 p-6 rounded-3xl border border-white/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <Flame className="w-8 h-8 text-amber-500" />
              <h3 className="text-xl font-bold text-white">Burgers e Alcatra</h3>
            </div>
            <ul className="space-y-2 text-zinc-300 text-sm">
              <li>• Alternativas ao frango</li>
              <li>• Ampliar público</li>
              <li>• Qualquer dia da semana</li>
              <li>• Variedade no cardápio</li>
            </ul>
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    id: 'target',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Público-Alvo</h2>
        <p className="text-xl text-orange-400 mb-12">Região Central e Estreito</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900 p-8 rounded-3xl border border-white/10"
          >
            <Users className="w-10 h-10 text-zinc-500 mb-6" />
            <h3 className="text-xl font-bold mb-4">Perfil</h3>
            <ul className="space-y-3 text-zinc-400">
              <li>Famílias e casais 25-50 anos</li>
              <li>Moradores do Centro/Estreito</li>
              <li>Buscam praticidade e sabor</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-900 p-8 rounded-3xl border border-white/10"
          >
            <Clock className="w-10 h-10 text-orange-500 mb-6" />
            <h3 className="text-xl font-bold mb-4">Momentos</h3>
            <ul className="space-y-3 text-zinc-400">
              <li>Sex/Sáb/Dom em casa</li>
              <li>Filmes/Séries/Visitas</li>
              <li>Preguiça de cozinhar</li>
              <li>Fome noturna (18:30-23:30)</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-900 p-8 rounded-3xl border border-white/10"
          >
            <MousePointerClick className="w-10 h-10 text-amber-500 mb-6" />
            <h3 className="text-xl font-bold mb-4">Comportamento</h3>
            <ul className="space-y-3 text-zinc-400">
              <li>Usam delivery regularmente</li>
              <li>Decidem pela foto/vídeo</li>
              <li>Valorizam rapidez</li>
              <li>Buscam custo-benefício</li>
            </ul>
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    id: 'methodology',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">Nossa Metodologia</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: "ESTRATÉGIA", desc: "Análise de público, mapeamento de comportamento, planejamento por dia da semana." },
            { title: "CRIATIVOS QUE VENDEM", desc: "Fotos e vídeos que geram desejo imediato, destaque para combos e promoções." },
            { title: "CAMPANHAS DE CONVERSÃO", desc: "Foco 100% em vendas, catálogo configurado, rastreamento de pedidos." },
            { title: "OTIMIZAÇÃO DIÁRIA", desc: "Análise de CPA por produto, escala do que converte, corte do que não performa." }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-zinc-900/50 p-8 rounded-2xl border-l-4 border-orange-500"
            >
              <h3 className="text-xl font-bold mb-3 tracking-wide">{item.title}</h3>
              <p className="text-zinc-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'structure',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">Estrutura de Campanha</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900 p-6 rounded-3xl border border-white/10"
          >
            <CalendarDays className="w-10 h-10 text-zinc-500 mb-6" />
            <h3 className="text-xl font-bold mb-2">Segunda a Quinta</h3>
            <p className="text-sm text-zinc-500 mb-4 uppercase tracking-wider">Dias Fracos</p>
            <ul className="space-y-3 text-zinc-400 text-sm">
              <li>• Foco em combos individuais</li>
              <li>• Orçamento menor</li>
              <li>• Público quente (remarketing)</li>
              <li>• Ofertas/cupons estratégicos</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-900 p-6 rounded-3xl border border-orange-500/50"
          >
            <Flame className="w-10 h-10 text-orange-500 mb-6" />
            <h3 className="text-xl font-bold mb-2">Sexta a Domingo</h3>
            <p className="text-sm text-orange-500 mb-4 uppercase tracking-wider">Dias Fortes</p>
            <ul className="space-y-3 text-zinc-400 text-sm">
              <li>• Foco em combos família</li>
              <li>• Orçamento maior</li>
              <li>• Público frio + quente</li>
              <li>• Criativos de impacto</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-900 p-6 rounded-3xl border border-white/10"
          >
            <Zap className="w-10 h-10 text-amber-500 mb-6" />
            <h3 className="text-xl font-bold mb-2">Sempre Ativo</h3>
            <p className="text-sm text-amber-500 mb-4 uppercase tracking-wider">Otimização</p>
            <ul className="space-y-3 text-zinc-400 text-sm">
              <li>• Remarketing constante</li>
              <li>• Teste A/B de criativos</li>
              <li>• Análise de horários</li>
              <li>• Ajuste de lances</li>
            </ul>
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    id: 'projections',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">3 Cenários Realistas</h2>
        <div className="flex gap-6 text-sm text-zinc-400 mb-8">
          <span>• CPA R$ 10-15</span>
          <span>• Ticket médio R$ 90</span>
          <span>• Margem 30%</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-zinc-400">
                <th className="p-4 font-medium">Cenário</th>
                <th className="p-4 font-medium">Investimento</th>
                <th className="p-4 font-medium">Pedidos/mês</th>
                <th className="p-4 font-medium">Faturamento</th>
                <th className="p-4 font-medium">Lucro Bruto</th>
                <th className="p-4 font-medium">ROI</th>
              </tr>
            </thead>
            <tbody className="text-lg">
              <tr className="border-b border-white/5">
                <td className="p-4 text-zinc-300">Conservador</td>
                <td className="p-4 text-zinc-300">R$ 1.200</td>
                <td className="p-4 text-zinc-300">80-120</td>
                <td className="p-4 text-zinc-300">R$ 7.2k - 10.8k</td>
                <td className="p-4 text-zinc-300">R$ 2.1k - 3.2k</td>
                <td className="p-4 text-zinc-300">1.8x - 2.7x</td>
              </tr>
              <tr className="bg-orange-500/10 border-b border-orange-500/20">
                <td className="p-4 font-bold text-orange-400">Moderado (Rec.)</td>
                <td className="p-4 font-bold text-orange-400">R$ 2.000</td>
                <td className="p-4 font-bold text-orange-400">130-200</td>
                <td className="p-4 font-bold text-orange-400">R$ 11.7k - 18k</td>
                <td className="p-4 font-bold text-orange-400">R$ 3.5k - 5.4k</td>
                <td className="p-4 font-bold text-orange-400">1.8x - 2.7x</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="p-4 text-zinc-300">Agressivo</td>
                <td className="p-4 text-zinc-300">R$ 3.500</td>
                <td className="p-4 text-zinc-300">230-350</td>
                <td className="p-4 text-zinc-300">R$ 20.7k - 31.5k</td>
                <td className="p-4 text-zinc-300">R$ 6.2k - 9.4k</td>
                <td className="p-4 text-zinc-300">1.8x - 2.7x</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <p className="mt-8 text-center text-zinc-400">
          Recomendação: <span className="text-orange-400 font-semibold">Conservador (R$ 1.2k)</span> para validar, escalar para Moderado após otimização.
        </p>
      </div>
    ),
  },
  {
    id: 'why-start-small',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">Por Que Começar Menor?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-zinc-900/50 p-8 rounded-3xl border border-white/10"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-xl font-bold">1</div>
              <h3 className="text-2xl font-bold">Mês 1-2: Validação</h3>
            </div>
            <div className="text-orange-500 font-mono text-xl mb-4">R$ 1.200 / mês</div>
            <ul className="space-y-3 text-zinc-400">
              <li>• Validar públicos e criativos</li>
              <li>• Identificar produtos campeões</li>
              <li>• Ajustar rastreamento e pixel</li>
              <li>• Provar que o modelo funciona</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-900/50 p-8 rounded-3xl border border-orange-500/30"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-xl font-bold text-white">2</div>
              <h3 className="text-2xl font-bold">Mês 3+: Escala</h3>
            </div>
            <div className="text-orange-500 font-mono text-xl mb-4">R$ 2.000 - 3.500 / mês</div>
            <ul className="space-y-3 text-zinc-400">
              <li>• CPA otimizado (R$ 8-10)</li>
              <li>• Públicos validados</li>
              <li>• Machine learning treinado</li>
              <li>• Crescimento sustentável</li>
            </ul>
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    id: 'mistakes',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">O Que Fizeram Errado Antes</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: "Público Amplo Demais", error: "Mostrar para Floripa inteira", solution: "Apenas região de entrega + comportamento" },
            { title: "Criativo Fraco", error: "Foto estática sem apelo", solution: "Vídeos curtos, close no produto, gatilhos" },
            { title: "Sem Rastreamento", error: "Não saber origem dos pedidos", solution: "Pixel configurado, conversão rastreada" },
            { title: "Sem Otimização", error: "Rodar campanha no automático", solution: "Análise e ajuste diário de lances" }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-zinc-900/50 p-6 rounded-2xl border border-white/10"
            >
              <h3 className="text-lg font-bold mb-3 text-white">{item.title}</h3>
              <div className="space-y-2 text-sm">
                <p className="text-red-400 flex items-center gap-2"><X className="w-4 h-4"/> {item.error}</p>
                <p className="text-green-400 flex items-center gap-2"><Check className="w-4 h-4"/> {item.solution}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'expectations',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">Expectativas Realistas</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: "Maturação (30 dias)", desc: "Configuração de pixel, validação de públicos. Resultados consolidam no 2º mês." },
            { title: "CPA Variável", desc: "Finais de semana CPA menor (mais pedidos). Seg-Qui CPA maior. Ajustamos orçamento por dia." },
            { title: "Sazonalidade", desc: "Frio aumenta pedidos. Datas comemorativas são oportunidades. Planejamos calendário." },
            { title: "Remarketing Essencial", desc: "70% não compram na primeira vez. Remarketing recupera esses interessados." }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-4"
            >
              <div className="w-1.5 h-full bg-orange-500 rounded-full flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'promise',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">Nossa Promessa</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: Search, title: "Transparência Absoluta", desc: "Dashboard compartilhado. Vocês veem investimento, pedidos e CPA em tempo real." },
            { icon: MessageCircle, title: "Comunicação Constante", desc: "Reports semanais + reunião mensal + WhatsApp direto com gestor." },
            { icon: Shield, title: "Contrato Justo", desc: "6 meses sem multa. Se não funcionar, podem sair. Mas vamos fazer funcionar." },
            { icon: Target, title: "Foco em ROI Real", desc: "Medimos pedidos no Anota Aí e faturamento. Sem métricas de vaidade." }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-zinc-900 p-8 rounded-3xl border border-white/10 hover:bg-zinc-800 transition-colors"
            >
              <item.icon className="w-10 h-10 text-orange-500 mb-6" />
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-zinc-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'timeline',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Próximos Passos</h2>
        
        <div className="space-y-3 relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-white/10" />
          
          {[
            { time: "HOJE", title: "Decisão", desc: "Escolher cenário + plano de trabalho" },
            { time: "DIA 1-3", title: "Onboarding", desc: "Contrato + acesso às contas + briefing produtos" },
            { time: "DIA 4-10", title: "Estruturação", desc: "Configuração Pixel/Catálogo + Criação públicos + Edição criativos" },
            { time: "DIA 11-14", title: "Lançamento", desc: "Campanhas no ar + primeiros pedidos rastreados" },
            { time: "DIA 15+", title: "Otimização", desc: "Corte do que não funciona + Escala do que converte + Melhoria CPA" }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-4 items-start relative"
            >
              <div className="w-9 h-9 rounded-full bg-zinc-900 border border-orange-500 flex items-center justify-center z-10 flex-shrink-0 mt-1">
                <div className="w-3 h-3 bg-orange-500 rounded-full" />
              </div>
              <div className="bg-zinc-900/50 p-3 rounded-xl border border-white/5 flex-1">
                <span className="text-orange-500 text-xs font-bold tracking-wider">{item.time}</span>
                <h3 className="text-lg font-bold mt-0.5 mb-1">{item.title}</h3>
                <p className="text-zinc-400 text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'pricing',
    content: (
      <div className="flex flex-col justify-center min-h-full px-6 md:px-24 py-20 md:py-0 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-center">Valores e Retorno</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-b from-orange-900/20 to-zinc-900 p-5 rounded-2xl border border-orange-500/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-bl-lg">RECOMENDADO</div>
            <h3 className="text-lg font-bold mb-1">PLANO 1 - COMPLETO</h3>
            <div className="text-2xl font-bold text-orange-500 mb-3">R$ 1.500<span className="text-sm text-zinc-400 font-normal">/mês</span></div>
            <ul className="space-y-1.5 text-zinc-300 text-xs">
              <li className="flex gap-2"><Check className="w-3 h-3 text-orange-500 flex-shrink-0"/> Gestão Meta Ads</li>
              <li className="flex gap-2"><Check className="w-3 h-3 text-orange-500 flex-shrink-0"/> Copy + Edição Criativos</li>
              <li className="flex gap-2"><Check className="w-3 h-3 text-orange-500 flex-shrink-0"/> Config Pixel e Catálogo</li>
              <li className="flex gap-2"><Check className="w-3 h-3 text-orange-500 flex-shrink-0"/> Reports semanais + Reunião mensal</li>
              <li className="flex gap-2"><Check className="w-3 h-3 text-orange-500 flex-shrink-0"/> Google Meu Negócio</li>
            </ul>
          </div>
          
          <div className="bg-zinc-900/50 p-5 rounded-2xl border border-white/10">
            <h3 className="text-lg font-bold mb-1">PLANO 2 - ESSENCIAL</h3>
            <div className="text-2xl font-bold text-white mb-3">R$ 1.000<span className="text-sm text-zinc-400 font-normal">/mês</span></div>
            <ul className="space-y-1.5 text-zinc-400 text-xs">
              <li className="flex gap-2"><Check className="w-3 h-3 flex-shrink-0"/> Gestão Meta Ads</li>
              <li className="flex gap-2"><Check className="w-3 h-3 flex-shrink-0"/> Copy + Edição Criativos</li>
              <li className="flex gap-2"><Check className="w-3 h-3 flex-shrink-0"/> Config Pixel e Catálogo</li>
              <li className="flex gap-2"><Check className="w-3 h-3 flex-shrink-0"/> Reports semanais + Reunião mensal</li>
            </ul>
          </div>
        </div>

        <div className="bg-zinc-900 p-4 rounded-xl border border-white/10 mb-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-zinc-400 border-b border-white/10">
                <th className="pb-2">Cenário</th>
                <th className="pb-2">Tráfego</th>
                <th className="pb-2">Plano</th>
                <th className="pb-2">Total</th>
                <th className="pb-2">Faturamento</th>
                <th className="pb-2">Lucro Líq.</th>
              </tr>
            </thead>
            <tbody className="text-zinc-300">
              <tr className="border-b border-white/5">
                <td className="py-2">Conservador</td>
                <td className="py-2">R$ 1.2k</td>
                <td className="py-2">R$ 1.5k</td>
                <td className="py-2">R$ 2.7k</td>
                <td className="py-2">R$ 7.2k-10.8k</td>
                <td className="py-2">R$ 2.1k-3.2k</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-2">Conservador</td>
                <td className="py-2">R$ 1.2k</td>
                <td className="py-2">R$ 1k</td>
                <td className="py-2">R$ 2.2k</td>
                <td className="py-2">R$ 7.2k-10.8k</td>
                <td className="py-2">R$ 2.1k-3.2k</td>
              </tr>
              <tr className="text-orange-400 font-bold bg-orange-500/10 border-b border-orange-500/20">
                <td className="py-2">Moderado</td>
                <td className="py-2">R$ 2k</td>
                <td className="py-2">R$ 1.5k</td>
                <td className="py-2">R$ 3.5k</td>
                <td className="py-2">R$ 11.7k-18k</td>
                <td className="py-2">R$ 3.5k-5.4k</td>
              </tr>
              <tr className="text-orange-400 font-bold bg-orange-500/10">
                <td className="py-2">Moderado</td>
                <td className="py-2">R$ 2k</td>
                <td className="py-2">R$ 1k</td>
                <td className="py-2">R$ 3k</td>
                <td className="py-2">R$ 11.7k-18k</td>
                <td className="py-2">R$ 3.5k-5.4k</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="text-center bg-gradient-to-r from-orange-600 to-amber-500 p-4 rounded-xl text-white shadow-lg shadow-orange-500/20">
          <p className="text-base font-bold mb-0.5">Investindo R$ 2.2k - 2.7k, vocês faturam R$ 7.2k - 10.8k</p>
          <p className="text-xs opacity-90">Lucro líquido já no primeiro mês.</p>
        </div>
      </div>
    ),
  }
];

// --- ANIMATION VARIANTS ---
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.95,
  }),
};

export default function App() {
  const [[page, direction], setPage] = useState([0, 0]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPrintMode, setIsPrintMode] = useState(false);

  const slideIndex = Math.abs(page % slides.length);

  const paginate = useCallback((newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  }, [page]);

  useEffect(() => {
    if (isPrintMode) {
      // Wait for animations to settle then print
      const timer = setTimeout(() => {
        window.print();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isPrintMode]);

  useEffect(() => {
    const handleAfterPrint = () => {
      setIsPrintMode(false);
    };
    window.addEventListener("afterprint", handleAfterPrint);
    return () => window.removeEventListener("afterprint", handleAfterPrint);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        if (slideIndex < slides.length - 1) paginate(1);
      } else if (e.key === 'ArrowLeft') {
        if (slideIndex > 0) paginate(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [paginate, slideIndex]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  if (isPrintMode) {
    return (
      <div className="bg-[#0a0a0a] min-h-screen w-full text-zinc-50">
        <style>{`
          @media print {
            @page { size: landscape; margin: 0; }
            body { -webkit-print-color-adjust: exact; print-color-adjust: exact; background-color: #0a0a0a !important; }
            .no-print { display: none !important; }
          }
        `}</style>
        
        <div className="fixed top-6 right-6 z-50 flex items-center gap-4 no-print">
          <div className="bg-zinc-800/90 backdrop-blur px-4 py-2 rounded-full text-sm font-medium text-zinc-300 border border-white/10">
            🖨️ Gerando PDF...
          </div>
          <button 
            onClick={() => setIsPrintMode(false)}
            className="bg-zinc-100 text-zinc-900 px-6 py-2 rounded-full font-bold hover:bg-white transition-colors"
          >
            Voltar
          </button>
        </div>

        <div className="flex flex-col">
          {slides.map((slide, idx) => (
            <div key={idx} className="w-[100vw] h-[100vh] overflow-hidden relative flex items-center justify-center bg-[#0a0a0a] border-b border-white/5 print:border-none" style={{ pageBreakAfter: 'always' }}>
              <div className="w-full h-full relative">
                {slide.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-screen h-screen bg-[#0a0a0a] text-zinc-50 overflow-hidden font-sans selection:bg-orange-500/30">
      
      {/* GLOBAL BACKGROUND GLOWS (Matches the logo's lighting) */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-orange-600/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* SLIDE CONTAINER */}
      <div className="relative w-full h-full flex items-center justify-center z-10">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={page}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 },
              scale: { duration: 0.4 }
            }}
            className="absolute inset-0 w-full h-full overflow-y-auto overflow-x-hidden"
          >
            {slides[slideIndex].content}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* UI CONTROLS */}
      <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between z-50 pointer-events-none">
        
        {/* Progress Indicator */}
        <div className="flex gap-2 pointer-events-auto">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                const dir = idx > slideIndex ? 1 : -1;
                setPage([idx, dir]);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === slideIndex ? 'w-8 bg-gradient-to-r from-orange-500 to-amber-400' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Navigation & Tools */}
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md p-1.5 rounded-full border border-white/10">
            <button
              onClick={() => slideIndex > 0 && paginate(-1)}
              disabled={slideIndex === 0}
              className="p-2 rounded-full hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-zinc-400 px-2">
              {slideIndex + 1} / {slides.length}
            </span>
            <button
              onClick={() => slideIndex < slides.length - 1 && paginate(1)}
              disabled={slideIndex === slides.length - 1}
              className="p-2 rounded-full hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <button
            onClick={toggleFullscreen}
            className="p-3 rounded-full bg-zinc-900/80 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors"
            aria-label="Toggle fullscreen"
          >
            <Maximize className="w-5 h-5" />
          </button>

          <button
            onClick={() => setIsPrintMode(true)}
            className="p-3 rounded-full bg-zinc-900/80 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors"
            aria-label="Print to PDF"
            title="Gerar PDF"
          >
            <Printer className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
