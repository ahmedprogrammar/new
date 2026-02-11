import React, { useState } from 'react';
import { Search, Play, Book, ChevronLeft, Type, Moon, Sun, X, Volume2 } from 'lucide-react';
import { Ritual } from '../types';

const ZIYARAT_ASHURA_TEXT = `
اَلسَّلامُ عَلَيْكَ يا اَبا عَبْدِاللهِ، اَلسَّلامُ عَلَيْكَ يَا بْنَ رَسُولِ اللهِ، (اَلسَّلامُ عَلَيْكَ يَا بْنَ اَميرِ الْمُؤْمِنينَ وَابْنَ سَيِّدِ الْوَصِيّينَ)، اَلسَّلامُ عَلَيْكَ يَا بْنَ فاطِمَةَ سَيِّدَةِ نِساءِ الْعالَمينَ، اَلسَّلامُ عَلَيْكَ يا ثارَ اللهِ وَابْنَ ثارِهِ وَالْوِتْرَ الْمَوْتُورَ، اَلسَّلامُ عَلَيْكَ وَعَلَى الْاَرْواحِ الَّتي حَلَّتْ بِفِنائِكَ عَلَيْكُمْ مِنّي جَميعاً سَلامُ اللهِ اَبَداً ما بَقيتُ وَبَقِيَ اللَّيْلُ وَالنَّهارُ.

يا اَبا عَبْدِاللهِ لَقَدْ عَظُمَتِ الرَّزِيَّةُ وَجَلَّتْ وَعَظُمَتِ الْمُصيبَةُ بِكَ عَلَيْنا وَعَلى جَميعِ اَهْلِ الْاِسْلامِ وَجَلَّتْ وَعَظُمَتْ مُصيبَتُكَ فِي السَّماواتِ عَلى جَميعِ اَهْلِ السَّماواتِ، فَلَعَنَ اللهُ اُمَّةً اَسَّسَتْ اَساسَ الظُّلْمِ وَالْجَوْرِ عَلَيْكُمْ اَهْلَ الْبَيْتِ، وَلَعَنَ اللهُ اُمَّةً دَفَعَتْكُمْ عَنْ مَقامِكُمْ وَاَزالَتْكُمْ عَنْ مَراتِبِكُمُ الَّتي رَتَّبَكُمُ اللهُ فيها، وَلَعَنَ اللهُ اُمَّةً قَتَلَتْكُمْ وَلَعَنَ اللهُ الْمُمَهِّدينَ لَهُمْ بِالتَّمْكينِ مِنْ قِتالِكُمْ، بَرِئْتُ اِلَى اللهِ وَاِلَيْكُمْ مِنْهُمْ وَمِنْ اَشْياعِهِمْ وَاَتْباعِهِمْ وَاَوْلِيائِهِم.

يا اَبا عَبْدِاللهِ اِنّي سِلْمٌ لِمَنْ سالَمَكُمْ وَحَرْبٌ لِمَنْ حارَبَكُمْ اِلى يَوْمِ الْقِيامَةِ، وَلَعَنَ اللهُ آلَ زِياد وَآلَ مَرْوانَ، وَلَعَنَ اللهُ بَني اُمَيَّةَ قاطِبَةً، وَلَعَنَ اللهُ ابْنَ مَرْجانَةَ، وَلَعَنَ اللهُ عُمَرَ بْنَ سَعْد، وَلَعَنَ اللهُ شِمْراً، وَلَعَنَ اللهُ اُمَّةً اَسْرَجَتْ وَاَلْجَمَتْ وَتَنَقَّبَتْ لِقِتالِكَ، بِاَبي اَنْتَ وَاُمّي لَقَدْ عَظُمَ مُصابي بِكَ فَاَسْأَلُ اللهَ الَّذي اَكْرَمَ مَقامَكَ وَاَكْرَمَني بِكَ اَنْ يَرْزُقَني طَلَبَ ثارِكَ مَعَ اِمام مَنْصُور مِنْ اَهْلِ بَيْتِ مُحَمَّد صَلَّى اللهُ عَلَيْهِ وَآلِهِ.
`;

