'use client';

import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Truck, ShieldCheck, Star, ChevronRight, MapPin, Calculator, X, Check, Globe, Clock, Package, ThumbsUp, ArrowUp, Zap, ExternalLink, FileText } from 'lucide-react';

// --- CONTENT DATA ---
const content = {
  en: {
    tagline: "Move Without Stress",
    subtag: "Premium Packers & Movers",
    offer: "City Shifting Offer",
    startPrice: "₹1499",
    calculator: "Estimate Cost",
    calcTitle: "Smart Quote Engine",
    distanceLabel: "Distance",
    sizeLabel: "Move Size",
    floorLabel: "Floor Level",
    liftLabel: "Service Lift?",
    typeLabel: "Movement Type",
    getQuote: "Get Exact Quote on WhatsApp",
    teamTitle: "Direct Contact Numbers",
    reviewsTitle: "What Customers Say",
    processTitle: "How We Work",
    ctaCall: "Call Now",
    ctaChat: "WhatsApp",
    webBtn: "Visit Official Website",
    trustBadge: "Govt. Recognized & IBA Approved Bills",
    selectCall: "Select Number to Call",
    selectWa: "Select WhatsApp Number",
    steps: [
      { title: "Book", desc: "Call or message" },
      { title: "Pack", desc: "Safe packing" },
      { title: "Move", desc: "Fast transport" },
      { title: "Unpack", desc: "We set it up" }
    ]
  },
  hi: {
    tagline: "शिफ्टिंग अब हुई आसान",
    subtag: "प्रीमियम पैकर्स एंड मूवर्स",
    offer: "लोकल शिफ्टिंग ऑफर",
    startPrice: "₹1499",
    calculator: "खर्च देखें (Estimate)",
    calcTitle: "शिफ्टिंग का खर्चा देखें",
    distanceLabel: "दूरी (किलोमीटर)",
    sizeLabel: "घर का साइज",
    floorLabel: "कौन सा फ्लोर?",
    liftLabel: "लिफ्ट है?",
    typeLabel: "कहाँ जाना है?",
    getQuote: "व्हाट्सएप पर रेट पूछें",
    teamTitle: "संपर्क नंबर",
    reviewsTitle: "ग्राहकों की राय",
    processTitle: "काम कैसे होता है",
    ctaCall: "कॉल करें",
    ctaChat: "चैट करें",
    webBtn: "वेबसाइट देखें",
    trustBadge: "Govt. Recognized & IBA Approved Bills",
    selectCall: "कॉल करने के लिए नंबर चुनें",
    selectWa: "व्हाट्सएप नंबर चुनें",
    steps: [
      { title: "बुक", desc: "कॉल/मैसेज करें" },
      { title: "पैकिंग", desc: "सुरक्षित पैकिंग" },
      { title: "शिफ्टिंग", desc: "आराम से शिफ्ट" },
      { title: "सेटिंग", desc: "सामान जमाना" }
    ]
  }
};

const reviews = [
  { name: "Rahul S.", area: "Rohini", text: "Best service in Delhi. Very professional staff.", rating: 5 },
  { name: "Amit K.", area: "Dwarka", text: "No hidden charges. They shifted my 2BHK safely.", rating: 5 },
  { name: "Priya M.", area: "Noida", text: "Very polite team. Delivered on time.", rating: 4 },
];

