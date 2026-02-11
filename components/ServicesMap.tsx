import React, { useState, useEffect, useRef, useMemo } from 'react';
import L from 'leaflet';
import { 
  MapPin, Heart, Share2, Copy, MessageCircle, Mail, X, Navigation, Clock, 
  MessageSquare, User, Info, Phone, Search, Filter, Layers, AlertTriangle, Footprints, ShieldCheck, TrafficCone
} from 'lucide-react';
import { ServiceType, ServiceLocation, VisitorProfile } from '../types';

interface ServicesMapProps {
  visitorType?: VisitorProfile;
}

// Mock Data
export const initialServices: ServiceLocation[] = [
  {
    id: '1',
    name: 'مفرزة طبية - باب القبلة',
    type: ServiceType.MEDICAL,
    lat: 32.6164,
    lng: 44.0325,
    description: 'إسعافات أولية وطوارئ 24 ساعة',
    status: 'نشط',
    phone: '122'
  },
  {
    id: '2',
    name: 'مضيف العتبة',
    type: ServiceType.FOOD,
    lat: 32.6155,
    lng: 44.0335,
    description: 'توزيع وجبات الطعام للزائرين',
    status: 'مزدحم'
  },
  {
    id: '3',
    name: 'مركز المفقودين',
    type: ServiceType.LOST,
    lat: 32.6170,
    lng: 44.0315,
    description: 'للبحث عن المفقودات والأشخاص التائهين',
    status: 'نشط',
    phone: '07800000000'
  },
  {
    id: '4',
    name: 'صحن العقيلة (استراحة)',
    type: ServiceType.REST,
    lat: 32.6160,
    lng: 44.0310,
    description: 'أماكن مخصصة للمبيت والصلاة',
    status: 'مغلق'
  },
  {
    id: '5',
    name: 'أمانات الحقائب - باب السدرة',
    type: ServiceType.AMANAT,
    lat: 32.6168,
    lng: 44.0322,
    description: 'إيداع الحقائب والأغراض الشخصية',
    status: 'نشط'
  },
  {
    id: '6',
    name: 'مجمعات صحية رقم 2',
    type: ServiceType.WC,
    lat: 32.6152,
    lng: 44.0315,
    description: 'حمامات ومغاسل للرجال والنساء',
    status: 'نشط'
  },
  {
    id: '7',
    name: 'محطة عربات الشحن',
    type: ServiceType.TRANSPORT,
    lat: 32.6158,
    lng: 44.0330,
    description: 'نقل كبار السن وذوي الاحتياجات الخاصة',
    status: 'مزدحم',
    isMobile: true
  },
  {
    id: '8',
    name: 'كيشوانية رقم 1',
    type: ServiceType.AMANAT,
    lat: 32.6162,
    lng: 44.0321,
    description: 'حفظ الأحذية - باب القبلة',
    status: 'نشط'
  },
  {
    id: '9',
    name: 'مركز إرشاد التائهين',
    type: ServiceType.GUIDE,
    lat: 32.6165,
    lng: 44.0318,
    description: 'نقطة دلالة وإرشاد مركزي',
    status: 'نشط'
  },
  {
    id: '10',
    name: 'مفرزة الهلال الأحمر',
    type: ServiceType.MEDICAL,
    lat: 32.6150,
    lng: 44.0325,
    description: 'طبابة وعلاج سريع',
    status: 'نشط'
  },
  {
    id: '11',
    name: 'توزيع ماء (سبيل)',
    type: ServiceType.FOOD,
    lat: 32.6163,
    lng: 44.0312,
    description: 'ماء بارد للزائرين',
    status: 'نشط'
  },
  {
    id: '12',
    name: 'مكتب الاستفتاءات الشرعية',
    type: ServiceType.GUIDE,
    lat: 32.6159,
    lng: 44.0324,
    description: 'للإجابة على الأسئلة الشرعية',
    status: 'نشط'
  }
];

// Crowd Zones Definition
interface CrowdZone {
  id: string;
  name: string;
  lat: number;
  lng: number;
  radius: number;
  density: 'low' | 'moderate' | 'high' | 'critical';
  reason?: string;
}