const ritualsData: Ritual[] = [
  { 
    id: 1, 
    title: 'زيارة عاشوراء', 
    category: 'زيارات', 
    duration: '12 دقيقة',
    content: ZIYARAT_ASHURA_TEXT
  },
  { 
    id: 2, 
    title: 'دعاء كميل', 
    category: 'أدعية', 
    duration: '25 دقيقة',
    content: 'نص دعاء كميل بن زياد (مختصر للعرض)... اللهم إني أسألك برحمتك التي وسعت كل شيء...' 
  },
  { id: 3, title: 'زيارة وارث', category: 'زيارات', duration: '8 دقائق', content: 'السَّلامُ عَلَيْكَ يا وارِثَ آدَمَ صَفْوَةِ اللهِ...' },
  { id: 4, title: 'دعاء الندبة', category: 'أدعية', duration: '30 دقيقة', content: 'اَلْحَمْدُ للهِ رَبِّ الْعالَمينَ وَصَلَّى اللهُ عَلى سَيِّدِنا مُحَمَّد نَبِيِّهِ وَآلِهِ وَسَلَّمَ تَسْليماً...' },
  { id: 5, title: 'زيارة أمين الله', category: 'زيارات', duration: '5 دقائق', content: 'السَّلامُ عَلَيْكَ يا اَمينَ اللهِ في اَرْضِهِ وَحُجَّتَهُ عَلى عِبادِهِ...' },
];

const Rituals: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRitual, setSelectedRitual] = useState<Ritual | null>(null);
  const [fontSize, setFontSize] = useState(18);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const filtered = ritualsData.filter(r => r.title.includes(searchTerm));

  if (selectedRitual) {
    return (
      <div className={`fixed inset-0 z-50 flex flex-col ${isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-[#fdfbf7] text-slate-900'}`}>
        {/* Reader Header */}
        <div className={`p-4 shadow-sm flex items-center justify-between ${isDarkMode ? 'bg-slate-800 border-b border-slate-700' : 'bg-white border-b border-amber-100'}`}>
           <button onClick={() => setSelectedRitual(null)} className="p-2 rounded-full hover:bg-black/5">
             <ChevronLeft size={24} />
           </button>
           <div className="text-center">
             <h3 className="font-bold font-amiri text-lg">{selectedRitual.title}</h3>
             <p className="text-[10px] opacity-60">{selectedRitual.category}</p>
           </div>
           <button className="p-2 rounded-full hover:bg-black/5 text-emerald-600">
             <Volume2 size={24} />
           </button>
        </div>

        {/* Controls */}
        <div className={`px-4 py-2 flex justify-center gap-6 border-b ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-amber-100 bg-[#fdfbf7]'}`}>
          <button onClick={() => setFontSize(Math.max(14, fontSize - 2))} className="p-2 opacity-60 hover:opacity-100"><Type size={14} /></button>
          <button onClick={() => setFontSize(Math.min(32, fontSize + 2))} className="p-2 opacity-60 hover:opacity-100"><Type size={22} /></button>
          <div className="w-px h-6 bg-current opacity-20 my-auto"></div>
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 opacity-60 hover:opacity-100">
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div 
            className={`max-w-2xl mx-auto leading-loose text-justify font-amiri ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
            style={{ fontSize: `${fontSize}px`, lineHeight: '2.2' }}
          >
            {selectedRitual.content || "عذراً، النص قيد التدقيق وسيتم إضافته قريباً."}
          </div>
          <div className="h-20"></div>
        </div>

        {/* Bottom Play Bar (Mock) */}
        <div className={`p-4 border-t flex items-center gap-4 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-amber-100'}`}>
           <button className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg hover:bg-emerald-700 shrink-0">
             <Play size={20} fill="currentColor" className="ml-1" />
           </button>
           <div className="flex-1">
             <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
               <div className="h-full w-1/3 bg-emerald-500 rounded-full"></div>
             </div>
             <div className="flex justify-between text-[10px] mt-1 opacity-60">
               <span>04:20</span>
               <span>{selectedRitual.duration}</span>
             </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="relative">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input
          type="text"
          placeholder="ابحث عن زيارة أو دعاء..."
          className="w-full pr-10 pl-4 py-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['الكل', 'زيارات', 'أدعية', 'مناجاة', 'أعمال اليوم'].map((cat, idx) => (
          <button key={idx} className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${idx === 0 ? 'bg-emerald-700 text-white shadow-md shadow-emerald-200' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-3">
        {filtered.map((item) => (
          <button 
            key={item.id} 
            onClick={() => setSelectedRitual(item)}
            className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group hover:border-emerald-200 hover:shadow-md transition-all text-right"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-700 shrink-0 group-hover:scale-110 transition-transform">
                <Book size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">{item.title}</h4>
                <p className="text-xs text-slate-500 mt-1">{item.category} • {item.duration}</p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
               <ChevronLeft size={18} />
            </div>
          </button>
        ))}
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex gap-4">
        <span className="text-2xl shrink-0">💡</span>
        <p className="text-sm text-amber-900 leading-relaxed font-medium">
          <b>نصيحة الزائر:</b> الصلاة خلف المقام مستحبة، ولكن يفضل إفساح المجال للآخرين عند الزحام الشديد لضمان انسيابية الحركة للجميع.
        </p>
      </div>
    </div>
  );
};

export default Rituals;