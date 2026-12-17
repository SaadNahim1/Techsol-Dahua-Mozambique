import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, 
  Camera, 
  MessageCircle, 
  PlusCircle, 
  Check, 
  Zap, 
  HardDrive, 
  Cpu, 
  Cable, 
  Activity, 
  FileText, 
  ExternalLink,
  Layers,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';
import { COMPANY_CONFIG } from '../config/company';
import { openPrintableDatasheet, getDahuaOfficialUrl } from '../utils/dahuaOfficial';

interface SecurityKitBuilderProps {
  onAddProductsToQuote: (products: Product[]) => void;
  onOpenQuoteForm: () => void;
}

export type KitTier = 'economico' | 'profissional' | 'premium';
export type ConnectorType = 'bnc' | 'balun';
export type CameraStyle = 'misto' | 'bullet' | 'dome';

interface KitItemSpec {
  category: 'camera' | 'xvr' | 'power_supply' | 'connectors' | 'cable' | 'hdd' | 'addon';
  title: string;
  model: string;
  description: string;
  quantity: number;
  unit: string;
  unitPriceMZN: number;
  image: string;
  productRefId?: string;
  isDahua?: boolean;
}

export const SecurityKitBuilder: React.FC<SecurityKitBuilderProps> = ({
  onAddProductsToQuote,
}) => {
  // Main simulator state
  const [channels, setChannels] = useState<4 | 8 | 16>(4);
  const [tier, setTier] = useState<KitTier>('economico');
  const [connectorType, setConnectorType] = useState<ConnectorType>('bnc');
  const [cameraStyle, setCameraStyle] = useState<CameraStyle>('misto');
  const [storageSize, setStorageSize] = useState<'1tb' | '2tb' | '4tb'>('1tb');

  // Add-ons state
  const [hasElectricFence, setHasElectricFence] = useState<boolean>(false);
  const [hasAlarm, setHasAlarm] = useState<boolean>(false);
  const [kitAddedFeedback, setKitAddedFeedback] = useState(false);

  // Sync default HDD recommendation with tier
  const activeHddSize = useMemo(() => {
    if (tier === 'economico') return '1tb';
    if (tier === 'profissional') return '2tb';
    return '4tb';
  }, [tier]);

  const currentHdd = storageSize || activeHddSize;

  // Build the realistic Bill of Materials (BOM) based on user selections
  const kitItems = useMemo<KitItemSpec[]>(() => {
    const items: KitItemSpec[] = [];
    const count = channels;

    // 1. CÂMERAS (Cameras)
    if (tier === 'economico') {
      const bulletCount = cameraStyle === 'misto' ? Math.ceil(count / 2) : cameraStyle === 'bullet' ? count : 0;
      const domeCount = count - bulletCount;

      if (bulletCount > 0) {
        items.push({
          category: 'camera',
          title: 'Câmera Bullet Dahua Cooper 1080p Full HD',
          model: 'DH-HAC-B1A21P',
          description: 'Lente 2.8mm, Smart IR 20m, Proteção IP67 à prova de água, carcaça resistente',
          quantity: bulletCount,
          unit: 'un.',
          unitPriceMZN: 1700,
          image: '/images/bullet.jpg',
          productRefId: 'dh-hac-b1a21p',
          isDahua: true,
        });
      }
      if (domeCount > 0) {
        items.push({
          category: 'camera',
          title: 'Câmera Eyeball/Dome Dahua Cooper 1080p',
          model: 'DH-HAC-T1A21P',
          description: 'Lente 2.8mm angular, Smart IR 20m, ideal para tecto/interior de escritórios e residências',
          quantity: domeCount,
          unit: 'un.',
          unitPriceMZN: 1700,
          image: '/images/dome.jpg',
          productRefId: 'dh-hac-t1a21p',
          isDahua: true,
        });
      }
    } else if (tier === 'profissional') {
      const bulletCount = cameraStyle === 'misto' ? Math.ceil(count / 2) : cameraStyle === 'bullet' ? count : 0;
      const domeCount = count - bulletCount;

      if (bulletCount > 0) {
        items.push({
          category: 'camera',
          title: 'Câmera Dahua HDCVI 2MP com Microfone Embutido',
          model: 'DH-HAC-HFW1200T-A',
          description: 'Áudio sobre Coaxial sem cabos extras, Smart IR 30m, WDR digital, metálica IP67',
          quantity: bulletCount,
          unit: 'un.',
          unitPriceMZN: 2450,
          image: '/images/cam_hfw1439.jpg',
          productRefId: 'dh-hac-hfw1209cp-a-led',
          isDahua: true,
        });
      }
      if (domeCount > 0) {
        items.push({
          category: 'camera',
          title: 'Câmera Eyeball Dahua 2MP com Microfone Embutido',
          model: 'DH-HAC-HDW1200TR-A',
          description: 'Microfone integrado de alta fidelidade, Smart IR 30m, perfil estético discreto',
          quantity: domeCount,
          unit: 'un.',
          unitPriceMZN: 2450,
          image: '/images/cam_hdbw1439.jpg',
          productRefId: 'dh-hac-hdw1209tlqp-a-led',
          isDahua: true,
        });
      }
    } else {
      // PREMIUM: Full-Color 24/7 ColorVu + IA
      const bulletCount = cameraStyle === 'misto' ? Math.ceil(count / 2) : cameraStyle === 'bullet' ? count : 0;
      const domeCount = count - bulletCount;

      if (bulletCount > 0) {
        items.push({
          category: 'camera',
          title: 'Câmera Dahua Full-Color 24/7 Dia & Noite a Cores com Áudio',
          model: 'DH-HAC-HFW1209CP-A-LED',
          description: 'Lente Super Abertura F1.0, LEDs de Luz Quente 20m, 100% colorida na escuridão total',
          quantity: bulletCount,
          unit: 'un.',
          unitPriceMZN: 3200,
          image: '/images/cam_hfw1439.jpg',
          productRefId: 'dh-hac-hfw1209cp-a-led',
          isDahua: true,
        });
      }
      if (domeCount > 0) {
        items.push({
          category: 'camera',
          title: 'Câmera Eyeball Dahua Full-Color 24/7 com Microfone',
          model: 'DH-HAC-HDW1209TLQP-A-LED',
          description: 'Sensor Full-Color ColorVu com Microfone embutido e Iluminação Inteligente',
          quantity: domeCount,
          unit: 'un.',
          unitPriceMZN: 3200,
          image: '/images/cam_hdbw1439.jpg',
          productRefId: 'dh-hac-hdw1209tlqp-a-led',
          isDahua: true,
        });
      }
    }

    // 2. GRAVADOR XVR (XVR Recorder)
    if (tier === 'economico') {
      const is4 = count === 4;
      items.push({
        category: 'xvr',
        title: is4 ? 'Gravador Dahua Cooper 4 Canais XVR WizSense' : 'Gravador Dahua Cooper 8 Canais XVR WizSense',
        model: is4 ? 'DH-XVR1B04-I' : 'DH-XVR1B08-I',
        description: 'Compressão IA H.265+, SMD Plus (detecção de humanos e veículos), saída HDMI/VGA Full HD',
        quantity: 1,
        unit: 'un.',
        unitPriceMZN: is4 ? 4500 : 6800,
        image: '/images/xvr_wizsense.jpg',
        productRefId: is4 ? 'dh-xvr1b04-i-t' : 'dh-xvr1b08-i-t',
        isDahua: true,
      });
    } else if (tier === 'profissional') {
      const is4 = count === 4;
      items.push({
        category: 'xvr',
        title: is4 ? 'Gravador Dahua WizSense Pentabrido 4 Canais com IA' : 'Gravador Dahua WizSense Pentabrido 8 Canais com IA',
        model: is4 ? 'DH-XVR5104HS-I3' : 'DH-XVR5108HS-I3',
        description: 'Reconhecimento Facial em 1 canal, Proteção Perimetral Avançada 2 canais, Gravação de Áudio Coaxial em todos canais',
        quantity: 1,
        unit: 'un.',
        unitPriceMZN: is4 ? 6200 : 9400,
        image: '/images/xvr_wizsense.jpg',
        productRefId: is4 ? 'dh-xvr5104hs4kl-13-t' : 'dh-xvr5108hs-4kl-i3',
        isDahua: true,
      });
    } else {
      const is4 = count === 4;
      items.push({
        category: 'xvr',
        title: is4 ? 'Gravador Dahua 4K Ultra HD WizSense 4 Canais' : 'Gravador Dahua 4K Ultra HD WizSense 8 Canais',
        model: is4 ? 'DH-XVR5104HS-4KL-I3' : 'DH-XVR5108HS-4KL-I3',
        description: 'Gravação em 4K Ultra HD (8MP), IA profunda com classificação humana/veicular e busca rápida',
        quantity: 1,
        unit: 'un.',
        unitPriceMZN: is4 ? 8800 : 13500,
        image: '/images/xvr_wizsense.jpg',
        productRefId: is4 ? 'dh-xvr5104hs4kl-13-t' : 'dh-xvr5108hs-4kl-i3',
        isDahua: true,
      });
    }

    // 3. FONTE DE ALIMENTAÇÃO (Power Supply)
    if (tier === 'economico') {
      const is4 = count === 4;
      items.push({
        category: 'power_supply',
        title: is4 ? 'Fonte Chaveada Estabilizada 12V 5A Colmeia' : 'Fonte Chaveada Estabilizada 12V 10A Colmeia',
        model: is4 ? 'PSU-12V-5A' : 'PSU-12V-10A',
        description: 'Bivolt automática 110V/220V com proteção contra curto-circuito e sobrecarga para CFTV',
        quantity: 1,
        unit: 'un.',
        unitPriceMZN: is4 ? 950 : 1650,
        image: '/images/power_supply.jpg',
        productRefId: 'dh-pfm344d-4ch-en',
      });
    } else if (tier === 'profissional') {
      items.push({
        category: 'power_supply',
        title: 'Caixa de Alimentação Centralizada 12V 10A 9 Saídas com Fusíveis PTC',
        model: 'DH-PFM341-9CH',
        description: 'Gabinete metálico com fechadura a chave, fusíveis rearmáveis independentes e LED por canal',
        quantity: 1,
        unit: 'un.',
        unitPriceMZN: 2200,
        image: '/images/power_supply.jpg',
        productRefId: 'dh-pfm344d-8ch-en',
        isDahua: true,
      });
    } else {
      items.push({
        category: 'power_supply',
        title: 'Caixa de Alimentação Profissional Dahua com Proteção Contra Surtos 4kV',
        model: 'DH-PFM344D-8CH-EN',
        description: 'Filtro anti-ruído e anti-interferência para 4K, isolamento galvânico e proteção contra descargas',
        quantity: 1,
        unit: 'un.',
        unitPriceMZN: 3500,
        image: '/images/power_supply.jpg',
        productRefId: 'dh-pfm344d-8ch-en',
        isDahua: true,
      });
    }

    // 4. BNC OU BALUN (Connectors or Video Baluns) + BNC / Plugs DC
    if (connectorType === 'bnc') {
      const bncQty = count * 2; // 2 BNC connectors per camera (one at camera, one at XVR)
      const p4Qty = count; // 1 P4 power jack per camera

      items.push({
        category: 'connectors',
        title: 'Conectores BNC Macho com Mola Parafuso Blindado',
        model: tier === 'premium' ? 'DH-PFM976-BNC4K' : 'DH-PFM976-BNCQ9P',
        description: `${bncQty} conectores (2 por câmera: 1 na câmera + 1 no XVR) com carcaça de retenção e mola de alívio`,
        quantity: bncQty,
        unit: 'un.',
        unitPriceMZN: tier === 'premium' ? 120 : 65,
        image: '/images/bnc_dc_connectors.jpg',
        productRefId: 'dh-pfm976-bncq9p',
        isDahua: true,
      });

      items.push({
        category: 'connectors',
        title: 'Conectores Plug P4 Macho com Borne Borboleta para CFTV',
        model: 'CON-P4-M',
        description: `${p4Qty} conectores de alimentação DC 12V com fixação por parafuso sem solda`,
        quantity: p4Qty,
        unit: 'un.',
        unitPriceMZN: 50,
        image: '/images/bnc_dc_connectors.jpg',
      });
    } else {
      // Balun option
      items.push({
        category: 'connectors',
        title: 'Pares de Balun de Vídeo Passivo Dahua HDCVI',
        model: tier === 'premium' ? 'DH-PFM800B-4K' : 'DH-PFM800-4MP',
        description: `${count} pares de baluns de vídeo passivos com proteção antiestática ESD e transmissão estável`,
        quantity: count,
        unit: 'pares',
        unitPriceMZN: tier === 'premium' ? 520 : 350,
        image: '/images/bnc_dc_connectors.jpg',
        isDahua: true,
      });

      items.push({
        category: 'connectors',
        title: 'Conectores Plug P4 Macho e Fêmea com Borne para Balun',
        model: 'CON-P4-KIT',
        description: `${count} pares Macho/Fêmea de conectores para envio de alimentação pela fiação`,
        quantity: count,
        unit: 'pares',
        unitPriceMZN: 90,
        image: '/images/bnc_dc_connectors.jpg',
      });
    }

    // 5. CABO COAXIAL (Coaxial Cable)
    const cableMeters = count === 4 ? (tier === 'premium' ? 200 : 100) : (tier === 'premium' ? 305 : 200);
    const cableRolls = count === 4 && tier !== 'premium' ? '1 Bobina de 100m' : count === 8 && tier !== 'premium' ? '1 Bobina de 200m' : '1 Rolo Completo 305m';
    
    items.push({
      category: 'cable',
      title: tier === 'premium' 
        ? 'Bobina Cabo Coaxial RG59 100% Cobre Homologado Dahua com Bipolar de Alimentação' 
        : 'Bobina Cabo Coaxial Bipolar RG59 4mm com Fio de Alimentação Integrado',
      model: tier === 'premium' ? 'DH-PFM941I-RG59N-305' : count === 4 ? 'DH-PFM941I-RG59N-21-100' : 'DH-PFM941I-RG59N-21-200',
      description: `${cableRolls} (${cableMeters} metros) de cabo coaxial blindado com condutor de alimentação bipolar integrado`,
      quantity: 1,
      unit: 'bobina',
      unitPriceMZN: cableMeters === 100 ? 1850 : cableMeters === 200 ? 3600 : 5900,
      image: '/images/cable_coaxial.jpg',
      productRefId: 'dh-pfm941i-rg59n-21-100',
      isDahua: true,
    });

    // 6. DISCO RÍGIDO (HDD Surveillance)
    const hddMap = {
      '1tb': {
        title: 'Disco Rígido Especial Vigilância Western Digital Purple 1TB',
        model: 'WD10PURZ',
        price: 4200,
        days: count === 4 ? '15 a 20 dias' : '8 a 12 dias',
      },
      '2tb': {
        title: 'Disco Rígido Especial Vigilância Western Digital Purple 2TB',
        model: 'WD20PURZ',
        price: 5600,
        days: count === 4 ? '30 a 40 dias' : '18 a 25 dias',
      },
      '4tb': {
        title: 'Disco Rígido Especial Vigilância Western Digital Purple 4TB',
        model: 'WD40PURZ',
        price: 8900,
        days: count === 4 ? '60 a 75 dias' : '35 a 45 dias',
      },
    };

    const hddConfig = hddMap[currentHdd];
    items.push({
      category: 'hdd',
      title: hddConfig.title,
      model: hddConfig.model,
      description: `Tecnologia AllFrame Surveillance 24/7 para gravação contínua sem quebras de frames. Retenção estimada: ~${hddConfig.days}`,
      quantity: 1,
      unit: 'un.',
      unitPriceMZN: hddConfig.price,
      image: '/images/hdd.jpg',
      productRefId: currentHdd === '1tb' ? 'wd-purple-1tb' : currentHdd === '2tb' ? 'wd-purple-2tb' : 'wd-purple-4tb',
    });

    // 7. OPTIONAL ADD-ONS (Cerca Elétrica Nemtek & Alarme Dahua AirShield)
    if (hasElectricFence) {
      items.push({
        category: 'addon',
        title: 'Kit Cerca Elétrica de Alta Segurança Nemtek Wizord 4i (4 Joules)',
        model: 'NEMTEK-WIZ4I-KIT',
        description: 'Eletrificador 4 Joules com chave de emergência, Sirene de 30W, Bobina de arame alumínio e bateria de backup',
        quantity: 1,
        unit: 'kit',
        unitPriceMZN: 13800,
        image: '/images/energizer.jpg',
        productRefId: 'nemtek-e-wiz4i',
      });
    }

    if (hasAlarm) {
      items.push({
        category: 'addon',
        title: 'Kit Central de Alarme Sem Fio Dahua AirShield 4G + Sensores PIR',
        model: 'DHI-ART-ARC3800H-03-FW2',
        description: 'Hub Central 4G/Wi-Fi com aplicativo móvel DMSS, 2x Sensores de Movimento PIR sem fio e Controle Remoto',
        quantity: 1,
        unit: 'kit',
        unitPriceMZN: 14500,
        image: '/images/alarm_airshield.jpg',
        productRefId: 'dhi-art-arc3800h-03-fw2',
        isDahua: true,
      });
    }

    return items;
  }, [channels, tier, connectorType, cameraStyle, currentHdd, hasElectricFence, hasAlarm]);

  // Total price calculation
  const totalKitPriceMZN = useMemo(() => {
    return kitItems.reduce((acc, item) => acc + item.quantity * item.unitPriceMZN, 0);
  }, [kitItems]);

  // Convert kit items to real catalog products for quoting
  const getCatalogProductsFromKit = (): Product[] => {
    const list: Product[] = [];
    kitItems.forEach((item) => {
      const matched = PRODUCTS.find((p) => p.id === item.productRefId || p.model.toLowerCase() === item.model.toLowerCase());
      if (matched) {
        list.push(matched);
      } else {
        // Fallback synthetic item matching Product interface
        list.push({
          id: `kit-${item.model.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
          model: item.model,
          name: item.title,
          category: 'cctv',
          subcategory: 'Kit de Segurança',
          brand: item.isDahua ? 'Dahua' : 'TechSol',
          sku: item.model,
          priceMZN: item.unitPriceMZN,
          stockQty: 25,
          description: item.description,
          highlights: ['Componente de Kit Oficial', item.description],
          specs: { Modelo: item.model, Categoria: item.category },
          inStock: true,
          stockStatus: 'Em Stock',
          image: item.image,
          warranty: '1 Ano de Garantia Oficial Dahua Moçambique',
          datasheetAvailable: true,
        });
      }
    });
    return list;
  };

  const handleAddAllToQuote = () => {
    const prods = getCatalogProductsFromKit();
    onAddProductsToQuote(prods);
    setKitAddedFeedback(true);
    setTimeout(() => setKitAddedFeedback(false), 3000);
  };

  const handleWhatsAppKit = () => {
    const tierName = tier === 'economico' ? 'ECONÓMICO (Cooper 1080p)' : tier === 'profissional' ? 'PROFISSIONAL (WizSense 2MP/5MP com Áudio)' : 'PREMIUM (Full-Color 24/7 ColorVu & 4K)';
    let msg = `*SIMULAÇÃO DE KIT CFTV ANALÓGICO DAHUA - TECHSOL SU LDA*\n`;
    msg += `📍 Showroom: Av. Josina Machel 923, Maputo\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `📹 *Configuração do Kit:* ${channels} Câmeras (${tierName})\n`;
    msg += `🔌 *Tipo de Conexão:* ${connectorType === 'bnc' ? 'Conectores BNC Blindados + Plugs P4' : 'Pares de Balun de Vídeo HDCVI'}\n`;
    msg += `💾 *Armazenamento:* WD Purple Surveillance ${currentHdd.toUpperCase()}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `*LISTA DE MATERIAIS INCLUSOS (BOM):*\n`;

    kitItems.forEach((item, idx) => {
      const lineTotal = item.quantity * item.unitPriceMZN;
      msg += `${idx + 1}. *${item.title}* [${item.model}]\n`;
      msg += `   • ${item.quantity} ${item.unit} x ${item.unitPriceMZN.toLocaleString('pt-MZ')} MT = *${lineTotal.toLocaleString('pt-MZ')} MT*\n`;
    });

    msg += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `💰 *VALOR TOTAL ESTIMADO: ${totalKitPriceMZN.toLocaleString('pt-MZ')} MT*\n`;
    msg += `🛡️ *Garantia:* 1 Ano Oficial Dahua Moçambique\n\n`;
    msg += `Por favor, confirmem a disponibilidade para levantamento ou entrega em Maputo/Províncias. Obrigado!`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section id="kit-builder" className="py-12 lg:py-16 bg-slate-50 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Title & Subtitle */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider mb-1">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>Simulador Profissional de Kits CFTV</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Monte Seu Kit Analógico Dahua: 4 ou 8 Canais
          </h2>
          <p className="mt-1 text-sm sm:text-base text-slate-600">
            Simulação completa com todos os itens de instalação: <strong>Câmeras</strong>, <strong>Power Supply</strong>, <strong>Conectores BNC ou Balun</strong>, <strong>Cabo Coaxial</strong> e <strong>Disco WD Purple</strong>. Escolha o patamar ideal para o seu projeto.
          </p>
        </div>

        {/* 1. Channel Selector (4 Canais vs 8 Canais) */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Canais do Sistema:</span>
          <div className="flex gap-2">
            {[4, 8, 16].map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setChannels(ch as 4 | 8 | 16)}
                className={`py-2 px-4 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer ${
                  channels === ch
                    ? 'bg-red-600 text-white border-red-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {ch} Câmeras ({ch} Canais)
              </button>
            ))}
          </div>
        </div>

        {/* 2. Tier Selection: Económico vs Profissional vs Premium */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          
          {/* Económico */}
          <div
            onClick={() => setTier('economico')}
            className={`p-4 rounded-2xl border transition-all cursor-pointer relative ${
              tier === 'economico'
                ? 'bg-white border-red-600 shadow-md ring-2 ring-red-600/20'
                : 'bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Patamar 01</span>
              {tier === 'economico' && (
                <span className="flex items-center gap-1 text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
                  <Check className="w-3 h-3" /> Selecionado
                </span>
              )}
            </div>
            <h3 className="text-base font-extrabold text-slate-900">Económico (Série Cooper)</h3>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Câmeras 1080p Full HD (DH-HAC-B1A21P) com Smart IR 20m + XVR WizSense com detecção humana e veicular.
            </p>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Melhor Custo-Benefício</span>
              <span className="font-mono font-extrabold text-red-600">Desde 1.700 MT/câm</span>
            </div>
          </div>

          {/* Profissional */}
          <div
            onClick={() => setTier('profissional')}
            className={`p-4 rounded-2xl border transition-all cursor-pointer relative ${
              tier === 'profissional'
                ? 'bg-white border-red-600 shadow-md ring-2 ring-red-600/20'
                : 'bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Patamar 02 · Recomendado</span>
              {tier === 'profissional' && (
                <span className="flex items-center gap-1 text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
                  <Check className="w-3 h-3" /> Selecionado
                </span>
              )}
            </div>
            <h3 className="text-base font-extrabold text-slate-900">Profissional (WizSense + Áudio)</h3>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Câmeras com Microfone Embutido (Áudio sobre Coaxial) + XVR Pentabrido com Reconhecimento Facial e IA perimetral.
            </p>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Segurança com Áudio 24/7</span>
              <span className="font-mono font-extrabold text-slate-900">Fonte Central Metálica</span>
            </div>
          </div>

          {/* Premium */}
          <div
            onClick={() => setTier('premium')}
            className={`p-4 rounded-2xl border transition-all cursor-pointer relative ${
              tier === 'premium'
                ? 'bg-white border-red-600 shadow-md ring-2 ring-red-600/20'
                : 'bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Patamar 03 · Máxima Performance
              </span>
              {tier === 'premium' && (
                <span className="flex items-center gap-1 text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
                  <Check className="w-3 h-3" /> Selecionado
                </span>
              )}
            </div>
            <h3 className="text-base font-extrabold text-slate-900">Premium (Full-Color 24/7 & 4K)</h3>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Câmeras Full-Color ColorVu 24/7 (100% coloridas na escuridão) + XVR 4K Ultra HD + Fonte Dahua com filtro anti-surto.
            </p>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Imagens Coloridas de Noite</span>
              <span className="font-mono font-extrabold text-amber-600">4K Ultra HD</span>
            </div>
          </div>
        </div>

        {/* 3. Detailed Customization Bar (Connectors & Cameras Format) */}
        <div className="mt-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          
          {/* Connector Choice: BNC vs Balun */}
          <div>
            <label className="font-bold text-slate-700 block mb-1.5 flex items-center gap-1.5">
              <Cable className="w-3.5 h-3.5 text-red-600" />
              <span>Conexão de Vídeo (BNC ou Balun):</span>
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConnectorType('bnc')}
                className={`flex-1 py-1.5 px-2.5 rounded-lg font-bold border transition-colors cursor-pointer ${
                  connectorType === 'bnc'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Conectores BNC + Plugs P4
              </button>
              <button
                type="button"
                onClick={() => setConnectorType('balun')}
                className={`flex-1 py-1.5 px-2.5 rounded-lg font-bold border transition-colors cursor-pointer ${
                  connectorType === 'balun'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Pares de Video Balun
              </button>
            </div>
          </div>

          {/* Camera Style Choice */}
          <div>
            <label className="font-bold text-slate-700 block mb-1.5 flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-red-600" />
              <span>Formato das Câmeras:</span>
            </label>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setCameraStyle('misto')}
                className={`flex-1 py-1.5 px-2 rounded-lg font-bold border transition-colors cursor-pointer text-center ${
                  cameraStyle === 'misto'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                50% Bullet / 50% Dome
              </button>
              <button
                type="button"
                onClick={() => setCameraStyle('bullet')}
                className={`flex-1 py-1.5 px-2 rounded-lg font-bold border transition-colors cursor-pointer text-center ${
                  cameraStyle === 'bullet'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                100% Bullet (Exterior)
              </button>
              <button
                type="button"
                onClick={() => setCameraStyle('dome')}
                className={`flex-1 py-1.5 px-2 rounded-lg font-bold border transition-colors cursor-pointer text-center ${
                  cameraStyle === 'dome'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                100% Dome (Interior)
              </button>
            </div>
          </div>

          {/* Hard Drive Selector */}
          <div>
            <label className="font-bold text-slate-700 block mb-1.5 flex items-center gap-1.5">
              <HardDrive className="w-3.5 h-3.5 text-red-600" />
              <span>Disco Vigilância Western Digital Purple:</span>
            </label>
            <div className="flex gap-1.5">
              {(['1tb', '2tb', '4tb'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setStorageSize(sz)}
                  className={`flex-1 py-1.5 px-2 rounded-lg font-bold border transition-colors cursor-pointer font-mono ${
                    currentHdd === sz
                      ? 'bg-red-600 text-white border-red-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {sz.toUpperCase()} WD Purple
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Complete Bill of Materials (BOM) & Summary */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Bill of Materials Table */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-red-600" />
                  <span>Lista de Materiais e Peças Inclusas (BOM Oficial)</span>
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Equipamentos homologados pela Dahua Technology com garantia oficial de 1 ano.
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                {kitItems.length} Itens Inclusos
              </span>
            </div>

            {/* Table / List */}
            <div className="divide-y divide-slate-100">
              {kitItems.map((item, index) => {
                const lineTotal = item.quantity * item.unitPriceMZN;

                return (
                  <div key={index} className="p-3.5 sm:p-4 hover:bg-slate-50/80 transition-colors flex items-start gap-3.5">
                    {/* Item Image */}
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-slate-100 border border-slate-200 p-1 shrink-0 flex items-center justify-center">
                      <img
                        src={item.image}
                        alt={item.title}
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (target.src !== '/images/cam_hfw1439.jpg') {
                            target.src = '/images/cam_hfw1439.jpg';
                          }
                        }}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    {/* Item Description */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-[10px] font-bold text-red-600 uppercase bg-red-50 border border-red-100 px-1.5 py-0.5 rounded">
                          {item.model}
                        </span>
                        {item.isDahua && (
                          <span className="text-[9px] font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
                            Dahua Security
                          </span>
                        )}
                      </div>
                      <h5 className="text-xs sm:text-sm font-bold text-slate-900 mt-1 leading-snug">
                        {item.title}
                      </h5>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        {item.description}
                      </p>
                    </div>

                    {/* Quantity & Price */}
                    <div className="text-right shrink-0">
                      <div className="text-xs font-bold text-slate-700">
                        {item.quantity} {item.unit}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        x {item.unitPriceMZN.toLocaleString('pt-MZ')} MT
                      </div>
                      <div className="font-mono text-xs sm:text-sm font-extrabold text-slate-900 mt-0.5">
                        {lineTotal.toLocaleString('pt-MZ')} <span className="text-[10px] text-red-600">MT</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Optional Integrations Box */}
            <div className="p-4 bg-slate-50/70 border-t border-slate-100 space-y-2">
              <div className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                Complementos de Proteção Perimetral:
              </div>

              {/* Electric fence */}
              <label className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer">
                <div className="flex items-center gap-2.5">
                  <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">
                      Adicionar Cerca Elétrica Nemtek Wizord 4i (4 Joules)
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Eletrificador Nemtek + Bobina Arame Alumínio + Sirene 30W (+13.800 MT)
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={hasElectricFence}
                  onChange={(e) => setHasElectricFence(e.target.checked)}
                  className="h-4 w-4 accent-red-600 rounded cursor-pointer"
                />
              </label>

              {/* Wireless Alarm */}
              <label className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer">
                <div className="flex items-center gap-2.5">
                  <Activity className="w-4 h-4 text-red-600 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">
                      Adicionar Alarme Sem Fio Dahua AirShield 4G
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Central Hub 4G/Wi-Fi + Sensores de Movimento PIR + Notificação no Telemóvel (+14.500 MT)
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={hasAlarm}
                  onChange={(e) => setHasAlarm(e.target.checked)}
                  className="h-4 w-4 accent-red-600 rounded cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Summary & Checkout Column */}
          <div className="lg:col-span-4 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-md space-y-5 sticky top-24">
            
            {/* Header summary */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Resumo da Simulação
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  Stock Disponível
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 mt-1">
                Kit Dahua {channels} Câmeras · {tier === 'economico' ? 'Económico' : tier === 'profissional' ? 'Profissional' : 'Premium'}
              </h3>
            </div>

            {/* Price Block */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[11px] uppercase font-semibold text-slate-500 block">
                Valor Total do Kit Completo:
              </span>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono mt-1">
                {totalKitPriceMZN.toLocaleString('pt-MZ')} <span className="text-base text-red-600 font-sans">MT</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-red-600 shrink-0" />
                <span>1 Ano de Garantia Oficial Dahua Moçambique</span>
              </p>
            </div>

            {/* Highlights Breakdown */}
            <div className="space-y-2 text-xs text-slate-700 border-t border-b border-slate-100 py-3">
              <div className="flex justify-between py-0.5">
                <span className="text-slate-500">Câmeras:</span>
                <span className="font-bold text-slate-900">{channels}x Dahua {tier === 'economico' ? '1080p' : tier === 'profissional' ? '2MP Áudio' : 'Full-Color 24/7'}</span>
              </div>
              <div className="flex justify-between py-0.5">
                <span className="text-slate-500">Gravador:</span>
                <span className="font-bold text-slate-900">XVR WizSense ({channels}ch)</span>
              </div>
              <div className="flex justify-between py-0.5">
                <span className="text-slate-500">Power Supply:</span>
                <span className="font-bold text-slate-900">Fonte Estabilizada Inclusa</span>
              </div>
              <div className="flex justify-between py-0.5">
                <span className="text-slate-500">Conectores:</span>
                <span className="font-bold text-slate-900">{connectorType === 'bnc' ? 'BNC Parafuso + P4' : 'Baluns HDCVI'}</span>
              </div>
              <div className="flex justify-between py-0.5">
                <span className="text-slate-500">Cabo Coaxial:</span>
                <span className="font-bold text-slate-900">Bobina RG59 com Força</span>
              </div>
              <div className="flex justify-between py-0.5">
                <span className="text-slate-500">Armazenamento:</span>
                <span className="font-bold text-slate-900">WD Purple {currentHdd.toUpperCase()}</span>
              </div>
              {hasElectricFence && (
                <div className="flex justify-between py-0.5 text-amber-700 font-semibold">
                  <span>Cerca Elétrica:</span>
                  <span>Nemtek Wizord 4i Inclusa</span>
                </div>
              )}
              {hasAlarm && (
                <div className="flex justify-between py-0.5 text-red-700 font-semibold">
                  <span>Alarme Sem Fio:</span>
                  <span>AirShield 4G Incluso</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleWhatsAppKit}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Pedir Cotação deste Kit no WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleAddAllToQuote}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-all active:scale-95 cursor-pointer shadow-xs"
              >
                {kitAddedFeedback ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>Todas as Peças Adicionadas à Cotação!</span>
                  </>
                ) : (
                  <>
                    <PlusCircle className="w-4 h-4" />
                    <span>Adicionar Peças do Kit à Sacola</span>
                  </>
                )}
              </button>

              <div className="pt-2 text-center">
                <a
                  href="https://www.dahuasecurity.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 hover:text-red-600 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Verificar Linha Oficial no DahuaSecurity.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
