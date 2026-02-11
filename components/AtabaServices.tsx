import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Utensils, FileSignature, Video, CheckCircle, Calendar, Wifi, User, CreditCard, 
  HelpCircle, Search, Send, AlertTriangle, Camera, MapPin, Tent, Truck, Zap, Droplets, 
  Megaphone, ClipboardList, HandHeart, HeartHandshake, Accessibility, Briefcase, BadgeCheck, Gift, Coins,
  Shield, Wrench, Stethoscope, IdCard, ListTodo, BarChart3, Activity, Users, Radio, Lock, FileText, AlertOctagon, TrendingUp, Siren, Target, Clock, Battery, Map, Lightbulb, ArrowLeft, Languages, Brush, Bus, Timer, Package, Flame, Pill, Armchair, RefreshCcw, Box, ArrowRightLeft, Gavel, FileCheck, History, ShieldCheck, UserCog, ScrollText, CheckSquare, XSquare, Cpu, Radar, Network, BarChart4, Layers, Thermometer, RadioReceiver, Signal, Link, Server, Tablet, Database, Plug, WifiOff, RefreshCw, PenTool, Smartphone, Tag, Eye, Filter, PauseCircle, PlayCircle, MapPinned, UserCheck, UserX, Power, DoorOpen, Mic, BellRing,
  Footprints, Sparkles, FileClock, PieChart, CalendarDays, ThumbsUp, ThumbsDown, Gauge, AlertCircle, UserMinus, BrainCircuit, GitBranch, Hourglass, CheckCheck, MessageSquare, ShieldAlert
} from 'lucide-react';
import { VisitorProfile, Language } from '../types';
import { translations } from '../utils/translations';

interface AtabaServicesProps {
  visitorType?: VisitorProfile;
  millionMode?: boolean;
  language: Language;
}

