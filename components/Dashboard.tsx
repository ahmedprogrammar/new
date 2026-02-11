import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Clock, Users, Sun, Info, Footprints, ChevronRight, Moon, GripHorizontal, MapPin, Navigation, AlertTriangle, ShieldAlert, Baby, Armchair, Accessibility, User, CheckCircle, Bell, Megaphone, Siren } from 'lucide-react';
import { VisitorProfile, Language } from '../types';
import { translations } from '../utils/translations';

interface DashboardProps {
  visitorType: VisitorProfile;
  setVisitorType: (type: VisitorProfile) => void;
  millionMode?: boolean;
  setMillionMode?: (mode: boolean) => void;
  setActiveTab?: (tab: string) => void;
  language: Language;
}

const crowdData = [
  { time: '06:00', density: 30 },
  { time: '09:00', density: 45 },
  { time: '12:00', density: 85 },
  { time: '15:00', density: 60 },
  { time: '18:00', density: 95 },
  { time: '21:00', density: 70 },
];

// Mock Geo-Alerts Database
const GEO_ALERTS_DB = [
  {
    id: 'g1',
    title: 'تنبيه زحام شديد',
    message: 'الممر المؤدي لباب القبلة يشهد كثافة عالية جداً الآن. يرجى التوجه عبر شارع الجمهورية.',
    type: 'critical', // red
    lat: 32.6164, 
    lng: 44.0324, // Simulated user location match
    radius: 150 // meters
  },
  {
    id: 'g2',
    title: 'تغيير مسار',
    message: 'تم فتح باب الرجاء للدخول فقط لتسهيل الانسيابية.',
    type: 'guide', // blue
    lat: 32.6160, 
    lng: 44.0320,
    radius: 200
  }
];

