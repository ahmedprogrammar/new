import React, { useState, useEffect } from 'react';
import { Home, MapPin, BookOpen, MessageSquare, Bell, User, Heart, LayoutGrid, Siren, X, Stethoscope, ShieldAlert, Baby, Radio, Activity, CheckCircle, Navigation, AlertTriangle, Globe } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../utils/translations';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  millionMode?: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, millionMode = false, language, setLanguage }) => {
  const [isSOSOpen, setIsSOSOpen] = useState(false);
  const [sosStep, setSosStep] = useState<'menu' | 'locating' | 'success'>('menu');
  const [sosType, setSosType] = useState<{ id: string, label: string, icon: any } | null>(null);

  const t = translations[language];

  useEffect(() => {
    const handleOpenSOS = () => setIsSOSOpen(true);
    window.addEventListener('open-sos', handleOpenSOS);
    return () => window.removeEventListener('open-sos', handleOpenSOS);
  }, []);

  const navItems = [
    { id: 'home', icon: Home, label: t.home },
    { id: 'map', icon: MapPin, label: t.map },
    { id: 'services', icon: LayoutGrid, label: t.services },
    !millionMode ? { id: 'rituals', icon: BookOpen, label: t.rituals } : null,
    !millionMode ? { id: 'chat', icon: MessageSquare, label: t.assistant } : null,
  ].filter(Boolean) as { id: string, icon: any, label: string }[];

  const handleSOSClick = (type: { id: string, label: string, icon: any }) => {
    setSosType(type);
    setSosStep('locating');
    // Simulate process
    setTimeout(() => {
        setSosStep('success');
    }, 2500);
  };

  const closeSOS = () => {
    setIsSOSOpen(false);
    setTimeout(() => {
        setSosStep('menu');
        setSosType(null);
    }, 300);
  };

  const toggleLanguage = () => {
    if (language === 'ar') setLanguage('fa');
    else if (language === 'fa') setLanguage('en');
    else setLanguage('ar');
  };

  const getLanguageLabel = (lang: Language) => {
    if (lang === 'ar') return 'العربية';
    if (lang === 'fa') return 'فارسی';
    return 'ENG';
  };

  return (
    <div className={`min-h-screen flex flex-col relative transition-colors duration-500 ${millionMode ? 'bg-slate-100' : 'bg-slate-50'}`}>
      {/* Top Header */}
      <header className={`text-white p-4 shadow-lg sticky top-0 z-40 transition-colors duration-500 ${millionMode ? 'bg-red-900' : 'bg-emerald-800'}`}>
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-lg border-2 transition-colors ${millionMode ? 'bg-red-600 border-red-400 text-white' : 'bg-amber-400 border-amber-200 text-emerald-900'}`}>
              ع
            </div>
            <div>
               <h1 className="text-lg font-bold font-amiri leading-none">
                 {millionMode ? t.millionModeTitle : t.appTitle}
               </h1>
               <p className={`text-[10px] opacity-90 ${millionMode ? 'text-red-200' : 'text-emerald-200'}`}>
                 {millionMode ? t.millionModeSubtitle : t.appSubtitle}
               </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             {millionMode ? (
                 <div className="flex items-center gap-1 bg-red-800/50 px-2 py-1 rounded-lg border border-red-700 animate-pulse">
                    <AlertTriangle size={14} className="text-amber-400" />
                    <span className="text-[10px] font-bold">{t.peakMode}</span>
                 </div>
             ) : (
                <>
                    <button 
                        onClick={toggleLanguage}
                        className="flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2 py-1.5 rounded-lg border border-white/10 transition-colors"
                        title="Change Language"
                    >
                        <Globe size={16} />
                        <span className="text-[10px] font-bold">{getLanguageLabel(language)}</span>
                    </button>
                    <button 
                    onClick={() => setActiveTab('favorites')}
                    className={`p-2 rounded-full transition-colors ${activeTab === 'favorites' ? 'bg-emerald-700 text-amber-300' : 'hover:bg-emerald-700'}`}
                    >
                    <Heart size={20} fill={activeTab === 'favorites' ? "currentColor" : "none"} />
                    </button>
                    <button className="relative p-2 hover:bg-emerald-700 rounded-full transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-emerald-800"></span>
                    </button>
                </>
             )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto p-4 mb-20 animate-in fade-in duration-300">
        {children}
      </main>

      {/* --- SMART SOS SYSTEM --- */}
      <button 
        onClick={() => setIsSOSOpen(true)}
        className={`fixed bottom-24 z-40 rounded-full shadow-xl flex items-center justify-center text-white border-4 border-white animate-pulse hover:scale-105 transition-transform active:scale-95 ${millionMode ? 'w-16 h-16 bg-red-700 shadow-red-900/50' : 'w-14 h-14 bg-red-600'}`}
        style={{ 
            boxShadow: '0 0 20px rgba(220, 38, 38, 0.5)',
            left: language === 'en' ? 'unset' : '1rem',
            right: language === 'en' ? '1rem' : 'unset'
        }}
      >
        <Siren size={millionMode ? 32 : 28} className="animate-wiggle" />
      </button>

      {/* Emergency Overlay */}
      {isSOSOpen && (
        <div className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-md flex flex-col items-center justify-center p-6 animate-in fade-in duration-300" dir={language === 'en' ? 'ltr' : 'rtl'}>
           
           {/* Close Button */}
           <button 
             onClick={closeSOS} 
             className={`absolute top-6 p-2 bg-white/10 rounded-full text-white hover:bg-white/20 ${language === 'en' ? 'right-6' : 'left-6'}`}
           >
             <X size={24} />
           </button>

           {sosStep === 'menu' && (
             <div className="w-full max-w-md space-y-8 text-center">
                <div className="animate-in slide-in-from-bottom-4 duration-500">
                    <div className="w-20 h-20 bg-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(220,38,38,0.6)] animate-pulse">
                        <Siren size={40} className="text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-2">{t.sosTitle}</h2>
                    <p className="text-slate-300 text-sm">{t.sosSubtitle}</p>
                </div>

                <div className="grid gap-4 animate-in slide-in-from-bottom-8 duration-700 delay-100">
                    <button 
                      onClick={() => handleSOSClick({ id: 'medical', label: t.sosMedical, icon: Stethoscope })}
                      className="bg-white hover:bg-red-50 p-4 rounded-2xl flex items-center gap-4 transition-all group border-l-8 border-red-500 shadow-lg"
                    >
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 group-hover:scale-110 transition-transform">
                            <Stethoscope size={24} />
                        </div>
                        <div className={`flex-1 ${language === 'en' ? 'text-left' : 'text-right'}`}>
                            <h3 className="font-bold text-slate-800 text-lg">{t.sosMedical}</h3>
                            <p className="text-xs text-slate-500">...</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-red-500 group-hover:text-white transition-colors">
                            <Radio size={16} />
                        </div>
                    </button>

                    <button 
                      onClick={() => handleSOSClick({ id: 'missing', label: t.sosMissing, icon: Baby })}
                      className="bg-white hover:bg-blue-50 p-4 rounded-2xl flex items-center gap-4 transition-all group border-l-8 border-blue-500 shadow-lg"
                    >
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                            <Baby size={24} />
                        </div>
                        <div className={`flex-1 ${language === 'en' ? 'text-left' : 'text-right'}`}>
                            <h3 className="font-bold text-slate-800 text-lg">{t.sosMissing}</h3>
                            <p className="text-xs text-slate-500">...</p>
                        </div>
                         <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                            <Radio size={16} />
                        </div>
                    </button>

                    <button 
                      onClick={() => handleSOSClick({ id: 'security', label: t.sosSecurity, icon: ShieldAlert })}
                      className="bg-white hover:bg-amber-50 p-4 rounded-2xl flex items-center gap-4 transition-all group border-l-8 border-amber-500 shadow-lg"
                    >
                        <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
                            <ShieldAlert size={24} />
                        </div>
                        <div className={`flex-1 ${language === 'en' ? 'text-left' : 'text-right'}`}>
                            <h3 className="font-bold text-slate-800 text-lg">{t.sosSecurity}</h3>
                            <p className="text-xs text-slate-500">...</p>
                        </div>
                         <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                            <Radio size={16} />
                        </div>
                    </button>
                </div>
             </div>
           )}

           {sosStep === 'locating' && sosType && (
               <div className="text-center space-y-6 animate-in zoom-in duration-300">
                  <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
                     <div className="absolute inset-0 bg-red-500 rounded-full opacity-20 animate-ping"></div>
                     <div className="absolute inset-4 bg-red-500 rounded-full opacity-40 animate-ping [animation-delay:0.2s]"></div>
                     <div className="w-32 h-32 bg-slate-800 rounded-full border-2 border-red-500/50 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/44.0325,32.6164,15,0/300x300?access_token=YOUR_KEY')] bg-cover opacity-50 grayscale"></div>
                        <div className="relative z-10 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg text-white">
                           <sosType.icon size={32} className="animate-pulse" />
                        </div>
                     </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">جاري تحديد الموقع...</h3>
                    <p className="text-emerald-400 font-mono text-sm flex items-center justify-center gap-2">
                       <Navigation size={14} className="animate-spin" /> 
                       32.6164° N, 44.0325° E
                    </p>
                    <p className="text-slate-400 text-xs mt-2">يرجى البقاء في مكانك</p>
                  </div>
               </div>
           )}

           {sosStep === 'success' && sosType && (
               <div className="text-center space-y-6 animate-in zoom-in duration-500 bg-white p-8 rounded-3xl w-full max-w-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-2 bg-green-500"></div>
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 mb-4">
                     <CheckCircle size={40} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">تم الإبلاغ بنجاح</h3>
                    <p className="text-slate-600 text-sm">تم إرسال إحداثياتك إلى:</p>
                    <div className="bg-slate-50 p-3 rounded-xl mt-3 font-bold text-slate-800 border border-slate-200">
                       غرفة عمليات العتبة (قاطع أ)
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 bg-blue-50 p-4 rounded-xl text-left border border-blue-100">
                     <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <Activity size={20} />
                     </div>
                     <div>
                        <p className="text-[10px] text-slate-500 uppercase font-bold">زمن الوصول المتوقع</p>
                        <p className="text-lg font-bold text-blue-700">دقيقتين</p>
                     </div>
                  </div>

                  <button onClick={closeSOS} className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-black transition-colors">
                     فهمت، سأنتظر
                  </button>
               </div>
           )}

        </div>
      )}

      {/* Bottom Navigation */}
      <nav className={`fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 pb-safe pt-2 px-2 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]`}>
        <div className="container mx-auto flex justify-around items-center pb-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all duration-300 relative ${
                activeTab === item.id 
                  ? (millionMode ? 'text-red-700 -translate-y-2' : 'text-emerald-700 -translate-y-2')
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className={`p-1.5 rounded-full ${activeTab === item.id ? (millionMode ? 'bg-red-50 ring-4 ring-white shadow-lg' : 'bg-emerald-50 ring-4 ring-white shadow-lg') : ''}`}>
                 <item.icon size={activeTab === item.id ? 24 : 22} className={activeTab === item.id ? 'stroke-[2.5px]' : ''} />
              </div>
              <span className={`text-[10px] font-bold ${activeTab === item.id ? 'opacity-100' : 'opacity-70'}`}>{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Layout;