const AtabaServices: React.FC<AtabaServicesProps> = ({ visitorType = 'general', millionMode = false, language }) => {
  
  const t = translations[language];

  const allTabs = [
    { id: 'command', label: t.tabs.command, icon: Zap },
    { id: 'comms', label: t.tabs.comms, icon: Radio }, 
    { id: 'smart_log', label: t.tabs.smart_log, icon: ClipboardList },
    { id: 'reports', label: t.tabs.reports, icon: Siren },
    { id: 'mudheef', label: t.tabs.mudheef, icon: Utensils },
    { id: 'operations', label: t.tabs.operations, icon: Cpu },
    { id: 'logistics', label: t.tabs.logistics, icon: Package },
    { id: 'governance', label: t.tabs.governance, icon: Gavel },
    { id: 'integration', label: t.tabs.integration, icon: Link },
    { id: 'proxy', label: t.tabs.proxy, icon: FileSignature },
    { id: 'employees', label: t.tabs.employees, icon: IdCard },
    { id: 'volunteers', label: t.tabs.volunteers, icon: HandHeart },
    { id: 'transport', label: t.tabs.transport, icon: Accessibility },
    { id: 'mawakib', label: t.tabs.mawakib, icon: Tent },
    { id: 'donations', label: t.tabs.donations, icon: Gift },
    { id: 'questions', label: t.tabs.questions, icon: HelpCircle },
    { id: 'lost', label: t.tabs.lost, icon: Search },
    { id: 'live', label: t.tabs.live, icon: Video },
  ];

  // Sorting logic based on profile
  const sortedTabs = useMemo(() => {
    let priority: string[] = [];
    if (visitorType === 'elderly') {
      priority = ['transport', 'mudheef', 'reports', 'proxy', 'questions'];
    } else if (visitorType === 'family') {
      priority = ['lost', 'mudheef', 'transport', 'reports', 'questions'];
    } else if (visitorType === 'special') {
      priority = ['transport', 'reports', 'mudheef', 'volunteers'];
    } else {
      priority = ['command', 'comms', 'reports', 'mudheef']; // Default executive view or general
    }

    return [...allTabs].sort((a, b) => {
      const idxA = priority.indexOf(a.id);
      const idxB = priority.indexOf(b.id);
      
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return 0;
    });
  }, [visitorType, language]); // Re-sort when language changes (labels change)

  const [activeService, setActiveService] = useState<string>(sortedTabs[0].id);

  // Update active service if sorting changes drastically and current is hidden (optional, usually keep state)
  useEffect(() => {
     // If the user switches profile, maybe we should switch to the first recommended service?
     // For now, let's keep the user's choice unless it's the very first render.
  }, [visitorType]);
  
  // Command Center State (Quick Decision)
  const [cmdStats, setCmdStats] = useState({
    visitors: 345200,
    flow: 850, // per minute
    reports: 12,
    density: 'high'
  });
  const [gateStatus, setGateStatus] = useState<Record<string, boolean>>({ 'qibla': true, 'euphrates': true, 'raja': false, 'sultan': false });
  const [broadcastActive, setBroadcastActive] = useState(false);

  // Internal Comms System State
  const [commsRole, setCommsRole] = useState<'admin' | 'leader' | 'volunteer'>('admin');
  const [activeChannel, setActiveChannel] = useState('general');
  const [msgInput, setMsgInput] = useState('');
  const [isUrgentMsg, setIsUrgentMsg] = useState(false);
  const commsScrollRef = useRef<HTMLDivElement>(null);

  const [channels, setChannels] = useState([
    { id: 'general', name: 'التعميمات العامة', unread: 0, type: 'broadcast' },
    { id: 'ops', name: 'غرفة العمليات', unread: 3, type: 'private' },
    { id: 'sector_a', name: 'قاطع (أ) - باب القبلة', unread: 0, type: 'team' },
    { id: 'med_team', name: 'الفريق الطبي', unread: 1, type: 'team' },
  ]);

  const [commsMessages, setCommsMessages] = useState([
    { id: 1, channel: 'general', sender: 'الإدارة المركزية', role: 'admin', content: 'السلام عليكم.. يرجى من كافة رؤساء الفرق التأكد من جاهزية أجهزة اللاسلكي.', time: '08:00 ص', urgent: false, acks: 45, total: 50 },
    { id: 2, channel: 'general', sender: 'عمليات العتبة', role: 'admin', content: 'تنويه: سيتم فتح باب الرجاء للدخول فقط بعد نصف ساعة.', time: '09:15 ص', urgent: false, acks: 30, total: 50 },
    { id: 3, channel: 'ops', sender: 'مسؤول القاطع أ', role: 'leader', content: 'نواجه نقص في مياه الشرب في النقطة 4.', time: '10:00 ص', urgent: true, acks: 2, total: 5 },
    { id: 4, channel: 'ops', sender: 'الإدارة المركزية', role: 'admin', content: 'تم توجيه آلية الدعم اللوجستي إليكم.', time: '10:02 ص', urgent: false, acks: 1, total: 5 },
  ]);

  const handleSendMsg = (e: React.FormEvent) => {
      e.preventDefault();
      if(!msgInput.trim()) return;
      
      const newMsg = {
          id: Date.now(),
          channel: activeChannel,
          sender: commsRole === 'admin' ? 'الإدارة المركزية' : commsRole === 'leader' ? 'رئيس الفريق' : 'متطوع',
          role: commsRole,
          content: msgInput,
          time: new Date().toLocaleTimeString('ar-IQ', {hour: '2-digit', minute:'2-digit'}),
          urgent: isUrgentMsg,
          acks: 0,
          total: 0 // In real app, depends on channel members
      };
      
      setCommsMessages([...commsMessages, newMsg]);
      setMsgInput('');
      setIsUrgentMsg(false);
      // Auto scroll
      setTimeout(() => {
          if(commsScrollRef.current) commsScrollRef.current.scrollTop = commsScrollRef.current.scrollHeight;
      }, 100);
  };

  const handleAck = (id: number) => {
      setCommsMessages(prev => prev.map(m => m.id === id ? { ...m, userAck: true, acks: m.acks + 1 } : m));
  };

  // Predictive Crowd State
  const [predictionAlert, setPredictionAlert] = useState<{time: string, loc: string, prob: number, severity: 'med' | 'high'} | null>(null);
  const [timelineData, setTimelineData] = useState([
    { min: '+0', density: 75, status: 'normal' },
    { min: '+10', density: 82, status: 'warning' },
    { min: '+20', density: 94, status: 'critical' },
    { min: '+30', density: 88, status: 'warning' },
  ]);

  // Smart Event Log State
  const [logFilter, setLogFilter] = useState('all');
  const [eventsLog, setEventsLog] = useState([
    { id: 101, type: 'security', title: 'اشتباه بحقيبة', location: 'نقطة تفتيش 3', time: '10:15', date: 'اليوم', level: 'medium', status: 'resolved', details: 'تم الفحص، مجرد ملابس زائر' },
    { id: 102, type: 'crowd', title: 'توقف حركة (اختناق)', location: 'باب القبلة - مدخل 2', time: '12:30', date: 'اليوم', level: 'high', status: 'active', details: 'بسبب تعارض خروج موكب مع دخول الزوار' },
    { id: 103, type: 'maintenance', title: 'عطل إنارة', location: 'الصحن - الرواق الشرقي', time: '09:00', date: 'اليوم', level: 'low', status: 'pending', details: 'لوحة التحكم الرئيسية' },
    { id: 104, type: 'org', title: 'تغيير مسار تفويج', location: 'شارع الجمهورية', time: '13:00', date: 'اليوم', level: 'info', status: 'done', details: 'تحويل المسار لتقليل الزخم' },
    { id: 105, type: 'security', title: 'مشاجرة بسيطة', location: 'كيشوانية 4', time: '08:45', date: 'أمس', level: 'low', status: 'resolved', details: 'تم حل الموضوع ودياً' },
  ]);

  // Mudheef State
  const [mudheefStep, setMudheefStep] = useState(1);
  
  // Proxy Ziyara State
  const [proxyName, setProxyName] = useState('');
  const [showProxySuccess, setShowProxySuccess] = useState(false);

  // Questions State
  const [questionText, setQuestionText] = useState('');
  const [questionSent, setQuestionSent] = useState(false);

  // Lost & Found Advanced System State
  const [lostViewMode, setLostViewMode] = useState<'report' | 'feed'>('report');
  const [lostReportType, setLostReportType] = useState<'lost' | 'found'>('lost');
  const [lostCategory, setLostCategory] = useState('person'); // person, gold, phone, bag, doc
  const [lostFormData, setLostFormData] = useState({ description: '', location: '', contact: '' });
  const [lostSuccess, setLostSuccess] = useState(false);

  // Mock Live Feed Data for Lost Items
  const [lostReports, setLostReports] = useState([
    { id: 'L-102', type: 'lost', category: 'child', title: 'طفل تائه (علي حسين)', desc: 'يرتدي قميص أبيض، العمر 5 سنوات', location: 'بين الحرمين - عمود 50', time: 'منذ 10 دقائق', status: 'critical', reporter: 'الأب' },
    { id: 'F-405', type: 'found', category: 'gold', title: 'محبس ذهب', desc: 'تم العثور عليه قرب الكيشوانية رقم 4', location: 'باب القبلة', time: 'منذ 30 دقيقة', status: 'secure', reporter: 'مفرزة 2' },
    { id: 'L-105', type: 'lost', category: 'phone', title: 'هاتف iPhone 13', desc: 'لون أزرق، غلاف شفاف', location: 'صحن العقيلة', time: 'منذ ساعة', status: 'pending', reporter: 'زائر' },
    { id: 'L-109', type: 'lost', category: 'doc', title: 'جواز سفر', desc: 'باسم محمد رضا، جنسية إيرانية', location: 'نقطة التفتيش الأولى', time: 'منذ ساعتين', status: 'processing', reporter: 'زائر' },
  ]);

  // Mawakib State
  const [mawkabLoggedIn, setMawkebLoggedIn] = useState(false);
  const [mawkabId, setMawkebId] = useState('');
  const [mawkabRequestStatus, setMawkebRequestStatus] = useState<string | null>(null);
  
  // New Mawakib Operational State
  const [mawkabConfig, setMawkabConfig] = useState({
    serviceType: 'food', // food, water, sleep, medical
    capacityMeals: 5000,
    capacitySleep: 200,
    locationSector: 'A',
    locationPillar: '140',
    timeStart: '08:00',
    timeEnd: '20:00',
    isCommitted: false
  });

  // Smart Guidance State
  const [smartGuidance, setSmartGuidance] = useState<{
    status: 'optimal' | 'saturated' | 'needed';
    message: string;
    suggestion?: string;
  } | null>(null);

  // Volunteers State - UPDATED REAL-TIME SYSTEM
  const [volunteerStep, setVolunteerStep] = useState(1); // 1: Form, 2: Dashboard
  const [volunteerData, setVolunteerData] = useState({
    name: '',
    skills: [] as string[],
    shift: 'morning', // morning, evening, night
    status: 'active' // active, standby, resting
  });
  
  // New Real-time Volunteer States
  const [volStatus, setVolStatus] = useState<'ready' | 'busy' | 'break'>('ready');
  const [sectorCongestion, setSectorCongestion] = useState({ current: 'باب القبلة', density: 115, recommended: 'باب السدرة' });
  const [nearbyTasks, setNearbyTasks] = useState([
     { id: 101, title: 'إرشاد زائر مسن', location: 'عامود 140 (يبعد 50م)', type: 'guide', priority: 'medium' },
     { id: 102, title: 'توزيع مياه (نقص)', location: 'مفرزة 4 (يبعد 100م)', type: 'water', priority: 'high' },
  ]);

  const [activeMission, setActiveMission] = useState<{
    title: string;
    location: string;
    type: string;
    urgency: 'high' | 'normal';
    status: 'pending' | 'accepted' | 'transporting' | 'arrived';
  } | null>(null);
  const [transportReq, setTransportReq] = useState(false);

  // Transport State
  const [transportBooked, setTransportBooked] = useState(false);

  // Donations State
  const [donationAmount, setDonationAmount] = useState('');
  const [donationSuccess, setDonationSuccess] = useState(false);

  // Logistics State (New)
  const [resources, setResources] = useState([
    { id: 1, type: 'water', name: 'مياه شرب (كاسات)', quantity: 1500, max: 10000, unit: 'صندوق', consumption: 200, location: 'مخزن العباس (ع) - قاطع A', status: 'low' },
    { id: 2, type: 'food', name: 'أرز (تمّن عنبر)', quantity: 4500, max: 5000, unit: 'كيس', consumption: 50, location: 'مخزن المضيف المركزي', status: 'surplus' },
    { id: 3, type: 'fuel', name: 'وقود مولدات (گاز)', quantity: 8000, max: 20000, unit: 'لتر', consumption: 1000, location: 'محطة الطاقة المتنقلة', status: 'normal' },
    { id: 4, type: 'meds', name: 'مغذيات ومحاليل', quantity: 200, max: 1000, unit: 'كارتون', consumption: 40, location: 'المفرزة الطبية 3', status: 'critical' },
    { id: 5, type: 'chairs', name: 'كراسي متحركة', quantity: 50, max: 100, unit: 'قطعة', consumption: 2, location: 'باب القبلة', status: 'normal' },
  ]);

  // Governance State (New - The Mind)
  const [governanceTab, setGovernanceTab] = useState<'approvals' | 'audit' | 'roles'>('approvals');
  const [systemLevel, setSystemLevel] = useState<'normal' | 'peak' | 'emergency'>('normal');
  const [pendingDecisions, setPendingDecisions] = useState([
    { id: 101, type: 'resource', title: 'صرف مخزون استراتيجي', dept: 'اللوجستيات', detail: 'طلب صرف 5000 لتر وقود إضافي للمولدات بسبب انقطاع الوطني', priority: 'high', requester: 'م. علي (الطاقة)', time: '10:30 ص' },
    { id: 102, type: 'plan', title: 'تغيير خطة التفويج', dept: 'حفظ النظام', detail: 'إغلاق شارع الجمهورية وتحويل المسار إلى شارع الطوسي بسبب الزحام', priority: 'critical', requester: 'العقيد حسين', time: '10:45 ص' },
    { id: 103, type: 'budget', title: 'شراء عاجل', dept: 'المضيف', detail: 'شراء 2 طن لحوم إضافية لتغطية وجبة العشاء', priority: 'medium', requester: 'الحاج أبو كرار', time: '09:15 ص' },
  ]);
  const [auditLogs, setAuditLogs] = useState([
    { id: 501, action: 'تفعيل خطة الطوارئ (ب)', user: 'الأمين العام', role: 'القيادة العليا', time: '08:00 ص', status: 'approved' },
    { id: 502, action: 'رفض طلب إجازات', user: 'مدير الإدارة', role: 'الموارد البشرية', time: '08:15 ص', status: 'rejected' },
    { id: 503, action: 'دخول سيارات VIP', user: 'غرفة العمليات', role: 'أمن', time: '09:00 ص', status: 'approved' },
  ]);

  // Core Operations Engine State (The Heart)
  const [opsMetrics, setOpsMetrics] = useState({
    crowdDensity: 78,
    resourceHealth: 65,
    staffReadiness: 92,
    threatLevel: 'low'
  });
  
  const [liveSignals, setLiveSignals] = useState([
    { id: 1, source: 'كاميرا 4', type: 'crowd', msg: 'ارتفاع الكثافة في باب القبلة', time: 'الآن' },
    { id: 2, source: 'حساس خزان 2', type: 'resource', msg: 'مستوى الوقود أقل من 30%', time: 'دقيقة 1' },
    { id: 3, source: 'مفرزة 9', type: 'staff', msg: 'اكتمال تبديل الوجبات', time: 'دقيقة 3' },
  ]);

  const [strategicCommands, setStrategicCommands] = useState([
    { id: 1, type: 'alert', title: 'فتح مسار الطوارئ (ج)', reason: 'الكثافة تجاوزت 85% في القاطع الجنوبي', urgency: 'critical' },
    { id: 2, type: 'deployment', title: 'تحريك 50 متطوع للقاطع (B)', reason: 'نقص في كوادر التنظيم', urgency: 'high' },
  ]);

  // Employees State
  const [employeeLoggedIn, setEmployeeLoggedIn] = useState(false);
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const [selectedDept, setSelectedDept] = useState<'maintenance' | 'security' | 'organization' | 'medical' | 'relations'>('maintenance');

  // Reports & Trust System State
  const [reportType, setReportType] = useState<'maintenance' | 'security' | 'organization' | 'medical' | 'relations' | null>(null);
  const [reportSuccess, setReportSuccess] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false); // Toggle for Admin/Trust view
  const [autoFilter, setAutoFilter] = useState(true); // New: Smart filter state
  
  // Trust System Mock Data
  const [trustReports, setTrustReports] = useState([
    { id: 501, type: 'security', desc: 'حقيبة متروكة سوداء قرب العمود 140', location: 'طريق النجف', reporterId: 'user_882', reporterScore: 92, status: 'pending', time: 'منذ 5 دقائق' },
    { id: 502, type: 'medical', desc: 'حالة إغماء لرجل مسن', location: 'باب القبلة', reporterId: 'user_104', reporterScore: 45, status: 'pending', time: 'منذ 8 دقائق' },
    { id: 503, type: 'service', desc: 'نقص ماء في الموكب', location: 'شارع السدرة', reporterId: 'user_991', reporterScore: 12, status: 'pending', time: 'منذ 15 دقيقة' },
    { id: 504, type: 'security', desc: 'تدافع شديد', location: 'المخيم', reporterId: 'user_trusted_1', reporterScore: 98, status: 'pending', time: 'منذ دقيقة' },
  ]);

  // Trust System Handlers
  const handleVerifyReport = (id: number, isTrue: boolean) => {
    setTrustReports(prev => prev.map(r => {
        if(r.id === id) {
            return { 
                ...r, 
                status: isTrue ? 'verified' : 'fake',
                reporterScore: isTrue ? Math.min(100, r.reporterScore + 5) : Math.max(0, r.reporterScore - 20)
            };
        }
        return r;
    }).filter(r => r.status === 'pending')); 
  };

  const handleBanUser = (id: number) => {
    setTrustReports(prev => prev.map(r => {
        if(r.id === id) {
            return { ...r, status: 'banned', reporterScore: 0 };
        }
        return r;
    }).filter(r => r.status === 'pending'));
  };

  // Handlers
  const handleProxySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proxyName.trim()) return;
    setShowProxySuccess(true);
    setTimeout(() => {
      setShowProxySuccess(false);
      setProxyName('');
    }, 3000);
  };

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    setQuestionSent(true);
    setTimeout(() => {
      setQuestionSent(false);
      setQuestionText('');
    }, 4000);
  };

  // Advanced Lost & Found Logic
  const handleLostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem = {
        id: `L-${Math.floor(Math.random() * 1000)}`,
        type: lostReportType,
        category: lostCategory,
        title: lostCategory === 'child' ? 'بلاغ عن طفل' : 'غرض مفقود',
        desc: lostFormData.description,
        location: lostFormData.location,
        time: 'الآن',
        status: 'pending',
        reporter: 'زائر عبر التطبيق'
    };
    
    setLostSuccess(true);
    // Simulate adding to system
    setTimeout(() => {
      setLostReports([newItem as any, ...lostReports]);
      setLostSuccess(false);
      setLostFormData({ description: '', location: '', contact: '' });
      setLostViewMode('feed'); // Auto switch to feed to show it's listed
    }, 2000);
  };

  const closeLostCase = (id: string) => {
    setLostReports(lostReports.map(item => 
        item.id === id ? { ...item, status: 'resolved' } : item
    ));
  };

  const handleMawkebLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if(mawkabId.length > 3) {
        setMawkebLoggedIn(true);
    }
  };

  const sendMawkebRequest = (type: string) => {
    setMawkebRequestStatus(`تم إرسال طلب (${type}) إلى غرفة عمليات العتبة`);
    setTimeout(() => setMawkebRequestStatus(null), 3000);
  };
  
  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDonationSuccess(true);
    setTimeout(() => {
        setDonationSuccess(false);
        setDonationAmount('');
    }, 3000);
  };

  // Smart Guidance Logic
  useEffect(() => {
    if (!mawkabLoggedIn) return;

    const { locationSector, serviceType } = mawkabConfig;

    let guidance = null;

    if (locationSector === 'A') {
      if (serviceType === 'food') {
        guidance = {
          status: 'saturated',
          message: 'نسبة تجهيز الطعام في القاطع (A) تجاوزت 120%.',
          suggestion: 'حبذا لو يتم نقل الجهد إلى القاطع (C) لسد النقص، أو تحويل الخدمة إلى (توزيع ماء) في نفس موقعكم.'
        };
      } else if (serviceType === 'water') {
        guidance = {
          status: 'needed',
          message: 'اختيار موفق! القاطع (A) يعاني من نقص في محطات السقي.',
          suggestion: 'بارك الله بجهودكم، موقعكم يغطي حاجة فعلية.'
        };
      }
    } else if (locationSector === 'C' && serviceType === 'food') {
        guidance = {
          status: 'optimal',
          message: 'جزاكم الله خيراً، القاطع (C) بحاجة ماسة لخدمات الإطعام.',
          suggestion: 'موقعكم سيسهم في فك الزخم عن المدينة القديمة.'
        };
    } else if (serviceType === 'sleep' && locationSector !== 'D') {
        guidance = {
           status: 'saturated',
           message: 'خدمات المبيت متوفرة بكثرة في هذا المحور.',
           suggestion: 'القاطع (D) - محور النجف - بحاجة لأماكن مبيت إضافية.'
        };
    }

    setSmartGuidance(guidance as any);
  }, [mawkabConfig.locationSector, mawkabConfig.serviceType, mawkabLoggedIn]);

  // Operations Engine Simulator
  useEffect(() => {
    if (activeService === 'operations' || activeService === 'command' || activeService === 'comms') {
        const interval = setInterval(() => {
            // Simulate random stats update
            setCmdStats(prev => ({
                visitors: prev.visitors + Math.floor(Math.random() * 15),
                flow: 800 + Math.floor(Math.random() * 100),
                reports: prev.reports + (Math.random() > 0.9 ? 1 : 0),
                density: Math.random() > 0.7 ? 'critical' : 'high'
            }));

            setOpsMetrics(prev => ({
                ...prev,
                crowdDensity: Math.min(100, Math.max(50, prev.crowdDensity + (Math.random() > 0.5 ? 2 : -2)))
            }));
            
            // PREDICTION SIMULATION
            const minute = new Date().getMinutes();
            if (minute % 2 === 0 && !predictionAlert) {
                 setPredictionAlert({
                     time: 'بعد 20 دقيقة',
                     loc: 'الممر الشرقي (باب الرأس)',
                     prob: 88,
                     severity: 'high'
                 });
                 // Reset notification after 10s
                 setTimeout(() => setPredictionAlert(null), 10000);
            }

        }, 2000);
        return () => clearInterval(interval);
    }
  }, [activeService, predictionAlert]);

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVolunteerStep(2);
    // Only set active mission if not "break"
    setVolStatus('ready');
  };
  
  const acceptTask = (task: any) => {
      setVolStatus('busy');
      setActiveMission({
        title: task.title,
        location: task.location,
        type: task.type,
        urgency: task.priority,
        status: 'accepted'
      });
      // Remove from pool
      setNearbyTasks(nearbyTasks.filter(t => t.id !== task.id));
  };

  const toggleSkill = (skill: string) => {
    if (volunteerData.skills.includes(skill)) {
        setVolunteerData({...volunteerData, skills: volunteerData.skills.filter(s => s !== skill)});
    } else {
        setVolunteerData({...volunteerData, skills: [...volunteerData.skills, skill]});
    }
  };

  const handleEmployeeLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setEmployeeLoggedIn(true);
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReportSuccess(true);
    setTimeout(() => {
      setReportSuccess(false);
      setReportType(null);
    }, 4000);
  };

  // Governance Actions
  const handleDecision = (id: number, action: 'approve' | 'reject') => {
    const decision = pendingDecisions.find(d => d.id === id);
    if (!decision) return;

    // Add to audit log
    const newLog = {
        id: Date.now(),
        action: `${action === 'approve' ? 'الموافقة على' : 'رفض'} ${decision.title}`,
        user: 'المسؤول المناوب',
        role: 'غرفة العمليات',
        time: new Date().toLocaleTimeString('ar-IQ', {hour: '2-digit', minute:'2-digit'}),
        status: action === 'approve' ? 'approved' : 'rejected'
    };
    setAuditLogs([newLog, ...auditLogs]);

    // Remove from pending
    setPendingDecisions(pendingDecisions.filter(d => d.id !== id));
  };

  // Logistics Helpers
  const getResourceIcon = (type: string) => {
    switch(type) {
      case 'water': return Droplets;
      case 'fuel': return Flame;
      case 'food': return Utensils;
      case 'meds': return Pill;
      case 'chairs': return Armchair;
      default: return Box;
    }
  };

  const calculateDepletionTime = (qty: number, rate: number) => {
    if (rate === 0) return 'غير مستخدم';
    const hours = Math.floor(qty / rate);
    if (hours < 1) return 'أقل من ساعة!';
    if (hours > 24) return 'أكثر من يوم';
    return `${hours} ساعة`;
  };

  const getDeptData = (dept: string) => {
    switch(dept) {
      case 'maintenance': return { 
        name: 'قسم الصيانة الهندسية', 
        icon: Wrench, 
        color: 'text-orange-600', 
        bg: 'bg-orange-50',
        tasks: [
          { id: 1, title: 'صيانة التبريد - صحن العقيلة', time: '08:00 ص', priority: 'high', assignee: 'علي كاظم' },
          { id: 2, title: 'فحص مولدات باب القبلة', time: '10:30 ص', priority: 'medium', assignee: 'حسين محمد' },
          { id: 3, title: 'استبدال إنارة المنارة الشرقية', time: '01:00 م', priority: 'low', assignee: 'قيد الانتظار' },
        ],
        kpi: { completion: 85, response: '15 دقيقة', rating: 4.8, activeStaff: 42, alerts: 2 }
      };
      case 'security': return { 
        name: 'قسم حفظ النظام', 
        icon: Shield, 
        color: 'text-blue-800', 
        bg: 'bg-blue-50',
        tasks: [
          { id: 1, title: 'تأمين دخول موكب عزاء طويريج', time: 'الآن', priority: 'high', assignee: 'مفرزة الطوارئ' },
          { id: 2, title: 'مراقبة الكاميرات - قاطع 4', time: 'مستمر', priority: 'high', assignee: 'غرفة العمليات' },
          { id: 3, title: 'تبديل وجبة تفتيش باب الرجاء', time: '02:00 م', priority: 'medium', assignee: 'أحمد حسن' },
        ],
        kpi: { completion: 98, response: 'فوري', rating: 4.9, activeStaff: 150, alerts: 0 }
      };
      case 'organization': return { 
        name: 'قسم تنظيم الزائرين', 
        icon: Users, 
        color: 'text-purple-600', 
        bg: 'bg-purple-50',
        tasks: [
          { id: 1, title: 'تنظيم انسيابية الحركة في السرداب', time: 'مستمر', priority: 'high', assignee: 'الوحدة الثانية' },
          { id: 2, title: 'فرش السجاد الأحمر للمواكب', time: '11:00 ص', priority: 'medium', assignee: 'وحدة الخدمات' },
          { id: 3, title: 'توزيع فواصل الممرات', time: '09:00 ص', priority: 'low', assignee: 'سجاد علي' },
        ],
        kpi: { completion: 92, response: '5 دقائق', rating: 4.7, activeStaff: 88, alerts: 5 }
      };
      case 'medical': return { 
        name: 'المفرزة الطبية', 
        icon: Stethoscope, 
        color: 'text-red-600', 
        bg: 'bg-red-50',
        tasks: [
          { id: 1, title: 'إسعاف حالة إغماء - باب الرأس', time: 'طارئ', priority: 'high', assignee: 'د. محمد' },
          { id: 2, title: 'تجهيز سيارات الإسعاف', time: '07:00 ص', priority: 'high', assignee: 'كادر الإسعاف' },
          { id: 3, title: 'جولة تفقدية للنقاط الصحية', time: '04:00 م', priority: 'medium', assignee: 'لجنة الصحة' },
        ],
        kpi: { completion: 100, response: '3 دقائق', rating: 5.0, activeStaff: 35, alerts: 1 }
      };
      case 'relations': return { 
        name: 'قسم العلاقات العامة', 
        icon: HeartHandshake, 
        color: 'text-emerald-700', 
        bg: 'bg-emerald-50',
        tasks: [
          { id: 1, title: 'استقبال وفد العتبة الرضوية', time: '10:00 ص', priority: 'high', assignee: 'الشيخ علي' },
          { id: 2, title: 'تنسيق مجلس التأبين', time: '03:30 م', priority: 'medium', assignee: 'سيد حسن' },
          { id: 3, title: 'توزيع الهدايا التبركية', time: '05:00 م', priority: 'low', assignee: 'منتظر جاسم' },
        ],
        kpi: { completion: 95, response: '20 دقيقة', rating: 4.9, activeStaff: 20, alerts: 0 }
      };
      default: return { name: '', icon: IdCard, color: '', bg: '', tasks: [], kpi: { completion: 0, response: '', rating: 0, activeStaff: 0, alerts: 0 } };
    }
  };

  const currentDept = getDeptData(selectedDept);

  const toggleGate = (id: string) => {
    setGateStatus(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-500">
      {/* Header Area */}
      <div className="bg-emerald-900 text-white p-6 rounded-3xl relative overflow-hidden shadow-lg">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold font-amiri mb-2">{t.appTitle} - {t.services}</h2>
          <p className="text-emerald-100 text-sm opacity-90">{t.appSubtitle}</p>
        </div>
        <div className="absolute -left-4 -bottom-10 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl"></div>
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-10"></div>
      </div>

      {/* Service Tabs - Scrollable */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex overflow-x-auto scrollbar-hide p-1 gap-1">
          {sortedTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveService(tab.id as any)}
              className={`min-w-[90px] flex-1 flex flex-col items-center gap-1 py-3 rounded-xl text-[11px] font-bold transition-all whitespace-nowrap ${
                activeService === tab.id
                  ? 'bg-emerald-50 text-emerald-800 shadow-sm ring-1 ring-emerald-100'
                  : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              <tab.icon size={20} className={activeService === tab.id ? 'stroke-[2.5px]' : ''} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm min-h-[400px]">
        
        {/* --- UNIT: LOST & FOUND SYSTEM (NEW) --- */}
        {activeService === 'lost' && (
          <div className="p-6 relative animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
               <div className="bg-slate-900 text-white p-3 rounded-xl shadow-lg">
                 <Search size={24} />
               </div>
               <div>
                 <h3 className="font-bold text-lg text-slate-800">المفقودات والموجودات</h3>
                 <p className="text-xs text-slate-500">نظام مركزي للبحث عن المفقودات والأشخاص</p>
               </div>
            </div>

            {/* Toggle */}
            <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
               <button
                 onClick={() => setLostViewMode('report')}
                 className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${lostViewMode === 'report' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500'}`}
               >
                 إبلاغ جديد
               </button>
               <button
                 onClick={() => setLostViewMode('feed')}
                 className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${lostViewMode === 'feed' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500'}`}
               >
                 سجل المفقودات (مباشر)
               </button>
            </div>

            {/* Content Switch */}
            {lostViewMode === 'report' ? (
               <form onSubmit={handleLostSubmit} className="space-y-4">
                  {lostSuccess && (
                    <div className="bg-green-100 text-green-700 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
                      <CheckCircle size={16} /> تم تسجيل البلاغ بنجاح، سيتم إشعارك عند العثور عليه.
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">نوع البلاغ</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setLostReportType('lost')}
                        className={`p-3 rounded-xl border text-xs font-bold transition-all ${lostReportType === 'lost' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-white border-slate-200 text-slate-500'}`}
                      >
                        فقدت شيئاً
                      </button>
                      <button
                        type="button"
                        onClick={() => setLostReportType('found')}
                        className={`p-3 rounded-xl border text-xs font-bold transition-all ${lostReportType === 'found' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-white border-slate-200 text-slate-500'}`}
                      >
                        عثرت على شيء
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">الفئة</label>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {[
                        { id: 'person', label: 'شخص / طفل', icon: User },
                        { id: 'gold', label: 'مصوغات', icon: Coins },
                        { id: 'phone', label: 'هاتف', icon: Smartphone },
                        { id: 'bag', label: 'حقيبة', icon: Briefcase },
                        { id: 'doc', label: 'مستمسكات', icon: FileText },
                      ].map(cat => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setLostCategory(cat.id)}
                          className={`flex items-center gap-1 px-3 py-2 rounded-lg border text-xs font-bold whitespace-nowrap transition-all ${lostCategory === cat.id ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-500 border-slate-200'}`}
                        >
                          <cat.icon size={14} /> {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">الوصف</label>
                    <textarea 
                      className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-200 bg-slate-50 focus:bg-white transition-colors"
                      rows={3}
                      placeholder="وصف دقيق (اللون، العلامات المميزة...)"
                      value={lostFormData.description}
                      onChange={(e) => setLostFormData({...lostFormData, description: e.target.value})}
                      required
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">آخر مكان شوهد فيه</label>
                    <div className="relative">
                      <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input 
                        type="text" 
                        className="w-full pr-10 pl-3 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-200"
                        placeholder="مثال: قرب باب القبلة، عمود 140..."
                        value={lostFormData.location}
                        onChange={(e) => setLostFormData({...lostFormData, location: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className={`w-full py-3.5 rounded-xl text-white font-bold shadow-lg transition-all active:scale-95 ${lostReportType === 'lost' ? 'bg-red-600 hover:bg-red-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
                  >
                    {lostReportType === 'lost' ? 'نشر بلاغ الفقدان' : 'تسجيل العثور على مفقود'}
                  </button>
               </form>
            ) : (
               <div className="space-y-3 h-[400px] overflow-y-auto pr-1">
                  {lostReports.map((report) => (
                    <div key={report.id} className="bg-white border border-slate-100 rounded-xl p-3 shadow-sm flex gap-3 relative overflow-hidden">
                       <div className={`w-1 bg-gradient-to-b ${report.type === 'lost' ? 'from-red-500 to-red-600' : 'from-emerald-500 to-emerald-600'} absolute right-0 top-0 bottom-0`}></div>
                       <div className={`p-2.5 rounded-xl h-fit shrink-0 ${report.type === 'lost' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                          {report.category === 'child' || report.category === 'person' ? <User size={20} /> : 
                           report.category === 'gold' ? <Coins size={20} /> :
                           report.category === 'phone' ? <Smartphone size={20} /> :
                           report.category === 'doc' ? <FileText size={20} /> : <Briefcase size={20} />}
                       </div>
                       <div className="flex-1">
                          <div className="flex justify-between items-start">
                             <h4 className="font-bold text-sm text-slate-800">{report.title}</h4>
                             <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${report.status === 'resolved' ? 'bg-slate-100 text-slate-500' : report.type === 'lost' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                {report.status === 'resolved' ? 'تم الحل' : report.type === 'lost' ? 'مفقود' : 'موجود'}
                             </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{report.desc}</p>
                          <div className="flex items-center gap-3 mt-2 text-[10px] text-slate-400">
                             <span className="flex items-center gap-1"><Clock size={10} /> {report.time}</span>
                             <span className="flex items-center gap-1"><MapPin size={10} /> {report.location}</span>
                          </div>
                       </div>
                       {report.status !== 'resolved' && (
                         <div className="flex flex-col justify-center border-r border-slate-100 pr-2 mr-1">
                            <button 
                              onClick={() => closeLostCase(report.id)}
                              className="p-2 bg-slate-50 text-slate-400 rounded-lg hover:bg-green-50 hover:text-green-600 transition-colors"
                              title="تم الحل / وجدته"
                            >
                               <CheckCircle size={18} />
                            </button>
                         </div>
                       )}
                    </div>
                  ))}
               </div>
            )}
          </div>
        )}

        {/* --- UNIT: INTERNAL COMMUNICATIONS (NEW) --- */}
        {activeService === 'comms' && (
            <div className="p-4 relative animate-in slide-in-from-right duration-300 h-[600px] flex flex-col">
                {/* Header & Role Switcher */}
                <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                        <div className="bg-slate-900 text-white p-2 rounded-lg">
                            <Radio size={20} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 text-sm">{t.tabs.comms}</h3>
                            <p className="text-[10px] text-slate-500">نظام الاتصال الداخلي الموحد</p>
                        </div>
                    </div>
                    {/* Simulation Role Switcher */}
                    <div className="bg-slate-100 p-1 rounded-lg flex gap-1">
                        {[
                            { id: 'admin', label: 'إدارة' },
                            { id: 'leader', label: 'رئيس فريق' },
                            { id: 'volunteer', label: 'متطوع' }
                        ].map(role => (
                            <button 
                                key={role.id}
                                onClick={() => setCommsRole(role.id as any)}
                                className={`px-2 py-1 rounded-md text-[10px] font-bold transition-all ${commsRole === role.id ? 'bg-white shadow-sm text-slate-800' : 'text-slate-400'}`}
                            >
                                {role.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Content Layout */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    
                    {/* Channels Horizontal List */}
                    <div className="flex gap-2 overflow-x-auto pb-2 mb-2 scrollbar-hide shrink-0">
                        {channels.map(ch => (
                            <button
                                key={ch.id}
                                onClick={() => setActiveChannel(ch.id)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all whitespace-nowrap ${
                                    activeChannel === ch.id 
                                    ? 'bg-slate-800 text-white border-slate-800' 
                                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                                }`}
                            >
                                <span className={`w-2 h-2 rounded-full ${ch.unread > 0 ? 'bg-red-500 animate-pulse' : 'bg-slate-300'}`}></span>
                                <span className="text-xs font-bold">{ch.name}</span>
                            </button>
                        ))}
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 bg-slate-50 rounded-2xl p-4 overflow-y-auto space-y-4" ref={commsScrollRef}>
                        {commsMessages.filter(m => m.channel === activeChannel).length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-slate-400">
                                <MessageSquare size={32} className="mb-2 opacity-50" />
                                <p className="text-xs">لا توجد رسائل في هذه القناة</p>
                            </div>
                        ) : (
                            commsMessages.filter(m => m.channel === activeChannel).map((msg) => (
                                <div key={msg.id} className={`flex flex-col ${msg.role === commsRole ? 'items-end' : 'items-start'} animate-in slide-in-from-bottom-2`}>
                                    <div className={`max-w-[85%] rounded-2xl p-3 shadow-sm border relative ${
                                        msg.urgent 
                                        ? 'bg-red-50 border-red-200' 
                                        : msg.role === 'admin' 
                                            ? 'bg-slate-800 text-white border-slate-800'
                                            : 'bg-white border-slate-200'
                                    }`}>
                                        {/* Header */}
                                        <div className="flex justify-between items-center gap-4 mb-1">
                                            <span className={`text-[10px] font-bold ${
                                                msg.urgent ? 'text-red-600' : msg.role === 'admin' ? 'text-slate-300' : 'text-emerald-700'
                                            }`}>
                                                {msg.sender}
                                            </span>
                                            {msg.urgent && <span className="text-[9px] bg-red-100 text-red-600 px-1.5 rounded animate-pulse font-bold">عاجل جداً</span>}
                                        </div>
                                        
                                        {/* Content */}
                                        <p className={`text-xs leading-relaxed font-medium ${msg.role === 'admin' && !msg.urgent ? 'text-slate-100' : 'text-slate-800'}`}>
                                            {msg.content}
                                        </p>

                                        {/* Footer & Actions */}
                                        <div className="flex justify-between items-center mt-2 pt-2 border-t border-black/5">
                                            <span className={`text-[9px] opacity-60 ${msg.role === 'admin' ? 'text-slate-400' : 'text-slate-500'}`}>{msg.time}</span>
                                            
                                            {/* Acknowledge Button Logic */}
                                            {commsRole !== 'admin' && msg.role === 'admin' && (
                                                <button 
                                                    onClick={() => handleAck(msg.id)}
                                                    disabled={(msg as any).userAck}
                                                    className={`text-[9px] px-2 py-0.5 rounded-full flex items-center gap-1 transition-all ${
                                                        (msg as any).userAck 
                                                        ? 'bg-green-100 text-green-700 cursor-default' 
                                                        : 'bg-slate-200 text-slate-700 hover:bg-green-500 hover:text-white'
                                                    }`}
                                                >
                                                    {(msg as any).userAck ? <CheckCheck size={10} /> : <CheckCircle size={10} />}
                                                    {(msg as any).userAck ? 'تم الاستلام' : 'تأكيد الاستلام'}
                                                </button>
                                            )}

                                            {/* Admin View: Read Receipts */}
                                            {commsRole === 'admin' && (
                                                <span className="text-[9px] text-slate-400 flex items-center gap-1">
                                                    <CheckCheck size={10} /> {msg.acks}/{msg.total}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Input Area (Restricted for Volunters in Broadcast channels usually, but open for demo) */}
                    <div className="mt-3">
                        {commsRole === 'volunteer' && activeChannel === 'general' ? (
                            <div className="text-center text-[10px] text-slate-400 p-2 bg-slate-50 rounded-xl">
                                قناة للقراءة فقط - لا يمكنك الإرسال هنا
                            </div>
                        ) : (
                            <form onSubmit={handleSendMsg} className="relative">
                                <div className="flex gap-2">
                                    <button 
                                        type="button"
                                        onClick={() => setIsUrgentMsg(!isUrgentMsg)}
                                        className={`p-3 rounded-xl transition-all ${isUrgentMsg ? 'bg-red-500 text-white shadow-red-200 shadow-md' : 'bg-slate-100 text-slate-400'}`}
                                    >
                                        <AlertTriangle size={18} />
                                    </button>
                                    <input 
                                        type="text" 
                                        className="flex-1 bg-white border border-slate-200 rounded-xl px-4 text-xs focus:outline-none focus:ring-2 focus:ring-slate-800"
                                        placeholder={isUrgentMsg ? "اكتب نداء عاجل..." : "اكتب رسالة..."}
                                        value={msgInput}
                                        onChange={(e) => setMsgInput(e.target.value)}
                                    />
                                    <button 
                                        type="submit"
                                        className="bg-slate-800 text-white p-3 rounded-xl hover:bg-slate-900 transition-colors"
                                    >
                                        <Send size={18} className={msgInput.length > 0 ? "scale-110" : ""} />
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                </div>
            </div>
        )}

        {/* --- UNIT: SMART EVENT LOG (Administration & Security) --- */}
        {activeService === 'smart_log' && (
           <div className="p-6 relative animate-in slide-in-from-right duration-300">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                 <div className="flex items-center gap-3">
                    <div className="bg-slate-900 text-white p-3 rounded-xl shadow-lg border border-slate-800">
                      <ClipboardList size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-slate-800">{t.tabs.smart_log}</h3>
                      <p className="text-[10px] text-slate-500 font-bold tracking-wide">توثيق • تحليل • تخطيط</p>
                    </div>
                 </div>
                 <button className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md hover:bg-slate-800 transition-all flex items-center gap-2">
                    <PenTool size={14} /> تدوين حدث جديد
                 </button>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                 <div className="bg-blue-50 border border-blue-100 p-3 rounded-xl text-center">
                    <span className="text-[10px] text-blue-500 font-bold block mb-1">أحداث اليوم</span>
                    <span className="text-xl font-bold text-blue-800">42</span>
                 </div>
                 <div className="bg-red-50 border border-red-100 p-3 rounded-xl text-center">
                    <span className="text-[10px] text-red-500 font-bold block mb-1">حالات حرجة</span>
                    <span className="text-xl font-bold text-red-800">3</span>
                 </div>
                 <div className="bg-amber-50 border border-amber-100 p-3 rounded-xl text-center">
                    <span className="text-[10px] text-amber-600 font-bold block mb-1">النمط السائد</span>
                    <span className="text-xs font-bold text-amber-800 mt-1 block">ازدحام (باب القبلة)</span>
                 </div>
              </div>

              {/* Log List */}
              <div className="space-y-4">
                 <h4 className="font-bold text-slate-700 text-sm flex items-center gap-2 mb-2">
                    <FileClock size={16} /> السجل المباشر
                 </h4>
                 
                 {/* Filters */}
                 <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {['all', 'security', 'crowd', 'maintenance'].map(f => (
                       <button 
                          key={f}
                          onClick={() => setLogFilter(f)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold whitespace-nowrap border transition-all ${logFilter === f ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-500 border-slate-200'}`}
                       >
                          {f === 'all' ? 'الكل' : f === 'security' ? 'أمني' : f === 'crowd' ? 'تنظيمي' : 'فني'}
                       </button>
                    ))}
                 </div>

                 <div className="space-y-3">
                    {eventsLog.filter(e => logFilter === 'all' || e.type === logFilter).map((event) => (
                       <div key={event.id} className={`border-r-4 rounded-xl p-3 shadow-sm bg-white relative ${
                          event.level === 'high' ? 'border-r-red-500' : 
                          event.level === 'medium' ? 'border-r-orange-500' : 
                          event.level === 'info' ? 'border-r-blue-500' : 'border-r-slate-400'
                       }`}>
                          <div className="flex justify-between items-start mb-1">
                             <div className="flex items-center gap-2">
                                <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                                   event.type === 'security' ? 'bg-red-50 text-red-700' :
                                   event.type === 'crowd' ? 'bg-orange-50 text-orange-700' :
                                   event.type === 'maintenance' ? 'bg-blue-50 text-blue-700' : 'bg-slate-50 text-slate-700'
                                }`}>
                                   {event.type === 'security' ? 'أمني' : event.type === 'crowd' ? 'تنظيمي' : event.type === 'maintenance' ? 'صيانة' : 'إداري'}
                                </span>
                                <h5 className="font-bold text-sm text-slate-800">{event.title}</h5>
                             </div>
                             <span className="text-[10px] text-slate-400 font-mono">{event.time}</span>
                          </div>
                          
                          <p className="text-xs text-slate-600 mb-2 leading-relaxed pl-2">{event.details}</p>
                          
                          <div className="flex justify-between items-center text-[10px] text-slate-500 border-t border-slate-50 pt-2">
                             <span className="flex items-center gap-1 font-bold"><MapPin size={10} /> {event.location}</span>
                             {event.status === 'active' && <span className="text-red-500 font-bold animate-pulse">● جاري التعامل</span>}
                             {event.status === 'resolved' && <span className="text-green-600 flex items-center gap-1"><CheckCircle size={10} /> تم المعالجة</span>}
                          </div>
                       </div>
                    ))}
                 </div>
              </div>

              {/* Strategic Analysis Section (Bottom) */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                 <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                       <PieChart size={16} className="text-purple-600" /> التحليل الاستراتيجي (للمستقبل)
                    </h4>
                    <span className="text-[9px] bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full font-bold">AI Analytics</span>
                 </div>

                 <div className="space-y-3">
                    <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-xl border border-slate-200">
                       <div className="flex items-start gap-3">
                          <CalendarDays className="text-slate-400 mt-1" size={20} />
                          <div>
                             <h5 className="font-bold text-xs text-slate-700 mb-1">نمط الزحام المتكرر</h5>
                             <p className="text-[10px] text-slate-500 leading-relaxed">
                                تشير البيانات إلى كثافة عالية مستمرة في <span className="font-bold text-slate-800">باب القبلة</span> بين الساعة 12:00 م و 2:00 م.
                             </p>
                             <div className="mt-2 bg-white p-2 rounded-lg border border-slate-200 text-[10px] font-bold text-emerald-700 flex items-center gap-2">
                                <Lightbulb size={12} /> مقترح للتخطيط القادم: زيادة عديد كواشف المتفجرات في هذا الوقت أو فتح مسار (ج) الإضافي.
                             </div>
                          </div>
                       </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-xl border border-slate-200">
                       <div className="flex items-start gap-3">
                          <ShieldCheck className="text-slate-400 mt-1" size={20} />
                          <div>
                             <h5 className="font-bold text-xs text-slate-700 mb-1">توزيع الحوادث الأمنية</h5>
                             <p className="text-[10px] text-slate-500 leading-relaxed">
                                80% من البلاغات الأمنية (حقائب متروكة) تتركز في نقاط التفتيش الخارجية.
                             </p>
                             <div className="mt-2 bg-white p-2 rounded-lg border border-slate-200 text-[10px] font-bold text-emerald-700 flex items-center gap-2">
                                <Lightbulb size={12} /> مقترح: تكثيف حملات التوعية الصوتية قبل وصول الزائر للنقاط.
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        )}

        {/* --- UNIT: COMMAND CENTER (Quick Decision) --- */}
        {activeService === 'command' && (
           <div className="p-4 relative animate-in slide-in-from-right duration-300 bg-slate-950 rounded-3xl min-h-[600px] text-white overflow-hidden border border-slate-800">
               {/* Ambient Background */}
               <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black opacity-80 z-0"></div>
               <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-red-500 via-amber-500 to-emerald-500 z-10"></div>
               
               <div className="relative z-10">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-red-500/20 rounded-lg border border-red-500/50 animate-pulse">
                                <Activity className="text-red-500" size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-white">{t.tabs.command}</h3>
                                <p className="text-[10px] text-slate-400 font-mono tracking-wider">EXECUTIVE DASHBOARD • LEVEL 1</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-2xl font-bold font-mono text-emerald-400">{new Date().toLocaleTimeString('en-US', {hour12: false, hour: '2-digit', minute:'2-digit'})}</div>
                            <div className="text-[10px] text-slate-500">Live System Time</div>
                        </div>
                    </div>

                    {/* 1. KEY METRICS GRID (Big Data) */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                        <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
                            <div className="flex items-center gap-2 mb-2 text-slate-400 text-xs">
                                <Users size={14} /> 
                                <span>عدد الزوار الكلي</span>
                            </div>
                            <div className="text-3xl font-bold text-white font-mono tracking-tight">{cmdStats.visitors.toLocaleString()}</div>
                            <div className="text-[10px] text-emerald-500 flex items-center gap-1 mt-1">
                                <TrendingUp size={10} /> +12% عن الساعة الماضية
                            </div>
                        </div>
                         <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
                            <div className="flex items-center gap-2 mb-2 text-slate-400 text-xs">
                                <Footprints size={14} /> 
                                <span>معدل التدفق / د</span>
                            </div>
                            <div className="text-3xl font-bold text-amber-400 font-mono tracking-tight">{cmdStats.flow}</div>
                            <div className="text-[10px] text-amber-600 mt-1">
                                الذروة المتوقعة: 14:00
                            </div>
                        </div>
                         <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
                            <div className="flex items-center gap-2 mb-2 text-slate-400 text-xs">
                                <Siren size={14} /> 
                                <span>البلاغات النشطة</span>
                            </div>
                            <div className="text-3xl font-bold text-red-500 font-mono tracking-tight">{cmdStats.reports}</div>
                            <div className="text-[10px] text-slate-500 mt-1">
                                3 حالات حرجة
                            </div>
                        </div>
                         <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
                            <div className="flex items-center gap-2 mb-2 text-slate-400 text-xs">
                                <Target size={14} /> 
                                <span>الزحام العام</span>
                            </div>
                            <div className="text-3xl font-bold text-white font-mono tracking-tight">82%</div>
                            <div className="w-full h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-red-500 w-[82%]"></div>
                            </div>
                        </div>
                    </div>

                    {/* --- NEW: PREDICTIVE CROWD MANAGEMENT SYSTEM --- */}
                    <div className="mb-6 bg-violet-950/30 border border-violet-500/30 rounded-2xl p-5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-2">
                             <div className="flex items-center gap-2 bg-violet-500/20 px-3 py-1 rounded-full border border-violet-500/40">
                                 <BrainCircuit size={14} className="text-violet-300 animate-pulse" />
                                 <span className="text-[10px] font-bold text-violet-200">AI PREDICTIVE ENGINE</span>
                             </div>
                        </div>
                        
                        <div className="flex items-center gap-3 mb-4">
                           <GitBranch className="text-violet-400" size={24} />
                           <div>
                              <h4 className="font-bold text-white text-sm">إدارة الحشود التنبؤية</h4>
                              <p className="text-[10px] text-slate-400">بناءً على بيانات الزيارة الشعبانية (2024) + التدفق الحالي</p>
                           </div>
                        </div>

                        {/* Critical Future Alert */}
                        {predictionAlert && (
                            <div className="bg-red-900/40 border-r-4 border-red-500 p-4 rounded-lg mb-4 animate-in slide-in-from-right duration-500 flex items-start gap-3">
                                <div className="p-2 bg-red-500/20 rounded-full animate-ping">
                                   <Hourglass size={18} className="text-red-400" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-red-200 text-sm mb-1">تنبيه استباقي: اختناق محتمل!</h5>
                                    <p className="text-xs text-white/80 leading-relaxed">
                                        يتوقع النظام وصول الكثافة إلى 95% في <span className="text-amber-300 font-bold">{predictionAlert.loc}</span> خلال <span className="text-amber-300 font-bold">{predictionAlert.time}</span>.
                                    </p>
                                    <div className="mt-2 flex gap-2">
                                        <button className="text-[10px] bg-red-600 text-white px-3 py-1.5 rounded hover:bg-red-500 transition-colors">
                                            تحويل المسار الآن
                                        </button>
                                        <button className="text-[10px] bg-slate-700 text-slate-300 px-3 py-1.5 rounded hover:bg-slate-600 transition-colors">
                                            تجاهل (تحت السيطرة)
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Prediction Timeline */}
                        <div className="mt-4">
                            <div className="flex justify-between text-[10px] text-slate-400 mb-2 font-mono">
                                <span>الآن</span>
                                <span>+10 د</span>
                                <span>+20 د</span>
                                <span>+30 د</span>
                            </div>
                            <div className="flex gap-1 h-12 items-end">
                                {timelineData.map((slot, idx) => (
                                    <div key={idx} className="flex-1 flex flex-col items-center group relative">
                                        <div 
                                            className={`w-full rounded-t-sm transition-all duration-1000 ${
                                                slot.status === 'critical' ? 'bg-red-500' : 
                                                slot.status === 'warning' ? 'bg-amber-500' : 'bg-emerald-500'
                                            }`}
                                            style={{ height: `${slot.density}%`, opacity: 0.6 + (idx * 0.1) }}
                                        ></div>
                                        <div className="absolute bottom-1 text-[9px] font-bold text-black/50">{slot.density}%</div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-2 text-[10px] text-center text-violet-300/60">
                                المخطط يمثل الكثافة المتوقعة في صحن العقيلة (ع)
                            </div>
                        </div>
                    </div>

                    {/* 2. IMMEDIATE ACTION PANEL */}
                    <div className="mb-6">
                        <h4 className="text-xs font-bold text-slate-400 mb-3 flex items-center gap-2">
                             <Zap size={14} className="text-yellow-400" /> قرارات فورية (إجراءات عاجلة)
                        </h4>
                        
                        {/* Gates Control */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-4">
                            <div className="flex justify-between items-center mb-4">
                                <h5 className="text-sm font-bold text-white flex items-center gap-2"><DoorOpen size={16}/> التحكم بالبوابات الرئيسية</h5>
                                <span className="text-[10px] bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded">صلاحية عليا</span>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <button 
                                    onClick={() => toggleGate('qibla')}
                                    className={`p-3 rounded-xl border flex justify-between items-center transition-all ${gateStatus['qibla'] ? 'bg-emerald-900/20 border-emerald-500/50 text-emerald-400' : 'bg-red-900/20 border-red-500/50 text-red-400'}`}
                                >
                                    <span className="text-xs font-bold">باب القبلة</span>
                                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${gateStatus['qibla'] ? 'bg-emerald-500 text-black' : 'bg-red-500 text-white'}`}>
                                        {gateStatus['qibla'] ? 'مفتوح' : 'مغلق'}
                                    </span>
                                </button>
                                <button 
                                    onClick={() => toggleGate('raja')}
                                    className={`p-3 rounded-xl border flex justify-between items-center transition-all ${gateStatus['raja'] ? 'bg-emerald-900/20 border-emerald-500/50 text-emerald-400' : 'bg-red-900/20 border-red-500/50 text-red-400'}`}
                                >
                                    <span className="text-xs font-bold">باب الرجاء (طوارئ)</span>
                                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${gateStatus['raja'] ? 'bg-emerald-500 text-black' : 'bg-red-500 text-white'}`}>
                                        {gateStatus['raja'] ? 'مفتوح' : 'مغلق'}
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Broadcast & Alerts */}
                        <div className="grid grid-cols-2 gap-3">
                             <button 
                                onClick={() => setBroadcastActive(!broadcastActive)}
                                className={`p-4 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all ${broadcastActive ? 'bg-red-600 text-white border-red-500 shadow-[0_0_20px_rgba(220,38,38,0.5)] animate-pulse' : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'}`}
                             >
                                <Mic size={24} />
                                <span className="text-xs font-bold">نداء إخلاء فوري</span>
                             </button>

                             <button className="p-4 rounded-2xl border border-slate-800 bg-slate-900 text-amber-500 hover:bg-amber-900/20 hover:border-amber-500/50 transition-all flex flex-col items-center justify-center gap-2">
                                <BellRing size={24} />
                                <span className="text-xs font-bold">تفعيل صافرات الإنذار</span>
                             </button>
                        </div>
                    </div>

                    {/* 3. AI Insights Tape */}
                    <div className="bg-slate-900/80 border-t border-slate-800 p-3 -mx-4 -mb-4 absolute bottom-0 w-full backdrop-blur">
                        <div className="flex items-center gap-3 overflow-hidden">
                             <div className="flex items-center gap-2 shrink-0">
                                 <Sparkles size={14} className="text-purple-400" />
                                 <span className="text-[10px] font-bold text-purple-200">AI Insight:</span>
                             </div>
                             <div className="whitespace-nowrap text-[10px] text-slate-300 animate-marquee">
                                 الكثافة في شارع الجمهورية تجاوزت 90% ... نقترح تحويل المسار إلى شارع الطوسي فوراً ... نقص في مياه الشرب في القاطع C ...
                             </div>
                        </div>
                    </div>
               </div>
           </div>
        )}

        {/* --- NEW LAYER: INTEGRATION & DEVICES --- */}
        {activeService === 'integration' && (
          <div className="p-6 relative animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
               <div className="bg-slate-900 text-white p-3 rounded-xl shadow-lg">
                 <Link size={24} />
               </div>
               <div>
                 <h3 className="font-bold text-lg text-slate-800">طبقة الربط والتكامل</h3>
                 <p className="text-xs text-slate-500">الجسر الحيوي بين الواقع الميداني والنظام الرقمي</p>
               </div>
            </div>

            {/* Section 1: Legacy Systems Status */}
            <div className="mb-6">
               <h4 className="font-bold text-slate-700 text-sm mb-3 flex items-center gap-2">
                  <Database size={16} /> الأنظمة القديمة (Legacy Systems)
               </h4>
               <div className="grid gap-3">
                  {/* Mock legacy systems */}
                  <div className="bg-white border border-slate-200 p-3 rounded-xl flex items-center justify-between">
                     <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Server size={18}/></div>
                        <div>
                           <h5 className="font-bold text-sm text-slate-800">نظام الموارد البشرية (Oracle)</h5>
                           <p className="text-[10px] text-slate-400">آخر مزامنة: قبل 5 دقائق</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-green-50 text-green-700 px-2 py-1 rounded-full border border-green-100 flex items-center gap-1">
                           <CheckCircle size={10} /> متصل
                        </span>
                     </div>
                  </div>
                   <div className="bg-white border border-slate-200 p-3 rounded-xl flex items-center justify-between">
                     <div className="flex items-center gap-3">
                        <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Lock size={18}/></div>
                        <div>
                           <h5 className="font-bold text-sm text-slate-800">نظام البصمة القديم</h5>
                           <p className="text-[10px] text-slate-400">حالة الاتصال: متقطع</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-2">
                        <button className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-full border border-slate-200 flex items-center gap-1 hover:bg-slate-200">
                           <RefreshCw size={10} /> إعادة محاولة
                        </button>
                     </div>
                  </div>
               </div>
            </div>

            {/* Section 2: Field Devices */}
            <div className="mb-6">
               <div className="flex justify-between items-center mb-3">
                  <h4 className="font-bold text-slate-700 text-sm flex items-center gap-2">
                     <Tablet size={16} /> الأجهزة الميدانية المتصلة
                  </h4>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">124 جهاز نشط</span>
               </div>
               <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-800 text-white p-3 rounded-xl relative overflow-hidden">
                     <div className="absolute top-2 left-2 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                     <Tablet size={24} className="mb-2 opacity-80" />
                     <h5 className="font-bold text-xs">نقطة تفتيش 1</h5>
                     <p className="text-[10px] opacity-60">Samsung Tab S7</p>
                     <div className="mt-2 flex items-center gap-1 text-[10px] opacity-80">
                        <Battery size={10} /> 85%
                     </div>
                  </div>
                  <div className="bg-slate-800 text-white p-3 rounded-xl relative overflow-hidden">
                     <div className="absolute top-2 left-2 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                     <Tablet size={24} className="mb-2 opacity-80" />
                     <h5 className="font-bold text-xs">تسجيل المواكب</h5>
                     <p className="text-[10px] opacity-60">iPad Pro</p>
                     <div className="mt-2 flex items-center gap-1 text-[10px] opacity-80">
                        <Battery size={10} /> 42%
                     </div>
                  </div>
               </div>
            </div>

            {/* Section 3: Manual Entry (The Bridge) */}
            <div>
               <h4 className="font-bold text-slate-700 text-sm mb-3 flex items-center gap-2">
                  <PenTool size={16} /> الإدخال اليدوي (للبيانات الورقية)
               </h4>
               <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500 mb-3 leading-relaxed">
                     استخدم هذه الواجهة لإدخال البيانات الواردة عبر السجلات الورقية أو في حالات انقطاع الاتصال الميداني.
                  </p>
                  <div className="space-y-3">
                     <select className="w-full p-2.5 rounded-lg border border-slate-200 text-xs bg-white">
                        <option>اختر نوع السجل...</option>
                        <option>سجل المفقودات اليدوي</option>
                        <option>تبرعات عينية (وصل ورقي)</option>
                        <option>إحصائية دخول (عداد يدوي)</option>
                     </select>
                     <button className="w-full bg-slate-200 text-slate-700 py-2.5 rounded-lg text-xs font-bold hover:bg-slate-300 transition-colors border border-slate-300 flex items-center justify-center gap-2">
                        <PenTool size={14} /> بدء الإدخال
                     </button>
                  </div>
               </div>
            </div>

          </div>
        )}

        {/* --- UNIT 5: EMERGENCY & REPORTS (Updated with Trust System) --- */}
        {activeService === 'reports' && (
          <div className="p-6 relative animate-in slide-in-from-right duration-300">
             {/* Admin Toggle */}
             <div className="flex justify-end mb-4">
                <button 
                  onClick={() => setShowAdminPanel(!showAdminPanel)} 
                  className={`text-[10px] font-bold px-3 py-1.5 rounded-lg border transition-all flex items-center gap-2 ${showAdminPanel ? 'bg-slate-800 text-white border-slate-800' : 'bg-slate-100 text-slate-500 border-slate-200'}`}
                >
                   {showAdminPanel ? <ShieldCheck size={14} /> : <UserCog size={14} />}
                   {showAdminPanel ? 'وضع المشرف (نشط)' : 'دخول المشرف (نظام الثقة)'}
                </button>
             </div>

             {!showAdminPanel ? (
                // --- USER VIEW: SUBMIT REPORT ---
                <>
                  <div className="text-center mb-6">
                     <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto text-red-600 mb-4 shadow-lg border border-red-100">
                        <Siren size={32} />
                     </div>
                     <h3 className="text-xl font-bold text-slate-800">وحدة الطوارئ والبلاغات</h3>
                     <p className="text-slate-500 text-xs">ارتباط مباشر بغرفة العمليات - للحالات الحرجة</p>
                  </div>
                  <form onSubmit={handleReportSubmit} className="space-y-6">
                       <div className="space-y-3">
                          <label className="text-xs font-bold text-slate-700 block">نوع البلاغ / الخدمة المطلوبة</label>
                          <div className="grid grid-cols-2 gap-3">
                             <button type="button" onClick={() => setReportType('medical')} className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${reportType === 'medical' ? 'bg-red-50 border-red-500 text-red-700 shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}> <Stethoscope size={24} /> <span className="text-xs font-bold">إسعاف فوري</span> </button>
                             <button type="button" onClick={() => setReportType('security')} className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${reportType === 'security' ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}> <Shield size={24} /> <span className="text-xs font-bold">بلاغ أمني</span> </button>
                             <button type="button" onClick={() => setReportType('maintenance')} className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${reportType === 'maintenance' ? 'bg-orange-50 border-orange-500 text-orange-700 shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}> <Wrench size={24} /> <span className="text-xs font-bold">صيانة / عطل</span> </button>
                             <button type="button" onClick={() => setReportType('organization')} className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${reportType === 'organization' ? 'bg-purple-50 border-purple-500 text-purple-700 shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}> <Users size={24} /> <span className="text-xs font-bold">تنظيم / زحام</span> </button>
                             <button type="button" onClick={() => setReportType('relations')} className={`col-span-2 p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${reportType === 'relations' ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}> <HeartHandshake size={24} /> <span className="text-xs font-bold">علاقات عامة / شكوى إدارية</span> </button>
                          </div>
                       </div>
                       {reportType && (
                         <div className="animate-in fade-in slide-in-from-top-2 duration-300 space-y-4">
                            <textarea className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm h-24 resize-none" placeholder="يرجى وصف الحالة والمكان بدقة..." required></textarea>
                            <button type="submit" className="w-full bg-slate-800 text-white py-4 rounded-xl font-bold hover:bg-slate-900 shadow-lg transition-all flex items-center justify-center gap-2"><Send size={18} /> إرسال البلاغ فوراً</button>
                         </div>
                       )}
                       {reportSuccess && (
                         <div className="bg-green-100 text-green-800 p-4 rounded-xl text-center font-bold flex items-center justify-center gap-2 animate-in fade-in">
                           <CheckCircle size={20} /> تم استلام البلاغ، مفرزة الطوارئ في الطريق
                         </div>
                       )}
                  </form>
                </>
             ) : (
                // --- ADMIN VIEW: TRUST SYSTEM DASHBOARD ---
                <div className="animate-in zoom-in duration-300">
                   <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-5 rounded-2xl shadow-lg mb-6 relative overflow-hidden">
                      <div className="relative z-10">
                         <div className="flex justify-between items-start">
                            <div className="flex items-center gap-3 mb-2">
                                <ShieldCheck size={28} className="text-emerald-400" />
                                <div>
                                    <h3 className="font-bold text-lg">نظام الثقة والتحقق</h3>
                                    <p className="text-[10px] text-slate-300 opacity-80">
                                        تصنيف البلاغات (Reputation Score)
                                    </p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setAutoFilter(!autoFilter)}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold border transition-all ${autoFilter ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : 'bg-slate-700 border-slate-600 text-slate-400'}`}
                            >
                                <Filter size={12} />
                                {autoFilter ? 'فلتر الإزعاج: مفعل' : 'فلتر الإزعاج: معطل'}
                            </button>
                         </div>
                         
                         {autoFilter && (
                             <div className="mt-2 text-[10px] bg-emerald-900/50 border border-emerald-500/30 p-2 rounded-lg text-emerald-200 flex items-center gap-2">
                                <CheckCircle size={12} />
                                يتم إخفاء البلاغات من المستخدمين ذوي الثقة المنخفضة (&lt;30%) تلقائياً.
                             </div>
                         )}
                      </div>
                      <div className="absolute -right-6 -bottom-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl"></div>
                   </div>

                   <div className="space-y-4">
                      {trustReports.filter(r => !autoFilter || r.reporterScore >= 30).length === 0 ? (
                         <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                            <CheckCircle size={32} className="mx-auto text-slate-300 mb-2" />
                            <p className="text-sm font-bold text-slate-500">
                                {autoFilter && trustReports.length > 0 ? 'تم إخفاء البلاغات المزعجة (فلتر ذكي)' : 'لا توجد بلاغات معلقة'}
                            </p>
                         </div>
                      ) : (
                         trustReports.filter(r => !autoFilter || r.reporterScore >= 30).map(report => (
                            <div key={report.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
                               {/* Trust Indicator Stripe */}
                               <div className={`absolute top-0 bottom-0 left-0 w-1.5 ${
                                  report.reporterScore >= 90 ? 'bg-emerald-500' :
                                  report.reporterScore >= 50 ? 'bg-amber-500' :
                                  'bg-red-500'
                               }`}></div>

                               <div className="flex justify-between items-start mb-3 pl-3">
                                  <div className="flex items-center gap-3">
                                     {/* User Avatar with Score */}
                                     <div className="relative">
                                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200">
                                           <User size={20} className="text-slate-500" />
                                        </div>
                                        <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white border-2 border-white ${
                                           report.reporterScore >= 90 ? 'bg-emerald-500' :
                                           report.reporterScore >= 50 ? 'bg-amber-500' :
                                           'bg-red-500'
                                        }`}>
                                           {report.reporterScore}
                                        </div>
                                     </div>
                                     <div>
                                        <div className="flex items-center gap-2">
                                           <span className="font-bold text-sm text-slate-800">{report.reporterId}</span>
                                           {report.reporterScore >= 90 && (
                                              <span className="bg-emerald-100 text-emerald-700 text-[9px] px-1.5 py-0.5 rounded font-bold flex items-center gap-0.5">
                                                 <BadgeCheck size={10} /> موثوق
                                              </span>
                                           )}
                                           {report.reporterScore < 50 && (
                                              <span className="bg-red-100 text-red-700 text-[9px] px-1.5 py-0.5 rounded font-bold flex items-center gap-0.5">
                                                 <ShieldAlert size={10} /> جديد/مشبوه
                                              </span>
                                           )}
                                        </div>
                                        <span className="text-[10px] text-slate-400">{report.time} • {report.location}</span>
                                     </div>
                                  </div>
                               </div>

                               <div className="pl-3 mb-4">
                                  <span className={`inline-block text-[9px] px-2 py-0.5 rounded-md font-bold mb-1 ${
                                     report.type === 'security' ? 'bg-red-50 text-red-700' :
                                     report.type === 'medical' ? 'bg-blue-50 text-blue-700' :
                                     'bg-slate-100 text-slate-600'
                                  }`}>
                                     {report.type === 'security' ? 'أمني' : report.type === 'medical' ? 'طبي' : 'خدمي'}
                                  </span>
                                  <p className="text-xs font-medium text-slate-700 leading-relaxed">
                                     {report.desc}
                                  </p>
                                </div>

                               <div className="flex gap-2 pl-3 pt-3 border-t border-slate-50">
                                  <button 
                                     onClick={() => handleVerifyReport(report.id, false)}
                                     className="flex-1 py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors flex items-center justify-center gap-1"
                                  >
                                     <ThumbsDown size={14} /> غير دقيق
                                  </button>
                                  <button 
                                     onClick={() => handleBanUser(report.id)}
                                     className="px-3 py-2 bg-red-50 text-red-700 rounded-lg text-xs font-bold hover:bg-red-100 transition-colors flex items-center justify-center gap-1"
                                     title="حظر المستخدم (إزعاج متعمد)"
                                  >
                                     <UserMinus size={14} /> حظر
                                  </button>
                                  <button 
                                     onClick={() => handleVerifyReport(report.id, true)}
                                     className="flex-1 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold hover:bg-emerald-100 transition-colors flex items-center justify-center gap-1"
                                  >
                                     <ThumbsUp size={14} /> صحيح
                                  </button>
                               </div>
                            </div>
                         ))
                      )}
                   </div>
                </div>
             )}
          </div>
        )}

      </div>
    </div>
  );
};

export default AtabaServices;