const Dashboard: React.FC<DashboardProps> = ({ visitorType, setVisitorType, millionMode = false, setMillionMode, setActiveTab, language }) => {
  const [tasbeehCount, setTasbeehCount] = useState(0);
  const [steps, setSteps] = useState(4250);
  const [activeGeoAlerts, setActiveGeoAlerts] = useState<any[]>([]);

  const t = translations[language];

  // Simulate User Location (Bab Al-Qibla Area)
  const userLocation = { lat: 32.6164, lng: 44.0324 };

  const handleTasbeeh = () => {
    setTasbeehCount(prev => prev + 1);
    if (navigator.vibrate) navigator.vibrate(50);
  };

  const resetTasbeeh = () => {
    if(confirm('هل تريد تصفير العداد؟')) setTasbeehCount(0);
  };

  // Geo-Fencing Logic
  useEffect(() => {
    const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
        const R = 6371e3; // metres
        const φ1 = lat1 * Math.PI/180;
        const φ2 = lat2 * Math.PI/180;
        const Δφ = (lat2-lat1) * Math.PI/180;
        const Δλ = (lng2-lng1) * Math.PI/180;

        const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
                Math.cos(φ1) * Math.cos(φ2) *
                Math.sin(Δλ/2) * Math.sin(Δλ/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

        return R * c;
    };

    const alerts = GEO_ALERTS_DB.filter(alert => {
        const dist = calculateDistance(userLocation.lat, userLocation.lng, alert.lat, alert.lng);
        return dist <= alert.radius;
    });

    setActiveGeoAlerts(alerts);
  }, []);

  const profiles = [
    { id: 'general', label: t.profiles.general, icon: User },
    { id: 'elderly', label: t.profiles.elderly, icon: Armchair },
    { id: 'family', label: t.profiles.family, icon: Baby },
    { id: 'special', label: t.profiles.special, icon: Accessibility },
  ];

  const getProfileAlerts = () => {
    switch(visitorType) {
        case 'elderly':
            return {
                title: 'خدمة خاصة لكبار السن',
                content: 'تم توفير باصات نقل مجانية عند ساحة قريش لنقل كبار السن إلى أقرب نقطة للحرم.',
                type: 'info',
                icon: Armchair
            };
        case 'family':
            return {
                title: 'تنبيه للعوائل',
                content: 'يرجى التوجه لمركز المفقودين رقم 1 لاستلام أساور تعريفية للأطفال مجاناً.',
                type: 'warning',
                icon: Baby
            };
        case 'special':
            return {
                title: 'مسار مخصص',
                content: 'المصاعد الكهربائية في باب الرأس الشريف تعمل الآن ومخصصة لذوي الاحتياجات الخاصة.',
                type: 'success',
                icon: Accessibility
            };
        default:
            return null;
    }
  };

  const profileAlert = getProfileAlerts();

  const renderPersonalizedWidget = () => {
    switch(visitorType) {
      case 'elderly':
        return (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 p-4 rounded-2xl shadow-sm mb-6 animate-in slide-in-from-right duration-500">
             <div className="flex justify-between items-center mb-2">
               <h4 className="font-bold text-blue-900 flex items-center gap-2"><Armchair size={20}/> خدمات مخصصة لك</h4>
               <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">أولوية</span>
             </div>
             <p className="text-xs text-blue-800 mb-3 leading-relaxed">
               تم تفعيل نمط كبار السن. يتم عرض أقرب نقاط الاستراحة، وعربات النقل، والمفارز الطبية في المقدمة.
             </p>
             <div className="grid grid-cols-2 gap-3">
               <button className="bg-white border border-blue-100 text-blue-700 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors">
                 <Accessibility size={16} /> طلب عربة
               </button>
               <button className="bg-blue-600 text-white py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-md">
                 <MapPin size={16} /> أقرب استراحة
               </button>
             </div>
          </div>
        );
      case 'family':
        return (
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 p-4 rounded-2xl shadow-sm mb-6 animate-in slide-in-from-right duration-500">
             <div className="flex justify-between items-center mb-2">
               <h4 className="font-bold text-pink-900 flex items-center gap-2"><Baby size={20}/> وضع العائلة</h4>
               <span className="text-[10px] bg-pink-100 text-pink-700 px-2 py-0.5 rounded-full">أمان</span>
             </div>
             <p className="text-xs text-pink-800 mb-3 leading-relaxed">
               تم تفعيل وضع العائلة. سيتم التركيز على مراكز المفقودين، نقاط توزيع المياه، وأماكن تغيير الملابس.
             </p>
             <button className="w-full bg-white border border-pink-200 text-pink-700 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-pink-50 transition-colors">
                 <ShieldAlert size={16} /> إنشاء باج تعريفي للطفل
             </button>
          </div>
        );
      case 'special':
        return (
          <div className="bg-gradient-to-r from-purple-50 to-violet-50 border border-purple-200 p-4 rounded-2xl shadow-sm mb-6 animate-in slide-in-from-right duration-500">
             <div className="flex justify-between items-center mb-2">
               <h4 className="font-bold text-purple-900 flex items-center gap-2"><Accessibility size={20}/> تسهيل الوصول</h4>
               <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">مسارات خاصة</span>
             </div>
             <p className="text-xs text-purple-800 mb-3 leading-relaxed">
               نعرض لك الآن المسارات الخالية من العوائق، بوابات الدخول المخصصة، والصحيات المجهزة.
             </p>
             <button className="w-full bg-purple-600 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-purple-700 transition-colors shadow-md">
                 <Navigation size={16} /> عرض مسار الكراسي المتحركة
             </button>
          </div>
        );
      default:
        return null;
    }
  };

  // --- MILLION MODE VIEW ---
  if (millionMode) {
     return (
        <div className="space-y-4 pb-20 animate-in fade-in">
           {/* Emergency Header */}
           <div className="bg-red-600 text-white p-4 rounded-2xl shadow-lg flex justify-between items-center animate-pulse-slow">
              <div className="flex items-center gap-3">
                 <AlertTriangle size={32} className="text-amber-300" />
                 <div>
                    <h2 className="text-2xl font-bold">{t.millionModeSubtitle}</h2>
                    <p className="text-white/80 text-xs">{t.millionModeTitle}</p>
                 </div>
              </div>
              <button onClick={() => setMillionMode?.(false)} className="bg-white/20 px-3 py-1 rounded-lg text-xs font-bold hover:bg-white/30 transition-colors">إلغاء</button>
           </div>

           {/* Crowd Meter - Very Prominent */}
           <div className="bg-slate-900 text-white p-6 rounded-3xl text-center shadow-xl">
              <h3 className="text-slate-400 mb-2 font-bold text-sm">حالة الزحام الحالية</h3>
              <div className="text-5xl font-bold text-red-500 mb-2 font-mono">حرج جدًا</div>
              <p className="text-xs text-slate-300">ينصح بعدم التوجه إلى الحرم وتأدية الزيارة عن بعد</p>
              <div className="mt-4 flex gap-1 h-3 rounded-full overflow-hidden bg-slate-800">
                  <div className="w-[95%] bg-red-600 animate-pulse"></div>
              </div>
           </div>

           {/* Critical Actions Grid */}
           <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-sos'))} 
                className="bg-red-50 border-2 border-red-200 p-6 rounded-3xl flex flex-col items-center justify-center gap-3 hover:bg-red-100 transition-colors shadow-sm active:scale-95"
              >
                  <Siren size={48} className="text-red-600" />
                  <span className="font-bold text-red-800 text-lg">طوارئ SOS</span>
              </button>
              <button 
                onClick={() => setActiveTab?.('map')} 
                className="bg-blue-50 border-2 border-blue-200 p-6 rounded-3xl flex flex-col items-center justify-center gap-3 hover:bg-blue-100 transition-colors shadow-sm active:scale-95"
              >
                  <MapPin size={48} className="text-blue-600" />
                  <span className="font-bold text-blue-800 text-lg">خريطة المسارات</span>
              </button>
              <button 
                onClick={() => setActiveTab?.('services')} 
                className="bg-amber-50 border-2 border-amber-200 p-6 rounded-3xl flex flex-col items-center justify-center gap-3 hover:bg-amber-100 transition-colors col-span-2 shadow-sm active:scale-95"
              >
                  <Users size={48} className="text-amber-600" />
                  <span className="font-bold text-amber-800 text-lg">إرشاد التائهين والمفقودين</span>
              </button>
           </div>

           {/* Critical Alerts Only */}
           <div className="bg-white p-4 rounded-2xl border border-l-4 border-l-red-500 shadow-sm">
               <h4 className="font-bold text-red-700 flex items-center gap-2 mb-2 text-sm"><Megaphone size={18}/> تعليمات القيادة</h4>
               <p className="text-xs text-slate-700 leading-relaxed font-medium">
                   نظراً للزخم المليوني، يرجى الالتزام بالمسارات المحددة للخروج فور إتمام الزيارة لفسح المجال للآخرين.
               </p>
           </div>
        </div>
     );
  }

  // --- NORMAL MODE VIEW ---
  return (
    <div className="space-y-6 pb-20">
      {/* Profile Selector & Million Mode Toggle */}
      <div className="flex gap-2">
          <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-100 flex-1">
             <p className="text-xs text-slate-400 font-bold mb-2 px-1">{t.customView}</p>
             <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {profiles.map((profile) => (
                  <button
                    key={profile.id}
                    onClick={() => setVisitorType(profile.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-[10px] font-bold whitespace-nowrap transition-all border ${
                      visitorType === profile.id
                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-md transform scale-105'
                        : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <profile.icon size={14} />
                    {profile.label}
                    {visitorType === profile.id && <CheckCircle size={10} className="ml-1" />}
                  </button>
                ))}
             </div>
          </div>
          <button 
            onClick={() => setMillionMode?.(true)}
            className="w-16 bg-red-50 text-red-600 rounded-2xl border border-red-200 flex flex-col items-center justify-center gap-1 hover:bg-red-100 transition-colors shadow-sm"
            title="تفعيل وضع الزيارة المليونية"
          >
             <AlertTriangle size={20} />
             <span className="text-[9px] font-bold text-center leading-tight">وضع<br/>المليونية</span>
          </button>
      </div>

      {renderPersonalizedWidget()}

      {/* Hero Section: Prayer & Date */}
      <div className="bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800 text-white rounded-3xl p-6 shadow-2xl relative overflow-hidden border border-emerald-600/50">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
               <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm mb-2 inline-block">
                كربلاء المقدسة
              </span>
              <h2 className="text-4xl font-amiri mb-1 mt-1">11:58</h2>
              <p className="text-emerald-100 text-sm">{t.prayerTime}</p>
            </div>
            <div className="text-left">
              <h3 className="text-xl font-bold font-amiri">15 رمضان</h3>
              <p className="text-xs opacity-80">1446 هـ</p>
              <div className="mt-2 text-3xl opacity-90 animate-pulse-slow">
                <Sun size={40} className="text-amber-300 drop-shadow-lg" />
              </div>
            </div>
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x">
            {[
              { label: 'الفجر', time: '04:30', active: false },
              { label: 'الشروق', time: '05:50', active: false },
              { label: 'الظهر', time: '11:58', active: true },
              { label: 'العصر', time: '15:30', active: false },
              { label: 'المغرب', time: '18:20', active: false },
              { label: 'العشاء', time: '19:40', active: false }
            ].map((p, idx) => (
              <div key={idx} className={`snap-center shrink-0 flex flex-col items-center justify-center w-16 h-20 rounded-2xl border ${p.active ? 'bg-white text-emerald-800 border-white shadow-lg scale-105' : 'bg-white/10 border-white/10 text-white'} transition-all`}>
                <span className="text-xs opacity-70 mb-1">{p.label}</span>
                <span className="font-bold text-sm dir-ltr">{p.time}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-teal-400/20 rounded-full blur-2xl -ml-10 -mb-10"></div>
      </div>

      {/* --- GEO ALERTS SECTION (NEW) --- */}
      {activeGeoAlerts.length > 0 && (
          <div className="animate-in slide-in-from-top duration-500">
             <div className="flex justify-between items-center mb-3 px-2">
                <h3 className="text-sm font-bold text-slate-500 flex items-center gap-2">
                    <Navigation size={16} className="text-blue-600 animate-pulse" />
                    رادار المنطقة المحيطة بك
                </h3>
                <span className="text-[10px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">أنت هنا</span>
             </div>

             <div className="space-y-3">
                 {activeGeoAlerts.map(alert => (
                     <div 
                        key={alert.id} 
                        className={`relative overflow-hidden rounded-2xl p-4 border shadow-sm ${
                            alert.type === 'critical' ? 'bg-red-50 border-red-200' : 'bg-blue-50 border-blue-200'
                        }`}
                     >
                        {/* Pulse Effect Background */}
                        <div className={`absolute -right-4 -top-4 w-16 h-16 rounded-full opacity-20 animate-ping ${alert.type === 'critical' ? 'bg-red-500' : 'bg-blue-500'}`}></div>

                        <div className="flex gap-3 relative z-10">
                            <div className={`p-2.5 rounded-xl h-fit shrink-0 ${alert.type === 'critical' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                                {alert.type === 'critical' ? <ShieldAlert size={24} /> : <Navigation size={24} />}
                            </div>
                            <div>
                                <h4 className={`font-bold text-sm mb-1 ${alert.type === 'critical' ? 'text-red-800' : 'text-blue-800'}`}>
                                    {alert.title}
                                </h4>
                                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                                    {alert.message}
                                </p>
                                <div className="mt-2 flex items-center gap-2">
                                    <span className="text-[10px] bg-white/60 px-2 py-1 rounded border border-black/5 text-slate-500 font-bold flex items-center gap-1">
                                        <MapPin size={10} /> النطاق: {alert.radius} متر
                                    </span>
                                </div>
                            </div>
                        </div>
                     </div>
                 ))}
             </div>
          </div>
      )}

      {/* Smart Tasbeeh Widget */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 relative overflow-hidden group">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <GripHorizontal className="text-emerald-600" />
            {t.tasbeeh}
          </h3>
          <button onClick={resetTasbeeh} className="text-xs text-slate-400 hover:text-red-500 transition-colors">تصفير</button>
        </div>
        
        <div className="flex items-center justify-between gap-6">
          <div className="flex-1">
             <p className="text-slate-500 text-sm mb-1">العدد الحالي</p>
             <div className="text-6xl font-bold text-slate-800 font-mono tracking-tighter">{tasbeehCount}</div>
          </div>
          
          <button 
            onClick={handleTasbeeh}
            className="w-24 h-24 rounded-full bg-gradient-to-b from-emerald-500 to-emerald-700 shadow-lg shadow-emerald-200 flex items-center justify-center text-white active:scale-95 transition-transform border-4 border-emerald-100 relative"
          >
            <div className="absolute inset-0 rounded-full bg-white opacity-20 hover:opacity-0 transition-opacity"></div>
            <span className="text-3xl font-bold">+</span>
          </button>
        </div>
        <p className="text-center text-xs text-slate-400 mt-4">اضغط على الدائرة للتسبيح</p>
      </section>

      {/* Health & Ziyara Steps */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-2 text-emerald-700">
            <Footprints size={20} />
            <span className="font-bold text-sm">{t.steps}</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">{steps.toLocaleString()}</div>
          <p className="text-[10px] text-slate-500 mt-1">~ 3.2 كم مسافة مقطوعة</p>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-100">
            <div className="w-[65%] h-full bg-emerald-500 rounded-r-full"></div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden" onClick={() => window.location.hash = '#map'}>
           <div className="flex items-center gap-2 mb-2 text-amber-600">
            <Users size={20} />
            <span className="font-bold text-sm">{t.crowdStatus}</span>
          </div>
           <div className="text-2xl font-bold text-slate-900">متوسط</div>
           <p className="text-[10px] text-slate-500 mt-1">الصحن الشريف الآن</p>
           <div className="flex gap-1 mt-3">
             <div className="h-1.5 w-full bg-green-500 rounded-full opacity-30"></div>
             <div className="h-1.5 w-full bg-amber-500 rounded-full"></div>
             <div className="h-1.5 w-full bg-red-500 rounded-full opacity-30"></div>
           </div>
        </div>
      </section>

      {/* Announcements Section */}
      <section>
        <div className="flex justify-between items-center mb-4 px-2">
          <h3 className="text-lg font-bold text-slate-800">{t.alerts}</h3>
          <button className="text-emerald-700 text-xs font-bold flex items-center">
            {t.viewAll} <ChevronRight size={14} />
          </button>
        </div>
        <div className="space-y-3">
          {/* PROFILE SPECIFIC ALERT */}
          {profileAlert && (
             <div className={`p-4 rounded-2xl shadow-sm border border-l-4 flex gap-4 animate-in slide-in-from-right duration-500 ${
                profileAlert.type === 'info' ? 'bg-blue-50 border-blue-100 border-l-blue-500' :
                profileAlert.type === 'warning' ? 'bg-pink-50 border-pink-100 border-l-pink-500' :
                'bg-purple-50 border-purple-100 border-l-purple-500'
             }`}>
                <div className={`p-2.5 rounded-full h-fit shrink-0 ${
                    profileAlert.type === 'info' ? 'bg-blue-100 text-blue-600' :
                    profileAlert.type === 'warning' ? 'bg-pink-100 text-pink-600' :
                    'bg-purple-100 text-purple-600'
                }`}>
                  <profileAlert.icon size={20} />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm mb-1">{profileAlert.title}</p>
                  <p className="text-slate-600 text-xs leading-relaxed">{profileAlert.content}</p>
                  <span className="text-[10px] text-slate-400 mt-2 block">مخصص لك • الآن</span>
                </div>
             </div>
          )}

          {/* GENERAL ALERT */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-l-4 border-slate-100 border-l-amber-500 flex gap-4">
            <div className="bg-amber-50 p-2.5 rounded-full h-fit shrink-0">
              <Info className="text-amber-600" size={20} />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-sm mb-1">تغيير مسار دخول باب القبلة</p>
              <p className="text-slate-600 text-xs leading-relaxed">يرجى من الزوار الكرام اتباع تعليمات كوادر التنظيم لتقليل الزخم في المنطقة المحيطة.</p>
              <span className="text-[10px] text-slate-400 mt-2 block">منذ 10 دقائق</span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Chart */}
      <section>
        <h3 className="text-lg font-bold text-slate-800 mb-4 px-2">توقعات الزحام (اليوم)</h3>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={crowdData}>
              <defs>
                <linearGradient id="colorDensity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="time" tick={{fontSize: 10}} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                labelStyle={{fontFamily: 'sans-serif'}}
              />
              <Area type="monotone" dataKey="density" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorDensity)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;