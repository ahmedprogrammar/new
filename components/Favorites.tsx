
import React, { useState, useEffect } from 'react';
import { 
  initialServices, 
  getServiceIcon, 
  getServiceColorClass, 
  getStatusDotColor, 
  getExternalMapsUrl 
} from './ServicesMap';
import { Heart, MapPin, Phone, ExternalLink, Info, Trash2 } from 'lucide-react';

const Favorites: React.FC = () => {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('saved_ataba_services');
    if (saved) {
      setSavedIds(JSON.parse(saved));
    }
  }, []);

  const toggleSave = (id: string) => {
    const newSaved = savedIds.filter(i => i !== id);
    setSavedIds(newSaved);
    localStorage.setItem('saved_ataba_services', JSON.stringify(newSaved));
  };

  const favoriteServices = initialServices.filter(s => savedIds.includes(s.id));

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-red-50 text-red-600 rounded-2xl">
          <Heart size={24} fill="currentColor" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">خدماتي المفضلة</h2>
          <p className="text-xs text-slate-500">الخدمات التي قمت بحفظها للوصول السريع</p>
        </div>
      </div>

      {favoriteServices.length > 0 ? (
        <div className="grid gap-4">
          {favoriteServices.map((service) => (
            <div 
              key={service.id}
              className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 relative group overflow-hidden transition-all hover:shadow-md hover:border-emerald-100"
            >
              <button 
                onClick={() => toggleSave(service.id)}
                className="absolute top-4 left-4 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                title="إزالة من المفضلة"
              >
                <Trash2 size={18} />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase flex items-center gap-1.5 ${getServiceColorClass(service.type)}`}>
                  {getServiceIcon(service.type)}
                  {service.type}
                </span>
                <span className={`text-[10px] px-2.5 py-1 rounded-full flex items-center gap-1.5 font-bold ${
                  service.status === 'نشط' ? 'bg-green-50 text-green-700' :
                  service.status === 'مزدحم' ? 'bg-amber-50 text-amber-700' :
                  'bg-red-50 text-red-700'
                }`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${getStatusDotColor(service.status)}`}></div>
                  {service.status}
                </span>
              </div>

              <h4 className="font-bold text-slate-900 text-lg mb-1">{service.name}</h4>
              <p className="text-sm text-slate-500 mb-4 leading-relaxed">{service.description}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-2">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <MapPin size={14} className="text-slate-300" /> 
                  <span>موقع ثابت</span>
                </div>
                
                <div className="flex items-center gap-2">
                  {service.phone && (
                    <a 
                      href={`tel:${service.phone}`}
                      className="p-2 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 hover:bg-emerald-100 transition-colors"
                    >
                      <Phone size={18} />
                    </a>
                  )}
                  <button 
                    onClick={() => window.open(getExternalMapsUrl(service.lat, service.lng), '_blank')}
                    className="text-emerald-700 text-xs font-bold flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-xl hover:bg-emerald-100 transition-colors"
                  >
                    فتح الخريطة <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200 px-6">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
            <Heart size={40} />
          </div>
          <h3 className="text-slate-800 font-bold text-lg mb-2">لا توجد خدمات محفوظة</h3>
          <p className="text-slate-500 text-sm max-w-xs mx-auto mb-6">يمكنك حفظ أي خدمة من خلال النقر على أيقونة القلب في تبويب الخدمات للوصول إليها لاحقاً هنا.</p>
          <button 
            className="text-emerald-700 font-bold bg-emerald-50 px-6 py-2.5 rounded-xl border border-emerald-100 hover:bg-emerald-100 transition-all"
            onClick={() => window.location.hash = '#map'} /* Note: tab switching handled in App.tsx state usually */
          >
            استكشف الخدمات الآن
          </button>
        </div>
      )}

      <div className="bg-emerald-900 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden mt-8">
        <div className="relative z-10">
          <h4 className="font-bold flex items-center gap-2 mb-2">
            <Info size={18} /> معلومة مفيدة
          </h4>
          <p className="text-sm opacity-90 leading-relaxed">
            يتم تخزين مفضلتك محلياً على جهازك لضمان الخصوصية والعمل دون الحاجة لإنترنت قوي. ستجدها دائماً هنا حتى لو أغلقت التطبيق.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
      </div>
    </div>
  );
};

export default Favorites;
