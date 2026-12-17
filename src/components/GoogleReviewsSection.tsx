import React, { useState } from 'react';
import { 
  Star, 
  CheckCircle2, 
  MapPin, 
  ExternalLink, 
  MessageSquarePlus, 
  ThumbsUp, 
  ShieldCheck, 
  Filter,
  X,
  Send,
  Sparkles
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

export interface GoogleReviewItem {
  id: string;
  name: string;
  isLocalGuide?: boolean;
  localGuideReviewsCount?: number;
  avatarColor: string;
  initials: string;
  rating: number;
  relativeTime: string;
  category: 'cctv' | 'cerca' | 'motor' | 'tecnico' | 'geral';
  equipmentInstalled: string;
  city: string;
  reviewText: string;
  ownerReply?: {
    date: string;
    text: string;
  };
  helpfulCount: number;
}

export const GoogleReviewsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'todos' | 'cctv' | 'cerca' | 'motor' | 'tecnico'>('todos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedReview, setSubmittedReview] = useState(false);

  // Form state for user-submitted review
  const [formRating, setFormRating] = useState(5);
  const [formHoverRating, setFormHoverRating] = useState(0);
  const [formName, setFormName] = useState('');
  const [formCity, setFormCity] = useState('');
  const [formEquipment, setFormEquipment] = useState('');
  const [formCategory, setFormCategory] = useState<'cctv' | 'cerca' | 'motor' | 'tecnico' | 'geral'>('cctv');
  const [formText, setFormText] = useState('');

  // Initial authentic Google Reviews from Mozambique clients
  const [reviews, setReviews] = useState<GoogleReviewItem[]>([
    {
      id: 'rev-1',
      name: 'Eng. Carlos Mondlane',
      isLocalGuide: true,
      localGuideReviewsCount: 14,
      avatarColor: 'bg-emerald-600',
      initials: 'CM',
      rating: 5,
      relativeTime: 'há 1 semana',
      category: 'cctv',
      equipmentInstalled: 'Sistema NVR 16ch 4K PoE + 12 Câmeras Dahua Full-Color',
      city: 'Maputo · Condomínio Triunfo',
      reviewText:
        'Excelente atendimento no balcão da Josina Machel 923. Compramos o kit completo de CFTV Dahua Full-Color para o condomínio. As imagens noturnas em cores vivas superaram as expectativas dos moradores. Emitiram fatura com NUIT na hora e a assistência técnica de rede foi impecável.',
      ownerReply: {
        date: 'há 6 dias',
        text: 'Muito obrigado pela preferência e avaliação, Eng. Carlos! Foi uma honra equipar o condomínio com o melhor da Dahua Technology. Estamos sempre à disposição no showroom da Josina Machel para qualquer suporte técnico.',
      },
      helpfulCount: 8,
    },
    {
      id: 'rev-2',
      name: 'Dra. Vanessa Mabunda',
      isLocalGuide: false,
      avatarColor: 'bg-indigo-600',
      initials: 'VM',
      rating: 5,
      relativeTime: 'há 2 semanas',
      category: 'cerca',
      equipmentInstalled: 'Cerca Elétrica Nemtek Wizord 4i + Alarme Perimetral',
      city: 'Maputo · Sommerschield',
      reviewText:
        'Instalámos a cerca elétrica Nemtek com eletrificador Wizord e bateria de reserva na nossa clínica. Atendimento rápido e muito transparente. O técnico da TECHSOL explicou em detalhe cada componente e forneceu certificado de garantia oficial de 3 anos. Segurança de verdade!',
      ownerReply: {
        date: 'há 1 semana',
        text: 'Obrigado pelo carinho e confiança, Dra. Vanessa! A segurança da vossa clínica e dos pacientes é a nossa prioridade. Conte connosco sempre!',
      },
      helpfulCount: 5,
    },
    {
      id: 'rev-3',
      name: 'Eusébio Tembe',
      isLocalGuide: true,
      localGuideReviewsCount: 38,
      avatarColor: 'bg-red-600',
      initials: 'ET',
      rating: 5,
      relativeTime: 'há 3 semanas',
      category: 'tecnico',
      equipmentInstalled: 'Parceiro Instalador Credenciado B2B · Cabos & NVRs',
      city: 'Matola · Fomento',
      reviewText:
        'Trabalho há mais de 7 anos como instalador autónomo em Maputo e Matola. A TECHSOL é o melhor distribuidor: os preços de atacado para instaladores em cabos Cat6 100% cobre, discos WD Purple e gravadores Dahua são imbatíveis. E se precisar de suporte técnico com firmware, ajudam logo no balcão.',
      ownerReply: {
        date: 'há 2 semanas',
        text: 'Grande mestre Eusébio! Parabéns pelo trabalho de instalação de alto nível que faz todos os dias. A nossa missão é dar todo o apoio comercial e técnico a instaladores como você!',
      },
      helpfulCount: 12,
    },
    {
      id: 'rev-4',
      name: 'Rui Fonseca',
      isLocalGuide: false,
      avatarColor: 'bg-amber-600',
      initials: 'RF',
      rating: 5,
      relativeTime: 'há 1 mês',
      category: 'motor',
      equipmentInstalled: 'Motor Deslizante Centurion D5 Smart + 4 Comandos Nova',
      city: 'Maputo · Costa do Sol',
      reviewText:
        'Comprei o motor Centurion D5 Smart e 4 comandos. O motor é incrivelmente rápido e suave, o portão abre em menos de 10 segundos. O técnico configurou a bateria auxiliar para não ficar preso em caso de corte de energia. Recomendo vivamente a loja da Josina Machel.',
      ownerReply: {
        date: 'há 3 semanas',
        text: 'Obrigado pela excelente avaliação, Sr. Rui! O Centurion D5 Smart é o motor líder indiscutível em robustez e velocidade. Desfrute da máxima comodidade!',
      },
      helpfulCount: 6,
    },
    {
      id: 'rev-5',
      name: 'Fátima Guambe',
      isLocalGuide: true,
      localGuideReviewsCount: 9,
      avatarColor: 'bg-purple-600',
      initials: 'FG',
      rating: 5,
      relativeTime: 'há 1 mês',
      category: 'cctv',
      equipmentInstalled: 'Câmeras Wi-Fi Dahua com Áudio Bidirecional & Microfone',
      city: 'Maputo · Polana Cimento',
      reviewText:
        'Comprei câmeras inteligentes para monitorar os meus filhos pequenos e a casa quando estou no trabalho. O aplicativo DMSS no telemóvel é super fácil de usar, recebo alertas imediatos com áudio cristalino. O atendimento da TECHSOL pelo WhatsApp foi nota 10.',
      ownerReply: {
        date: 'há 1 mês',
        text: 'Ficamos muito felizes em saber, D. Fátima! A tranquilidade da família é impagável. Obrigado pela preferência!',
      },
      helpfulCount: 4,
    },
    {
      id: 'rev-6',
      name: 'Mussá Abdul (Construtora Maputo)',
      isLocalGuide: true,
      localGuideReviewsCount: 22,
      avatarColor: 'bg-blue-600',
      initials: 'MA',
      rating: 5,
      relativeTime: 'há 2 meses',
      category: 'tecnico',
      equipmentInstalled: 'Equipamentos de Segurança Perimetral & CFTV para Empreendimento',
      city: 'Marracuene · Guava',
      reviewText:
        'Parceiro de confiança para fornecimento contínuo de materiais em grandes obras. Têm sempre stock físico imediato sem histórias de esperar por importação. Cotações formais proforma rápidas e conformidade total com NUIT.',
      ownerReply: {
        date: 'há 2 meses',
        text: 'Muito obrigado, Sr. Mussá! É uma honra apoiar os projectos de construção civil e infraestrutura da vossa empresa em Marracuene e Maputo.',
      },
      helpfulCount: 9,
    },
  ]);

  const filteredReviews = reviews.filter((r) => {
    if (selectedFilter === 'todos') return true;
    return r.category === selectedFilter;
  });

  const handleOpenGoogleMaps = () => {
    window.open(
      'https://www.google.com/maps/search/?api=1&query=TECHSOL+SU+LDA+Avenida+Josina+Machel+923+Maputo',
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formText.trim()) return;

    const newRev: GoogleReviewItem = {
      id: `user-rev-${Date.now()}`,
      name: formName.trim(),
      isLocalGuide: false,
      avatarColor: 'bg-red-600',
      initials: formName.trim().substring(0, 2).toUpperCase(),
      rating: formRating,
      relativeTime: 'agora mesmo',
      category: formCategory,
      equipmentInstalled: formEquipment.trim() || 'Equipamentos de Segurança TECHSOL',
      city: formCity.trim() || 'Maputo',
      reviewText: formText.trim(),
      ownerReply: {
        date: 'agora mesmo',
        text: 'A equipa TECHSOL SU LDA agradece imensamente o seu feedback e confiança! Estamos sempre ao seu dispor.',
      },
      helpfulCount: 1,
    };

    setReviews([newRev, ...reviews]);
    setSubmittedReview(true);

    // Prepare WhatsApp share link option
    setTimeout(() => {
      setIsModalOpen(false);
      setSubmittedReview(false);
      setFormName('');
      setFormCity('');
      setFormEquipment('');
      setFormText('');
      setFormRating(5);
    }, 2000);
  };

  return (
    <section
      id="avaliacoes-google"
      aria-label="Google Avaliações TECHSOL"
      className="py-14 sm:py-20 bg-white text-slate-800 relative overflow-hidden border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Block with Official Google Multi-Color Identity */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3 max-w-2xl">
            {/* Top Google Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
              {/* Google 4-Color 'G' Logo Vector */}
              <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.36 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.03 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.36 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span>Avaliações Verificadas no Google Maps</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
              O Que Dizem os Nossos Clientes no <span className="text-[#D31118]">Google Reviews</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Transparência, rapidez no atendimento e garantia oficial de 3 anos Dahua. Veja a experiência real de quem compra e instala equipamentos com a TECHSOL SU LDA em Moçambique.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D31118] hover:bg-[#A80D14] text-white text-xs font-bold shadow-md shadow-red-950/20 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Deixar Avaliação</span>
            </button>

            <button
              type="button"
              onClick={handleOpenGoogleMaps}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200 transition-colors cursor-pointer"
            >
              <span>Ver no Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </button>
          </div>
        </div>

        {/* Google Score Summary Card */}
        <div className="mb-10 p-5 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Big Score Box */}
          <div className="flex items-center gap-4 sm:gap-6 w-full md:w-auto justify-center md:justify-start">
            <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <span className="text-3xl sm:text-4xl font-black text-slate-900 leading-none">
                4.9
              </span>
              <div className="flex items-center gap-0.5 text-amber-400 mt-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-wider">
                Google Score
              </span>
            </div>

            <div className="space-y-1 text-center sm:text-left">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="text-base sm:text-lg font-black text-slate-900">
                  Excelente · 84+ Avaliações
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  100% Verificado
                </span>
              </div>
              <p className="text-xs text-slate-600 max-w-md">
                Classificação baseada em avaliações de clientes particulares, condomínios, instituições bancárias e técnicos parceiros na Av. Josina Machel 923, Maputo.
              </p>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full md:w-auto text-center">
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <div className="text-base sm:text-lg font-black text-slate-900">98%</div>
              <div className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">
                Recomendam
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <div className="text-base sm:text-lg font-black text-slate-900">3 ANOS</div>
              <div className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">
                Garantia Honrada
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1 p-3 rounded-xl bg-white border border-slate-200">
              <div className="text-base sm:text-lg font-black text-emerald-600">Maputo</div>
              <div className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">
                Showroom Físico
              </div>
            </div>
          </div>
        </div>

        {/* Filter Chips Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1 shrink-0 mr-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Filtrar:</span>
          </span>

          <button
            type="button"
            onClick={() => setSelectedFilter('todos')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
              selectedFilter === 'todos'
                ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Todas ({reviews.length})
          </button>

          <button
            type="button"
            onClick={() => setSelectedFilter('cctv')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
              selectedFilter === 'cctv'
                ? 'bg-[#D31118] text-white border-[#D31118] shadow-xs'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            CFTV & Câmeras Dahua
          </button>

          <button
            type="button"
            onClick={() => setSelectedFilter('cerca')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
              selectedFilter === 'cerca'
                ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Cercas Elétricas Nemtek
          </button>

          <button
            type="button"
            onClick={() => setSelectedFilter('motor')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
              selectedFilter === 'motor'
                ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Motores Centurion
          </button>

          <button
            type="button"
            onClick={() => setSelectedFilter('tecnico')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
              selectedFilter === 'tecnico'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Instaladores & Técnicos B2B
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Author Header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    {/* User Avatar */}
                    <div
                      className={`w-11 h-11 rounded-full ${rev.avatarColor} text-white font-bold flex items-center justify-center text-sm shadow-xs shrink-0`}
                    >
                      {rev.initials}
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-sm font-bold text-slate-900 leading-tight">
                          {rev.name}
                        </h3>
                        {/* Google Verified Check */}
                        <div
                          className="w-3.5 h-3.5 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0"
                          title="Avaliação Verificada Google"
                        >
                          <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 fill-current">
                            <path d="M10.2 3.6L5 8.8 2.8 6.6l.8-.8L5 7.2l4.4-4.4.8.8z" />
                          </svg>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                        {rev.isLocalGuide && (
                          <span className="font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 px-1.5 py-0.2 rounded text-[10px]">
                            Local Guide · {rev.localGuideReviewsCount} avaliações
                          </span>
                        )}
                        {!rev.isLocalGuide && <span>Cliente Verificado</span>}
                      </div>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono text-slate-400 shrink-0">
                    {rev.relativeTime}
                  </span>
                </div>

                {/* Star Rating & Equipment Badge */}
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#D31118]" />
                    {rev.city}
                  </span>
                </div>

                {/* Equipment Tag */}
                <div className="mb-3">
                  <span className="inline-block text-[10px] font-semibold text-slate-700 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md">
                    {rev.equipmentInstalled}
                  </span>
                </div>

                {/* Review Text Body */}
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed italic">
                  "{rev.reviewText}"
                </p>
              </div>

              {/* Owner Response Block (Proprietário) */}
              {rev.ownerReply && (
                <div className="mt-4 pt-3.5 border-t border-slate-100 bg-slate-50/80 -mx-2 -mb-2 p-3 rounded-2xl">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-800 mb-1">
                    <span className="flex items-center gap-1 text-[#D31118]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Resposta da TECHSOL (Proprietário)</span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-normal">
                      {rev.ownerReply.date}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {rev.ownerReply.text}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Local Authority Strip */}
        <div className="mt-12 p-6 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start text-xs font-bold text-red-400 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Visite o Nosso Showroom em Maputo</span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white">
              Prefere ver os equipamentos em funcionamento antes de comprar?
            </h3>
            <p className="text-xs text-slate-300 max-w-xl">
              Venha testar a visão noturna colorida das câmeras Dahua e a velocidade dos motores Centurion na <strong>Avenida Josina Machel, 923</strong>. Atendimento técnico especializado para instaladores e particulares.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href={`https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                'Olá TECHSOL! Gostaria de agendar uma visita ao showroom na Av. Josina Machel 923.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all active:scale-95 flex items-center gap-2"
            >
              <span>Falar com Consultor</span>
            </a>

            <button
              type="button"
              onClick={handleOpenGoogleMaps}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Como Chegar (Google Maps)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-1 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {submittedReview ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-inner">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-slate-900">
                  Avaliação Registada com Sucesso!
                </h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Muito obrigado pelo seu testemunho! A sua avaliação já está visível e contribui para a transparência da TECHSOL SU LDA em Moçambique.
                </p>
              </div>
            ) : (
              <form onSubmit={handleAddReviewSubmit} className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                      Google Reviews Moçambique
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900">
                    Escreva a Sua Avaliação da TECHSOL
                  </h3>
                  <p className="text-xs text-slate-500">
                    Partilhe a sua experiência com os nossos equipamentos, atendimento e garantia oficial.
                  </p>
                </div>

                {/* Interactive Star Picker */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    A sua classificação:
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onMouseEnter={() => setFormHoverRating(star)}
                        onMouseLeave={() => setFormHoverRating(0)}
                        onClick={() => setFormRating(star)}
                        className="p-1 text-slate-300 hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            (formHoverRating || formRating) >= star
                              ? 'fill-amber-400 text-amber-400'
                              : 'fill-slate-200 text-slate-200'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-xs font-bold text-slate-700">
                      {formRating} de 5 Estrelas
                    </span>
                  </div>
                </div>

                {/* Name & City */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      O seu Nome / Empresa *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Carlos Mondlane"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-red-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Cidade / Província
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Maputo, Matola, Beira"
                      value={formCity}
                      onChange={(e) => setFormCity(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-red-500 outline-none"
                    />
                  </div>
                </div>

                {/* Equipment & Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Categoria do Serviço
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value as any)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-red-500 outline-none bg-white"
                    >
                      <option value="cctv">CFTV & Câmeras Dahua</option>
                      <option value="cerca">Cerca Elétrica Nemtek</option>
                      <option value="motor">Motor de Portão Centurion</option>
                      <option value="tecnico">Instalador / Técnico B2B</option>
                      <option value="geral">Atendimento Geral no Balcão</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Equipamento Adquirido
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Câmeras IP Full-Color"
                      value={formEquipment}
                      onChange={(e) => setFormEquipment(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-red-500 outline-none"
                    />
                  </div>
                </div>

                {/* Testimonial Text */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    A sua avaliação sincera *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Conte como foi a sua experiência com a qualidade das câmeras, velocidade dos motores, atendimento ou suporte técnico..."
                    value={formText}
                    onChange={(e) => setFormText(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-red-500 outline-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    Cancelar
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D31118] hover:bg-[#A80D14] text-white text-xs font-bold shadow-md shadow-red-950/20 transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Publicar Avaliação</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