const mockCrowdZones: CrowdZone[] = [
  { id: 'z1', name: 'منطقة باب القبلة', lat: 32.6164, lng: 44.0325, radius: 45, density: 'critical', reason: 'دخول موكب عزاء' },
  { id: 'z2', name: 'بين الحرمين - الوسط', lat: 32.6155, lng: 44.0335, radius: 60, density: 'moderate' },
  { id: 'z3', name: 'شارع الجمهورية', lat: 32.6170, lng: 44.0315, radius: 50, density: 'high', reason: 'أعمال صيانة' },
  { id: 'z4', name: 'صحن العقيلة', lat: 32.6160, lng: 44.0310, radius: 40, density: 'low' },
];

export const getServiceIcon = (type: ServiceType) => {
  switch (type) {
    case ServiceType.MEDICAL: return <div className="text-red-500">🚑</div>;
    case ServiceType.FOOD: return <div className="text-orange-500">🍲</div>;
    case ServiceType.REST: return <div className="text-blue-500">🛏️</div>;
    case ServiceType.LOST: return <div className="text-purple-500">🔍</div>;
    case ServiceType.AMANAT: return <div className="text-emerald-600">🎒</div>;
    case ServiceType.WC: return <div className="text-cyan-600">🚻</div>;
    case ServiceType.TRANSPORT: return <div className="text-amber-600">🛺</div>;
    case ServiceType.GUIDE: return <div className="text-indigo-500">ℹ️</div>;
    case ServiceType.CLEANING: return <div className="text-teal-500">🧹</div>;
    default: return <div className="text-gray-500">📍</div>;
  }
};

export const getServiceEmoji = (type: ServiceType) => {
  switch (type) {
    case ServiceType.MEDICAL: return '🚑';
    case ServiceType.FOOD: return '🍲';
    case ServiceType.REST: return '🛏️';
    case ServiceType.LOST: return '🔍';
    case ServiceType.AMANAT: return '🎒';
    case ServiceType.WC: return '🚻';
    case ServiceType.TRANSPORT: return '🛺';
    case ServiceType.GUIDE: return 'ℹ️';
    case ServiceType.CLEANING: return '🧹';
    default: return '📍';
  }
};