export default function NewAashiyanaCard() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [mounted, setMounted] = useState(false);
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  // State for the Call/WhatsApp selection modal
  const [actionType, setActionType] = useState<'call' | 'whatsapp' | null>(null);

  // --- CALCULATOR STATES ---
  const [moveSize, setMoveSize] = useState('1BHK');
  const [distance, setDistance] = useState(10);
  const [moveType, setMoveType] = useState<'local' | 'outstation'>('local');
  const [floor, setFloor] = useState(1); // 0 = Ground
  const [hasLift, setHasLift] = useState(true);

  const t = content[lang];

  useEffect(() => {
    setMounted(true);
  }, []);

  // --- SMART HISTORY & SCROLL LOCK ---
  useEffect(() => {
    if (showQuoteModal || actionType) {
      document.body.style.overflow = 'hidden';
      if (showQuoteModal) window.history.pushState({ modalOpen: true }, '', '#calculator');
    } else {
      document.body.style.overflow = 'unset';
      if (window.location.hash === '#calculator') {
        window.history.back();
      }
    }
    const handlePopState = () => {
      if (showQuoteModal) setShowQuoteModal(false);
      if (actionType) setActionType(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.body.style.overflow = 'unset';
    };
  }, [showQuoteModal, actionType]);

  // --- PRICE LOGIC ENGINE ---
  const calculatePrice = () => {
    let base = 2000;
    if (moveSize === '2BHK') base = 4500;
    if (moveSize === '3BHK+') base = 7500;

    let distanceCost = distance * 500;

    let floorCost = 0;
    if (!hasLift && floor > 0) {
      floorCost = floor * 500;
    }

    return base + distanceCost + floorCost;
  };

  const finalPrice = calculatePrice();
  const formattedPrice = new Intl.NumberFormat('en-IN').format(finalPrice);

  const phoneNumbers = [
    "9312585500", // Primary
    "9990585500", // Secondary
    "9718551001"  // Tertiary
  ];

  return (
    <div className={`min-h-screen bg-slate-50 font-sans text-slate-900 pb-40 transition-opacity duration-1000 overflow-x-hidden w-full max-w-full relative ${mounted ? 'opacity-100' : 'opacity-0'}`}>

      {/* --- LANG TOGGLE --- */}
      <button
        onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
        className="fixed top-4 right-4 z-30 bg-white/90 backdrop-blur-md border border-slate-200 shadow-lg px-3 py-1.5 rounded-full flex items-center gap-2 active:scale-90 transition-transform"
      >
        <Globe size={16} className="text-blue-600" />
        <span className="text-xs font-bold text-slate-700">{lang === 'en' ? 'हिन्दी' : 'English'}</span>
      </button>

      {/* --- HEADER --- */}
      <div className="relative bg-blue-950 pt-12 pb-24 rounded-b-[3rem] overflow-hidden shadow-2xl w-full">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,_#eab308_0%,_transparent_60%)] animate-pulse-slow"></div>
        <div className="relative z-10 px-6 text-center">

          {/* TRUST BADGE */}
          <div className="inline-flex items-center gap-1 bg-green-500/20 border border-green-500/30 px-3 py-1 rounded-full mb-4 backdrop-blur-sm">
            <FileText size={12} className="text-green-300" />
            <span className="text-[9px] font-bold text-green-100 tracking-wider uppercase">{t.trustBadge}</span>
          </div>

          <h1 className="text-3xl font-black text-white leading-tight tracking-tight drop-shadow-xl mb-2">
            New Aashiyana<br />
            <span className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 animate-shimmer bg-[length:200%_auto]">
              Packers & Movers
            </span>
          </h1>
          <p className="text-blue-200 text-sm font-medium opacity-90">{t.subtag}</p>
        </div>
      </div>

      {/* --- MAIN CARD --- */}
      <div className="px-5 -mt-16 relative z-20 w-full">
        <div className="bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] p-1.5 ring-1 ring-slate-100">
          <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-2xl p-6 text-center border border-slate-100">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{t.offer}</p>
            <div className="flex justify-center items-end gap-1 mb-4">
              <span className="text-lg text-slate-400 font-bold mb-2">@</span>
              <span className="text-6xl font-black text-blue-950 tracking-tighter drop-shadow-sm">{t.startPrice}</span>
              <span className="text-xl text-yellow-500 font-bold mb-4">*</span>
            </div>

            <button
              onClick={() => setShowQuoteModal(true)}
              className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 active:scale-95 transition-all hover:bg-blue-700"
            >
              <Calculator size={18} /> {t.calculator}
            </button>
          </div>
        </div>
      </div>

      {/* --- WEBSITE LINK BUTTON --- */}
      <div className="px-5 mt-6 w-full">
        <a
          href="https://newashiyanapackers.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-200 active:scale-95 transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="bg-slate-100 p-2.5 rounded-full text-slate-600">
              <Globe size={20} />
            </div>
            <span className="text-sm font-bold text-slate-700">{t.webBtn}</span>
          </div>
          <ExternalLink size={16} className="text-slate-400" />
        </a>
      </div>

      {/* --- HOW IT WORKS (1x4 Clean Boxed Layout) --- */}
      <div className="px-5 mt-10 w-full">
        <h3 className="text-slate-800 font-bold text-lg mb-4 flex items-center gap-2 ml-1">
          <Clock size={20} className="text-blue-600" /> {t.processTitle}
        </h3>

        {/* Unified Box Container */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 relative">

          {/* Background Connecting Line */}
          <div className="absolute top-8 left-[12.5%] right-[12.5%] h-[2px] bg-slate-100 z-0"></div>

          <div className="grid grid-cols-4 gap-1 relative z-10">
            {t.steps.map((step, i) => {
              const icons = [
                <Phone size={14} className="text-blue-500" />,
                <Package size={14} className="text-orange-500" />,
                <Truck size={14} className="text-green-500" />,
                <Check size={14} className="text-purple-500" />
              ];

              return (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className="bg-white w-8 h-8 rounded-full flex items-center justify-center mb-2 border-2 border-slate-50 shadow-sm relative">
                    {icons[i]}
                  </div>
                  <p className="text-[10px] sm:text-[11px] font-bold text-slate-800 uppercase tracking-tight leading-tight">{step.title}</p>
                  <p className="text-[8px] sm:text-[9px] text-slate-400 mt-0.5 leading-tight w-full px-0.5">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* --- CONTACT LIST --- */}
      <div className="px-5 mt-10 space-y-3 w-full">
        <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest ml-2 mb-2">{t.teamTitle}</h3>
        {phoneNumbers.map((num, index) => (
          <a
            key={index}
            href={`tel:+91${num}`}
            className="group relative flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100 overflow-hidden active:scale-95 transition-all"
          >
            <div className="absolute inset-0 w-1 bg-blue-500 group-hover:w-full group-hover:bg-blue-50 transition-all duration-300 opacity-20"></div>
            <div className="relative flex items-center gap-4 z-10 w-full">
              <div className="bg-blue-100 text-blue-700 p-3 rounded-full">
                <Phone size={20} />
              </div>
              <p className="text-slate-900 text-xl font-bold font-mono tracking-tight flex-1">
                {num.replace(/(\d{5})(\d{5})/, '$1 $2')}
              </p>
              <ChevronRight size={20} className="text-slate-300 group-hover:text-blue-500" />
            </div>
          </a>
        ))}
      </div>

      {/* --- REVIEWS --- */}
      <div className="mt-12 bg-white py-8 border-y border-slate-100 w-full">
        <div className="px-6 mb-4 flex justify-between items-end">
          <h3 className="text-slate-800 font-bold text-lg">{t.reviewsTitle}</h3>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} className="text-yellow-400 fill-yellow-400" />)}
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto px-6 pb-4 scrollbar-hide snap-x w-full" style={{ scrollbarWidth: 'none' }}>
          {reviews.map((rev, i) => (
            <div key={i} className="min-w-[260px] bg-slate-50 p-5 rounded-2xl border border-slate-100 snap-center shadow-sm">
              <p className="text-slate-600 text-sm italic mb-3">"{rev.text}"</p>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center text-blue-800 font-bold text-xs">
                    {rev.name[0]}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">{rev.name}</p>
                    <p className="text-[10px] text-slate-400">{rev.area}</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(rev.rating)].map((_, i) => <Star key={i} size={10} className="text-yellow-400 fill-yellow-400" />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- FOOTER (Updated Location Text) --- */}
      <div className="mt-10 px-6 text-center opacity-60 w-full">
        <div className="inline-flex items-center gap-1 text-slate-400 text-[11px] font-medium leading-tight">
          <MapPin size={12} className="flex-shrink-0" /> Serves Delhi NCR Locally & All India in Outstation Service
        </div>
        <p className="text-[10px] mt-2">© 2026 New Aashiyana Packers And Movers</p>
      </div>

      {/* --- STICKY FOOTER --- */}
      <div className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-xl border-t border-slate-200 p-4 z-40 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.1)]">
        <div className="flex gap-3 max-w-md mx-auto">
          {/* Action buttons opening the menu modal */}
          <button
            onClick={() => setActionType('call')}
            className="flex-1 bg-blue-900 text-white py-3.5 rounded-xl font-bold text-center shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <Phone size={18} className="text-blue-300" /> {t.ctaCall}
          </button>
          <button
            onClick={() => setActionType('whatsapp')}
            className="flex-1 bg-[#25D366] text-white py-3.5 rounded-xl font-bold text-center shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <MessageCircle size={18} /> {t.ctaChat}
          </button>
        </div>
      </div>

      {/* --- SELECT NUMBER MODAL (For Call / WhatsApp) --- */}
      {actionType && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in w-full h-full">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setActionType(null)}></div>

          <div className="relative bg-slate-50 w-full max-w-sm rounded-t-[2rem] sm:rounded-3xl animate-slide-up shadow-2xl z-50 p-6 pb-10 sm:pb-6">
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6 sm:hidden"></div>

            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-xl text-slate-800">
                {actionType === 'call' ? t.selectCall : t.selectWa}
              </h3>
              <button onClick={() => setActionType(null)} className="bg-slate-200 p-2 rounded-full hover:bg-slate-300 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3">
              {phoneNumbers.map((num, index) => (
                <a
                  key={index}
                  href={actionType === 'call' ? `tel:+91${num}` : `https://wa.me/91${num}?text=Hi`}
                  onClick={() => setActionType(null)}
                  className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 active:scale-95 transition-transform shadow-sm"
                >
                  <div className={`p-3 rounded-full ${actionType === 'call' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                    {actionType === 'call' ? <Phone size={20} /> : <MessageCircle size={20} />}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-xl tracking-tight text-slate-800">{num.replace(/(\d{5})(\d{5})/, '$1 $2')}</p>
                  </div>
                  <ChevronRight size={20} className="text-slate-300" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- SMART CALCULATOR MODAL --- */}
      {showQuoteModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in w-full h-full">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowQuoteModal(false)}></div>

          <div className="relative bg-slate-50 w-full max-w-sm rounded-t-[2rem] sm:rounded-3xl animate-slide-up shadow-2xl z-50 max-h-[95vh] overflow-y-auto pb-6">

            <div className="sticky top-0 bg-slate-50 z-20 px-6 pt-6 pb-2 border-b border-slate-100 flex justify-between items-center rounded-t-[2rem]">
              <div>
                <h3 className="font-bold text-xl text-slate-800 flex items-center gap-2">
                  <Zap size={20} className="text-yellow-500 fill-yellow-500" /> {t.calcTitle}
                </h3>
              </div>
              <button onClick={() => setShowQuoteModal(false)} className="bg-slate-200 p-2 rounded-full hover:bg-slate-300">
                <X size={20} />
              </button>
            </div>

            <div className="px-6 py-4 space-y-6">

              <div>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-2">{t.typeLabel}</p>
                <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
                  <button
                    onClick={() => { setMoveType('local'); setDistance(10); }}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${moveType === 'local' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500'}`}
                  >
                    Local (NCR)
                  </button>
                  <button
                    onClick={() => { setMoveType('outstation'); setDistance(200); }}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${moveType === 'outstation' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500'}`}
                  >
                    Outstation
                  </button>
                </div>
              </div>

              <div>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-2">{t.sizeLabel}</p>
                <div className="grid grid-cols-3 gap-2">
                  {['1BHK', '2BHK', '3BHK+'].map((size) => (
                    <button key={size} onClick={() => setMoveSize(size)}
                      className={`py-3 rounded-xl text-xs font-bold border transition-all ${moveSize === size ? 'bg-blue-50 border-blue-500 text-blue-700 ring-1 ring-blue-500' : 'bg-white text-slate-500 border-slate-200'}`}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wider">
                  <span>{t.distanceLabel}</span>
                  <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{distance} KM</span>
                </div>
                <input
                  type="range"
                  min={moveType === 'local' ? "1" : "50"}
                  max={moveType === 'local' ? "100" : "1500"}
                  step="5"
                  value={distance}
                  onChange={(e) => setDistance(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-2">{t.floorLabel}</p>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setFloor(Math.max(0, floor - 1))} className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center font-bold text-slate-600">-</button>
                    <div className="flex-1 text-center font-bold text-slate-800 bg-white py-1.5 rounded-lg border border-slate-200">
                      {floor === 0 ? "Ground" : floor}
                    </div>
                    <button onClick={() => setFloor(floor + 1)} className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center font-bold text-slate-600">+</button>
                  </div>
                </div>
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-2">{t.liftLabel}</p>
                  <button
                    onClick={() => setHasLift(!hasLift)}
                    className={`w-full py-1.5 rounded-lg text-sm font-bold border border-slate-200 transition-colors h-[34px] ${hasLift ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-50 text-red-500'}`}
                  >
                    {hasLift ? "Yes" : "No"}
                  </button>
                </div>
              </div>

              <div className="bg-blue-900 p-5 rounded-2xl text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 opacity-10"><Calculator size={60} /></div>
                <p className="text-xs text-blue-200 uppercase font-bold tracking-wider mb-1">Estimated Cost</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black tracking-tight">₹ {formattedPrice}</span>
                  <span className="text-sm font-medium text-blue-300">+ GST</span>
                </div>
                <p className="text-[10px] text-blue-300 mt-2 opacity-80">
                  *Based on the items
                </p>
              </div>

              <a
                href={`https://wa.me/9312585500?text=Hi, I need a quote for:%0A🏠 ${moveSize}%0A📍 ${moveType === 'local' ? 'Local' : 'Outstation'} (${distance}km)%0A🏢 Floor: ${floor} (${hasLift ? 'Lift' : 'No Lift'})%0A💰 Approx: ₹${formattedPrice}`}
                className="block w-full bg-[#25D366] text-white font-bold text-center py-4 rounded-xl shadow-xl hover:bg-green-600 transition-transform active:scale-95 flex justify-center items-center gap-2"
              >
                <MessageCircle size={22} /> {t.getQuote}
              </a>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}