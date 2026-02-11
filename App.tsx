import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Rituals from './components/Rituals';
import ChatAssistant from './components/ChatAssistant';
import ServicesMap from './components/ServicesMap';
import Favorites from './components/Favorites';
import AtabaServices from './components/AtabaServices';
import { VisitorProfile, Language } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [visitorType, setVisitorType] = useState<VisitorProfile>('general');
  const [millionMode, setMillionMode] = useState(false);
  const [language, setLanguage] = useState<Language>('ar');

  // Handle RTL/LTR based on language
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'en' ? 'ltr' : 'rtl';
  }, [language]);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Dashboard 
                  visitorType={visitorType} 
                  setVisitorType={setVisitorType} 
                  millionMode={millionMode} 
                  setMillionMode={setMillionMode} 
                  setActiveTab={setActiveTab} 
                  language={language}
               />;
      case 'map':
        return <ServicesMap visitorType={visitorType} />;
      case 'services':
        return <AtabaServices visitorType={visitorType} millionMode={millionMode} language={language} />;
      case 'favorites':
        return <Favorites />;
      case 'rituals':
        return <Rituals />;
      case 'chat':
        return <ChatAssistant />;
      default:
        return <Dashboard 
                  visitorType={visitorType} 
                  setVisitorType={setVisitorType} 
                  millionMode={millionMode} 
                  setMillionMode={setMillionMode} 
                  setActiveTab={setActiveTab} 
                  language={language}
               />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      millionMode={millionMode}
      language={language}
      setLanguage={setLanguage}
    >
      <div className="max-w-2xl mx-auto">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;