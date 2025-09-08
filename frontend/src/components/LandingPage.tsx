import React from 'react';
import { Shield, Map, Smartphone, Users, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';
import LanguageSelector from './common/LanguageSelector';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const { isDark, toggleTheme } = useTheme();
  const { language } = useApp();

  const translations = {
    en: {
      title: 'Smart Tourist Safety Monitoring & Incident Response System',
      tagline: 'Blockchain ID • AI Safety • Geo-Fencing • Real-time Response',
      description:
        'Advanced tourism safety system leveraging blockchain technology, AI-powered monitoring, and real-time emergency response to ensure tourist safety and security.',
      loginAs: 'Login as',
      authority: 'Tourism Authority',
      police: 'Police Department',
      doctor: 'Emergency Medical',
      tourist: 'Tourist',
      features: {
        blockchain: 'Blockchain Security',
        geofencing: 'Smart Geo-Fencing',
        monitoring: '24/7 AI Monitoring',
        response: 'Real-time Response',
      },
    },
    hi: {
      title: 'स्मार्ट पर्यटक सुरक्षा निगरानी और घटना प्रतिक्रिया प्रणाली',
      tagline: 'ब्लॉकचेन आईडी • एआई सुरक्षा • जियो-फेंसिंग • वास्तविक समय प्रतिक्रिया',
      description: 'उन्नत पर्यटन सुरक्षा प्रणाली जो ब्लॉकचेन तकनीक, एआई-संचालित निगरानी और वास्तविक समय आपातकालीन प्रतिक्रिया का उपयोग करती है।',
      loginAs: 'लॉगिन करें',
      authority: 'पर्यटन प्राधिकरण',
      police: 'पुलिस विभाग',
      doctor: 'आपातकालीन चिकित्सा',
      tourist: 'पर्यटक',
    },
    es: {
      title: 'Sistema Inteligente de Monitoreo de Seguridad Turística',
      tagline: 'ID Blockchain • Seguridad IA • Geo-Cercado • Respuesta en Tiempo Real',
      description:
        'Sistema avanzado de seguridad turística que aprovecha la tecnología blockchain, monitoreo impulsado por IA y respuesta de emergencia en tiempo real.',
      loginAs: 'Iniciar sesión como',
      authority: 'Autoridad Turística',
      police: 'Departamento de Policía',
      doctor: 'Médico de Emergencias',
      tourist: 'Turista',
    },
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const roleCards = [
    /*{
      role: 'authority',
      title: t.authority,
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700',
      page: 'authority-login',
    },*/
    {
      role: 'police',
      title: t.police,
      icon: Shield,
      color: 'from-red-500 to-red-600',
      hoverColor: 'hover:from-red-600 hover:to-red-700',
      page: 'police-login',
    },
    {
      role: 'doctor',
      title: t.doctor,
      icon: Users,
      color: 'from-green-500 to-green-600',
      hoverColor: 'hover:from-green-600 hover:to-green-700',
      page: 'doctor-login',
    },
    /*{
      role: 'tourist',
      title: t.tourist,
      icon: Smartphone,
      color: 'from-yellow-500 to-yellow-600',
      hoverColor: 'hover:from-yellow-600 hover:to-yellow-700',
      page: 'tourist-login',
    },*/
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div
          className="absolute inset-0 bg-[url('https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg')] bg-cover bg-center opacity-20"
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-blue-900/40 to-black/60"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center p-6">
        <div className="flex items-center space-x-2">
          <Shield className="h-8 w-8 text-blue-400" />
          <span className="text-xl font-bold text-white">SafeTourism</span>
        </div>

        <div className="flex items-center space-x-4">
          <LanguageSelector />
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors duration-200"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-slate-300" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-120px)] px-6">
        <div className="text-center mb-12 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">{t.title}</h1>
          <p className="text-xl md:text-2xl text-blue-200 mb-8 font-medium">{t.tagline}</p>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">{t.description}</p>
        </div>

        {/* Feature Icons */}
        <div className="flex justify-center mb-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 justify-items-center max-w-4xl w-full">
            {[
              { icon: Shield, label: t.features?.blockchain || 'Blockchain Security' },
              { icon: Map, label: t.features?.geofencing || 'Smart Geo-Fencing' },
              { icon: Users, label: t.features?.monitoring || '24/7 AI Monitoring' },
              { icon: Smartphone, label: t.features?.response || 'Real-time Response' },
            ].map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center space-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-4 rounded-full bg-white/10 backdrop-blur-sm">
                  <feature.icon className="h-8 w-8 text-blue-300" />
                </div>
                <span className="text-sm text-slate-300 text-center">{feature.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Role Cards */}
        <div className="w-full max-w-5xl">
          <h2 className="text-2xl font-bold text-white text-center mb-8">{t.loginAs}</h2>
          <div className="flex justify-center w-full">
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 justify-items-center"
              style={{ maxWidth: '640px', width: '100%' }}
            >
              {roleCards.map((card, index) => (
                <button
                  key={card.role}
                  onClick={() => onNavigate(card.page)}
                  className={`group relative p-8 rounded-2xl bg-gradient-to-br ${card.color} ${
                    card.hoverColor
                  } shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 animate-fade-in-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  aria-label={`Login as ${card.title}`}
                >
                  <div className="absolute inset-0 rounded-2xl bg-white/10 group-hover:bg-white/20 transition-colors duration-300"></div>
                  <div className="relative text-center">
                    <card.icon className="h-12 w-12 text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                    <div className="w-12 h-1 bg-white/50 mx-auto rounded-full group-hover:w-16 transition-all duration-300"></div>
                  </div>

                  {/* Glow effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/0 to-white/0 group-hover:from-white/10 group-hover:to-transparent transition-all duration-300"></div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 text-slate-400">
        <p>&copy; 2025 Smart Tourist Safety System. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