export const getServiceColorClass = (type: ServiceType) => {
  switch (type) {
    case ServiceType.MEDICAL: return 'bg-red-100 text-red-700 border-red-200';
    case ServiceType.FOOD: return 'bg-orange-100 text-orange-700 border-orange-200';
    case ServiceType.REST: return 'bg-blue-100 text-blue-700 border-blue-200';
    case ServiceType.LOST: return 'bg-purple-100 text-purple-700 border-purple-200';
    case ServiceType.AMANAT: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    case ServiceType.WC: return 'bg-cyan-100 text-cyan-700 border-cyan-200';
    case ServiceType.TRANSPORT: return 'bg-amber-100 text-amber-700 border-amber-200';
    case ServiceType.GUIDE: return 'bg-indigo-100 text-indigo-700 border-indigo-200';
    default: return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

export const getStatusDotColor = (status: string) => {
  switch (status) {
    case 'نشط': return 'bg-green-500';
    case 'مزدحم': return 'bg-amber-500';
    case 'مغلق': return 'bg-red-500';
    default: return 'bg-gray-500';
  }
};

export const getExternalMapsUrl = (lat: number, lng: number) => {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
};

// Helper for zone colors
const getZoneColor = (density: string) => {
  switch (density) {
    case 'critical': return '#ef4444'; // red-500
    case 'high': return '#f97316'; // orange-500
    case 'moderate': return '#eab308'; // yellow-500
    case 'low': return '#10b981'; // emerald-500
    default: return '#94a3b8';
  }
};

const ServicesMap: React.FC<ServicesMapProps> = ({ visitorType = 'general' }) => {
  const [services, setServices] = useState<ServiceLocation[]>(initialServices);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Smart Map Features State
  const [showCrowdLayer, setShowCrowdLayer] = useState(true);
  const [navigationMode, setNavigationMode] = useState<'idle' | 'calculating' | 'active'>('idle');
  const [activeRouteInfo, setActiveRouteInfo] = useState<{distance: string, time: string, safetyNotes: string} | null>(null);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const zoneLayersRef = useRef<L.Circle[]>([]);
  const routePolylineRef = useRef<L.Polyline | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);

  // Identify prioritized services based on profile
  const emphasizedTypes = useMemo(() => {
    switch (visitorType) {
      case 'elderly': return [ServiceType.TRANSPORT, ServiceType.MEDICAL, ServiceType.REST];
      case 'family': return [ServiceType.LOST, ServiceType.FOOD, ServiceType.WC];
      case 'special': return [ServiceType.TRANSPORT, ServiceType.WC, ServiceType.MEDICAL];
      default: return [];
    }
  }, [visitorType]);

  const selectedService = useMemo(() => 
    services.find(s => s.id === selectedServiceId) || null
  , [services, selectedServiceId]);

  const serviceRatings: Record<string, number> = { 
    '1': 4, '2': 5, '3': 3, '4': 4, '5': 5, '6': 3, '7': 5, '8': 4, '9': 4, '10': 5, '11': 5, '12': 5 
  };

  useEffect(() => {
    const saved = localStorage.getItem('saved_ataba_services');
    if (saved) {
      setSavedIds(JSON.parse(saved));
    }
    // Mock user location near shrines (Safe distance start)
    setUserLocation({ lat: 32.6145, lng: 44.0340 });
  }, []);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
        zoomControl: false // We will add custom controls if needed or rely on touch
    }).setView([32.6160, 44.0320], 17);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Render Crowd Zones (Heatmap Logic)
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    // Clear existing zones
    zoneLayersRef.current.forEach(layer => layer.remove());
    zoneLayersRef.current = [];

    if (showCrowdLayer) {
      mockCrowdZones.forEach(zone => {
        const color = getZoneColor(zone.density);
        
        const circle = L.circle([zone.lat, zone.lng], {
          color: color,
          fillColor: color,
          fillOpacity: 0.2, // Transparent filling
          radius: zone.radius,
          weight: 1, // Thin border
          className: zone.density === 'critical' ? 'animate-pulse-slow' : '' // Custom CSS class for critical zones
        }).addTo(map);

        // Add a warning label for critical/high zones
        if (zone.density === 'critical' || zone.density === 'high') {
           circle.bindTooltip(
             `<div class="text-center">
                <div class="font-bold text-xs mb-1">⚠️ زحام شديد</div>
                ${zone.reason ? `<div class="text-[9px] opacity-90">${zone.reason}</div>` : ''}
              </div>`, 
             { permanent: true, direction: 'center', className: '!bg-red-600 !text-white !border-0 rounded-lg shadow-lg opacity-90' }
           );
        }

        zoneLayersRef.current.push(circle);
      });
    }
  }, [showCrowdLayer]);

  // Update Markers
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    services.forEach(service => {
      const isSelected = selectedServiceId === service.id;
      const isEmphasized = emphasizedTypes.includes(service.type);
      const emoji = getServiceEmoji(service.type);
      
      const iconHtml = `
        <div class="relative flex flex-col items-center group">
           <div class="w-10 h-10 rounded-full shadow-lg border-2 ${isSelected ? 'border-emerald-600 scale-110 z-30' : isEmphasized ? 'border-emerald-400 z-20 scale-105' : 'border-white z-10 opacity-80'} flex items-center justify-center text-lg bg-white transition-transform transform duration-300">
              <span class="${isSelected || isEmphasized ? 'scale-110' : ''}">${emoji}</span>
           </div>
           ${isSelected ? `<span class="absolute -top-1 -right-1 flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>` : ''}
            ${service.status === 'مزدحم' ? `<span class="absolute top-0 left-0 flex h-2.5 w-2.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500 border border-white"></span>
            </span>` : ''}
        </div>
      `;

      const icon = L.divIcon({
        className: 'custom-marker',
        html: iconHtml,
        iconSize: [40, 40],
        iconAnchor: [20, 20]
      });

      const marker = L.marker([service.lat, service.lng], { icon }).addTo(map);
      
      marker.on('click', () => {
        setSelectedServiceId(service.id);
        setNavigationMode('idle'); // Reset navigation when selecting new point
        if (routePolylineRef.current) {
             routePolylineRef.current.remove();
             routePolylineRef.current = null;
        }
        map.flyTo([service.lat, service.lng], 18, { animate: true, duration: 1 });
      });

      markersRef.current.push(marker);
    });

  }, [services, selectedServiceId, emphasizedTypes]); // Added emphasizedTypes to dependency array

  // User Location Marker
  useEffect(() => {
    if (!mapInstanceRef.current || !userLocation) return;
    const map = mapInstanceRef.current;

    if (userMarkerRef.current) {
      userMarkerRef.current.setLatLng([userLocation.lat, userLocation.lng]);
    } else {
      const userIconHtml = `
        <div class="relative flex items-center justify-center w-full h-full">
          <span class="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75 animate-ping"></span>
          <span class="relative inline-flex rounded-full h-3 w-3 bg-blue-600 border-2 border-white shadow-md"></span>
        </div>
      `;
      
      const userIcon = L.divIcon({
        className: '!bg-transparent !border-none',
        html: userIconHtml,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      });

      userMarkerRef.current = L.marker([userLocation.lat, userLocation.lng], { icon: userIcon, zIndexOffset: 1000 }).addTo(map);
    }
  }, [userLocation]);


  // --- SMART ROUTING LOGIC ---
  const startSmartNavigation = (target: ServiceLocation) => {
    if (!userLocation || !mapInstanceRef.current) return;
    
    setNavigationMode('calculating');

    // Simulate Calculation Delay
    setTimeout(() => {
        const map = mapInstanceRef.current!;
        
        // Mocking a "Safe Route" (Polyline)
        // Instead of a straight line, we create points that bypass the "Critical" zones
        const safeRoutePoints: [number, number][] = [
            [userLocation.lat, userLocation.lng],
            [32.6150, 44.0345], // Detour point 1
            [32.6158, 44.0340], // Detour point 2
            [target.lat, target.lng]
        ];

        // Draw the route
        if (routePolylineRef.current) routePolylineRef.current.remove();
        
        routePolylineRef.current = L.polyline(safeRoutePoints, {
            color: '#10b981', // Emerald for safe path
            weight: 5,
            opacity: 0.8,
            dashArray: '10, 10', // Dashed line to indicate walking path
            lineCap: 'round'
        }).addTo(map);

        map.fitBounds(L.latLngBounds(safeRoutePoints), { padding: [50, 50] });

        setNavigationMode('active');
        setActiveRouteInfo({
            distance: '650 متر',
            time: '12 دقيقة',
            safetyNotes: 'تم تغيير المسار لتجنب الازدحام الشديد في باب القبلة.'
        });

    }, 1500);
  };

  const toggleSave = (id: string) => {
    const newSaved = savedIds.includes(id) 
      ? savedIds.filter(i => i !== id) 
      : [...savedIds, id];
    setSavedIds(newSaved);
    localStorage.setItem('saved_ataba_services', JSON.stringify(newSaved));
  };

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371e3;
    const φ1 = lat1 * Math.PI/180;
    const φ2 = lat2 * Math.PI/180;
    const Δφ = (lat2-lat1) * Math.PI/180;
    const Δλ = (lng2-lng1) * Math.PI/180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return Math.round(R * c);
  };

  const renderStars = (id: string, rating: number, size: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= rating ? "text-amber-400" : "text-gray-300"}>★</span>
        ))}
      </div>
    );
  };

  return (
    <div className="relative h-[calc(100vh-180px)] bg-slate-100 rounded-2xl overflow-hidden border border-slate-200">
        
        {/* Map Container */}
        <div ref={mapContainerRef} className="absolute inset-0 z-0"></div>

        {/* Map Controls (Top Right) */}
        <div className="absolute top-4 right-4 z-[500] flex flex-col gap-2">
            <button 
                onClick={() => setShowCrowdLayer(!showCrowdLayer)}
                className={`p-3 rounded-xl shadow-lg border transition-all ${showCrowdLayer ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-100'}`}
                title="خريطة الزحام"
            >
                <Layers size={20} />
            </button>
        </div>

        {/* Navigation Mode Overlay */}
        {navigationMode === 'calculating' && (
             <div className="absolute inset-0 z-[2000] bg-black/40 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-300">
                 <div className="bg-white p-6 rounded-2xl shadow-2xl flex flex-col items-center max-w-xs text-center">
                     <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
                     <h3 className="font-bold text-slate-800 text-lg">جاري تحليل المسار الآمن...</h3>
                     <p className="text-sm text-slate-500 mt-2">نقوم بفحص كثافة الزوار في القواطع لتأمين طريقك</p>
                 </div>
             </div>
        )}

        {/* Active Navigation Panel */}
        {navigationMode === 'active' && activeRouteInfo && (
            <div className="absolute top-4 left-4 right-16 z-[500] animate-in slide-in-from-top duration-500">
                <div className="bg-emerald-900 text-white p-4 rounded-xl shadow-xl border border-emerald-700">
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                            <div className="bg-emerald-700 p-2 rounded-lg">
                                <Footprints size={20} className="text-emerald-100" />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm">المسار الآمن المقترح</h3>
                                <p className="text-[10px] text-emerald-200">التوجيه الذكي مفعل</p>
                            </div>
                        </div>
                        <button onClick={() => setNavigationMode('idle')} className="text-emerald-300 hover:text-white"><X size={18} /></button>
                    </div>
                    
                    <div className="flex gap-4 mt-3 bg-black/20 p-2 rounded-lg">
                         <div>
                             <span className="text-[10px] opacity-70 block">المسافة</span>
                             <span className="font-bold text-sm">{activeRouteInfo.distance}</span>
                         </div>
                         <div className="w-px bg-white/10"></div>
                         <div>
                             <span className="text-[10px] opacity-70 block">الزمن</span>
                             <span className="font-bold text-sm">{activeRouteInfo.time}</span>
                         </div>
                    </div>

                    <div className="mt-3 flex items-start gap-2 text-xs bg-amber-500/20 p-2 rounded-lg border border-amber-500/30 text-amber-100">
                        <ShieldCheck size={16} className="shrink-0 mt-0.5" />
                        <p>{activeRouteInfo.safetyNotes}</p>
                    </div>
                </div>
            </div>
        )}

        {/* Selected Service Card Overlay (Only show if not navigating) */}
        {selectedService && navigationMode === 'idle' && (
          <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-xl border-r-4 border-emerald-600 animate-in slide-in-from-bottom duration-300 z-[1000]">
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                    <h5 className="font-bold text-slate-900 text-sm">{selectedService.name}</h5>
                    {selectedService.isMobile && (
                        <span className="text-[9px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded border border-indigo-200 animate-pulse">
                            متحرك
                        </span>
                    )}
                </div>
                <p className="text-[10px] text-slate-500 line-clamp-1">{selectedService.description}</p>
                {renderStars(selectedService.id, serviceRatings[selectedService.id] || 0, 14)}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button 
                  onClick={() => toggleSave(selectedService.id)}
                  className={`p-2 rounded-lg transition-all ${
                    savedIds.includes(selectedService.id) ? 'text-red-500 bg-red-50' : 'text-slate-400 hover:text-red-500 hover:bg-red-50'
                  }`}
                  title="حفظ الخدمة"
                >
                  <Heart size={18} fill={savedIds.includes(selectedService.id) ? "currentColor" : "none"} />
                </button>
                <button 
                  onClick={() => setSelectedServiceId(null)}
                  className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                  title="إغلاق"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {userLocation && (
              <div className="flex items-center gap-4 mb-3 text-xs font-medium text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                <div className="flex items-center gap-1.5" title="المسافة المباشرة">
                  <Navigation size={14} className="text-emerald-600" />
                  <span>{Math.round(calculateDistance(userLocation.lat, userLocation.lng, selectedService.lat, selectedService.lng))} متر</span>
                </div>
                <div className="w-px h-3 bg-slate-300"></div>
                <div className="flex items-center gap-1.5" title="الوقت المقدر (مشياً)">
                  <Clock size={14} className="text-emerald-600" />
                  <span>10-15 دقيقة (مشي)</span>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
               <div className="flex items-center gap-2">
                 <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1.5 ${getServiceColorClass(selectedService.type)}`}>
                   {getServiceEmoji(selectedService.type)}
                   {selectedService.type}
                 </span>
                 <span className="text-[10px] text-slate-700 bg-slate-50 px-2 py-0.5 rounded-full font-bold border border-slate-100 flex items-center gap-1.5 transition-all duration-500">
                   <div className={`w-1.5 h-1.5 rounded-full ${getStatusDotColor(selectedService.status)} transition-colors duration-500`}></div>
                   {selectedService.status}
                 </span>
               </div>
               
               <div className="flex items-center gap-2">
                 {/* SMART NAVIGATION BUTTON */}
                 <button 
                   onClick={() => startSmartNavigation(selectedService)}
                   className="flex items-center gap-1 text-[10px] font-bold text-white bg-emerald-700 px-4 py-2 rounded-lg hover:bg-emerald-800 transition-all shadow-sm animate-pulse-slow"
                 >
                   <Navigation size={12} className="fill-current" />
                   توجيه ذكي
                 </button>
               </div>
            </div>
          </div>
        )}
    </div>
  );
};

export default ServicesMap;