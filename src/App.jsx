import React, { useState, useEffect, useRef } from 'react';
import { 
  Compass, 
  Sunrise, 
  Calendar, 
  BookOpen, 
  MessageCircle, 
  Settings, 
  Download, 
  Send, 
  Sparkles, 
  RefreshCw,
  HelpCircle,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

// Utils imports
import { 
  generateAstrologicalProfile, 
  CITIES,
  RASHIS
} from './utils/astrologyEngine';

import { 
  generateLocalReport 
} from './utils/astrologyData';

import { 
  generateHoroscope, 
  generateYearlyForecast, 
  generatePanchangAnalysis, 
  generateJathakSection, 
  callAstroChat 
} from './utils/geminiApi';

import { 
  downloadPanchangPdf, 
  downloadYearlyForecastPdf, 
  downloadJathakPdf 
} from './utils/pdfGenerator';

// Component imports
import KundaliChart from './components/KundaliChart';
import SettingsModal from './components/SettingsModal';
import AuthScreen from './components/AuthScreen';

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState('horoscope');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Authentication state
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ASTRO_ACTIVE_USER');
    return saved ? JSON.parse(saved) : null;
  });

  // Settings state
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('VITE_GEMINI_API_KEY') || '');
  const [chartStyle, setChartStyle] = useState(() => localStorage.getItem('ASTRO_CHART_STYLE') || 'North');

  // Input states
  const [formData, setFormData] = useState({
    name: 'Prashanth',
    date: '1995-06-15',
    time: '08:30',
    place: 'New Delhi, India',
    rashiInput: 'Mithuna (Gemini)',
    timePeriod: 'daily', // for horoscope
    forecastType: 'Birthday' // for yearly
  });

  // Calculated profile state
  const [profile, setProfile] = useState(null);

  // Content Generation states
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationSteps, setGenerationSteps] = useState([]);
  
  // Results states
  const [horoscopeResult, setHoroscopeResult] = useState('');
  const [forecastResult, setForecastResult] = useState('');
  const [panchangSynthesis, setPanchangSynthesis] = useState('');
  const [jathakSectionTexts, setJathakSectionTexts] = useState({});
  const [hasGeneratedJathak, setHasGeneratedJathak] = useState(false);

  // Chat states
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const chatEndRef = useRef(null);

  // Save settings to localStorage
  const handleSaveApiKey = (key) => {
    setApiKey(key);
    localStorage.setItem('VITE_GEMINI_API_KEY', key);
  };

  const handleSaveChartStyle = (style) => {
    setChartStyle(style);
    localStorage.setItem('ASTRO_CHART_STYLE', style);
  };

  // Run initial calculations on load
  useEffect(() => {
    if (user) {
      const userForm = {
        name: user.name,
        date: user.date,
        time: user.time,
        place: user.place,
        rashiInput: user.rashiInput,
        timePeriod: 'daily',
        forecastType: 'Birthday'
      };
      setFormData(userForm);
      calculateProfile(null, userForm);
    }
  }, [user]);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleAuthSuccess = (sessionUser) => {
    setUser(sessionUser);
    localStorage.setItem('ASTRO_ACTIVE_USER', JSON.stringify(sessionUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ASTRO_ACTIVE_USER');
    setProfile(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      // If city changes, make sure we use correct coordinates/rashi eventually
      return updated;
    });
  };

  // Run Astrology calculations
  const calculateProfile = (e, dataToUse = null) => {
    if (e) e.preventDefault();
    const sourceData = dataToUse || formData;
    try {
      const calculated = generateAstrologicalProfile(sourceData);
      // Run local report mapping as fallback
      const localReport = generateLocalReport(calculated);
      calculated.localReport = localReport;
      
      setProfile(calculated);
      
      // Reset generated data when inputs change
      setHoroscopeResult('');
      setForecastResult('');
      setPanchangSynthesis('');
      setJathakSectionTexts({});
      setHasGeneratedJathak(false);
      
      // Initialize Chatbot with welcome message
      setChatMessages([
        { 
          sender: 'ai', 
          text: `Namaste ${sourceData.name}! 🙏 I am Jyothirmay AI, your Vedic Astrology consultant. I have analyzed your birth coordinates (Lagna: ${calculated.astroDetails.Lagna.rashi}, Moon Sign: ${calculated.astroDetails.Mo.rashi} in Nakshatra ${calculated.astroDetails.Mo.nakshatra}). Ask me any questions about your houses, career, relationships, dashas, or spiritual remedies!` 
        }
      ]);
    } catch (err) {
      alert(`Calculation Error: ${err.message}`);
    }
  };

  // Generate Daily/Weekly Horoscope
  const triggerHoroscopeGen = async () => {
    if (!profile) return;
    setIsGenerating(true);
    setGenerationSteps([
      { label: 'Reading Moon Rashi coordinates...', status: 'active' },
      { label: 'Synthesizing planetary transits...', status: 'pending' },
      { label: 'Drafting predictions...', status: 'pending' }
    ]);

    try {
      // Step 1
      await new Promise(r => setTimeout(r, 600));
      setGenerationSteps(steps => {
        const copy = [...steps];
        copy[0].status = 'done';
        copy[1].status = 'active';
        return copy;
      });

      // Step 2
      await new Promise(r => setTimeout(r, 600));
      setGenerationSteps(steps => {
        const copy = [...steps];
        copy[1].status = 'done';
        copy[2].status = 'active';
        return copy;
      });

      if (apiKey) {
        const rashiShort = profile.astroDetails.Mo.rashi.split(" ")[0];
        const text = await generateHoroscope(formData.name, rashiShort, formData.timePeriod, apiKey);
        setHoroscopeResult(text);
      } else {
        // Fallback local horoscope
        await new Promise(r => setTimeout(r, 500));
        const currentDasha = profile.dashaTimeline[0].planet;
        const text = `The transit of the Moon through your birth sign of ${profile.astroDetails.Mo.rashi} aligns with the ongoing Maha Dasha of ${currentDasha}. This configuration brings an active current of mental focus and minor changes to your domestic environment. You are advised to direct your energy toward productive planning and creative writing today.\n\nIn terms of relationships and career, the aspect of Jupiter provides a protective shield, resolving minor debates. Maintain a vegetarian diet and offer water to the Sun in the morning to stabilize your emotional vibrations.`;
        setHoroscopeResult(text);
      }

      setGenerationSteps(steps => {
        const copy = [...steps];
        copy[2].status = 'done';
        return copy;
      });
    } catch (err) {
      alert(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  // Generate Yearly Forecast
  const triggerYearlyGen = async () => {
    if (!profile) return;
    setIsGenerating(true);
    setGenerationSteps([
      { label: 'Calculating Varshaphal solar return...', status: 'active' },
      { label: 'Analyzing Jupiter & Saturn transits...', status: 'pending' },
      { label: 'Writing quarterly breakdown...', status: 'pending' }
    ]);

    try {
      await new Promise(r => setTimeout(r, 800));
      setGenerationSteps(steps => {
        const copy = [...steps];
        copy[0].status = 'done';
        copy[1].status = 'active';
        return copy;
      });

      await new Promise(r => setTimeout(r, 800));
      setGenerationSteps(steps => {
        const copy = [...steps];
        copy[1].status = 'done';
        copy[2].status = 'active';
        return copy;
      });

      let text = '';
      if (apiKey) {
        const rashiShort = profile.astroDetails.Mo.rashi.split(" ")[0];
        text = await generateYearlyForecast(formData.name, formData.forecastType, formData.date, rashiShort, apiKey);
      } else {
        await new Promise(r => setTimeout(r, 800));
        text = `## Year Overview & Key Themes
The year ahead holds a significant evolutionary vibration. The transit of Jupiter through your 9th house of fortune activates high wisdom, spiritual travel, and success in educational endeavors. Saturn's transit continues to demand dedication, calling for a structured approach in your professional routines.

## Quarterly Breakdowns
- **Quarter 1 (Jan - Mar)**: High focus on building career stability. Avoid unnecessary expenditures and focus on health routines.
- **Quarter 2 (Apr - Jun)**: Auspicious travels are indicated. Favorable period for investments and expanding your knowledge base.
- **Quarter 3 (Jul - Sep)**: Relationship matters take center stage. Wise communications will resolve minor family debates.
- **Quarter 4 (Oct - Dec)**: Favorable period for career elevation, rewards, and material gains. Your aspirations find clear channels of execution.

## Major Transit Influences
* Jupiter: Promotes spiritual alignment and family happiness.
* Saturn: Inspires discipline and long-term security.
* Rahu/Ketu: Motivates out-of-box thinking but counsels caution against hasty partnerships.

## Recommendations & Remedies
To maximize positive planetary energies, wear light yellow on Thursdays, practice meditation daily, and chant the Maha Mrityunjaya mantra 11 times in the morning.`;
      }

      setForecastResult(text);
      setGenerationSteps(steps => {
        const copy = [...steps];
        copy[2].status = 'done';
        return copy;
      });
    } catch (err) {
      alert(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  // Generate Panchang Synthesis
  const triggerPanchangGen = async () => {
    if (!profile) return;
    setIsGenerating(true);
    setGenerationSteps([
      { label: 'Drawing astronomical Panchang angles...', status: 'active' },
      { label: 'Evaluating planetary hours (Hora)...', status: 'pending' },
      { label: 'Writing spiritual guidelines...', status: 'pending' }
    ]);

    try {
      await new Promise(r => setTimeout(r, 700));
      setGenerationSteps(steps => {
        const copy = [...steps];
        copy[0].status = 'done';
        copy[1].status = 'active';
        return copy;
      });

      await new Promise(r => setTimeout(r, 700));
      setGenerationSteps(steps => {
        const copy = [...steps];
        copy[1].status = 'done';
        copy[2].status = 'active';
        return copy;
      });

      let text = '';
      if (apiKey) {
        text = await generatePanchangAnalysis(formData.name, profile.panchang, profile.astroDetails, apiKey);
      } else {
        await new Promise(r => setTimeout(r, 500));
        text = `Today's cosmic signature is governed by the Tithi of ${profile.panchang.tithi} in the Nakshatra of ${profile.panchang.nakshatra}. The day holds a gentle, creative energy suitable for organizing, writing, and entering new studies. Under the influence of ${profile.panchang.yoga} Yoga, collaborations are favored. 

Auspicious Timings:
- The Abhijit Muhurtha (${profile.panchang.abhijitMuhurtha}) is highly auspicious for beginning new tasks or signing documents.

Inauspicious Timings:
- Navigate critical financial activities with caution during Rahu Kalam (${profile.panchang.rahuKalam}).

Spiritual Advice:
- Chant the planetary mantra corresponding to your Moon Nakshatra ruler to align your thoughts with the cosmic flow. Focus on breathing exercises (Pranayama) during sunrise.`;
      }

      setPanchangSynthesis(text);
      setGenerationSteps(steps => {
        const copy = [...steps];
        copy[2].status = 'done';
        return copy;
      });
    } catch (err) {
      alert(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  // Generate the 25-Page Jathak PDF
  const triggerJathakCompilation = async () => {
    if (!profile) return;
    setIsGenerating(true);
    
    // We define the loading steps for the 25-page report compilation
    setGenerationSteps([
      { label: 'Calculating planetary degrees & sidereal signs...', status: 'active' },
      { label: 'Drawing SVG Kundali (D1 & D9 charts)...', status: 'pending' },
      { label: 'Simulating 120-year Dasha timeline...', status: 'pending' },
      { label: 'Generating Bhava analysis (Houses 1-6)...', status: 'pending' },
      { label: 'Generating Bhava analysis (Houses 7-12)...', status: 'pending' },
      { label: 'Analyzing planetary aspect lines & Navamsa D9...', status: 'pending' },
      { label: 'Writing dasha predictions...', status: 'pending' },
      { label: 'Compiling remedy & gemstone blueprints...', status: 'pending' },
      { label: 'Assembling A4 PDF layout (25 pages)...', status: 'pending' }
    ]);

    try {
      const texts = { ...jathakSectionTexts };

      // Helper to wait and advance status
      const advanceStep = async (stepIdx) => {
        await new Promise(r => setTimeout(r, apiKey ? 200 : 400));
        setGenerationSteps(steps => {
          const copy = [...steps];
          copy[stepIdx].status = 'done';
          if (stepIdx < copy.length - 1) {
            copy[stepIdx + 1].status = 'active';
          }
          return copy;
        });
      };

      // Step 0-2 (Astro Calculations)
      await advanceStep(0);
      await advanceStep(1);
      await advanceStep(2);

      // Section 1: Houses 1-6
      if (apiKey && !texts[1]) {
        texts[1] = await generateJathakSection(1, profile, apiKey);
      }
      await advanceStep(3);

      // Section 2: Houses 7-12
      if (apiKey && !texts[2]) {
        texts[2] = await generateJathakSection(2, profile, apiKey);
      }
      await advanceStep(4);

      // Section 3: Conjunctions, aspects, Navamsa
      if (apiKey && !texts[3]) {
        texts[3] = await generateJathakSection(3, profile, apiKey);
      }
      await advanceStep(5);

      // Section 4: Dasha
      if (apiKey && !texts[4]) {
        texts[4] = await generateJathakSection(4, profile, apiKey);
      }
      await advanceStep(6);

      // Section 5: Remedies
      if (apiKey && !texts[5]) {
        texts[5] = await generateJathakSection(5, profile, apiKey);
      }
      await advanceStep(7);

      setJathakSectionTexts(texts);
      setHasGeneratedJathak(true);

      // Step 8: PDF Assembly
      await new Promise(r => setTimeout(r, 600));
      downloadJathakPdf(profile, texts, chartStyle);

      setGenerationSteps(steps => {
        const copy = [...steps];
        copy[8].status = 'done';
        return copy;
      });
    } catch (err) {
      alert(`Jathak Compilation Error: ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  // Send Chat message to AI Astro Consultant
  const handleSendMessage = async (e) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || isSendingMessage || !profile) return;

    const userMsg = { sender: 'user', text: chatInput };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsSendingMessage(true);

    try {
      if (apiKey) {
        const history = [...chatMessages, userMsg];
        const aiResponse = await callAstroChat(history, profile, apiKey);
        setChatMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
      } else {
        // Local mock chat responses
        await new Promise(r => setTimeout(r, 1000));
        let responseText = `Regarding your query: under your ${profile.astroDetails.Lagna.rashi} Lagna, the planets aspecting your house of self play a large role. `;
        const inputLower = userMsg.text.toLowerCase();

        if (inputLower.includes('career') || inputLower.includes('job') || inputLower.includes('money') || inputLower.includes('finance')) {
          responseText += `Your 10th house of career is in the sign of ${RASHIS[(profile.charts.D1.lagnaRashiIndex + 9)%12].name}. Currently, this area is governed by its ruler ${RASHIS[(profile.charts.D1.lagnaRashiIndex + 9)%12].ruler}. Focus on disciplined effort, and wear yellow on Thursdays or offer lentils to charity to expand your financial opportunities.`;
        } else if (inputLower.includes('marriage') || inputLower.includes('relationship') || inputLower.includes('partner') || inputLower.includes('love')) {
          responseText += `Your 7th house of marriage resides in the sign of ${RASHIS[(profile.charts.D1.lagnaRashiIndex + 6)%12].name}. Since the 7th house governs mutual trust, doing remedies for its ruler ${RASHIS[(profile.charts.D1.lagnaRashiIndex + 6)%12].ruler} will bring harmony. Avoid quick debates on Fridays.`;
        } else if (inputLower.includes('remedy') || inputLower.includes('gemstone') || inputLower.includes('stone') || inputLower.includes('mantra')) {
          responseText += `For your profile, wearing a Yellow Sapphire (Pukhraj) or Pearl (Moti) helps calm emotional waves. You should practice chanting "Om Namah Shivaya" or "Om Namo Narayanaya" daily to maintain mental peace.`;
        } else {
          responseText += `As the Moon resides in your Nakshatra of ${profile.astroDetails.Mo.nakshatra}, your emotional currents fluctuate with the lunar phases. Ask me specific questions about your 12 houses or current planetary cycles for deep guidance!`;
        }

        setChatMessages(prev => [...prev, { sender: 'ai', text: responseText }]);
      }
    } catch (err) {
      setChatMessages(prev => [...prev, { sender: 'ai', text: `Error: ${err.message}` }]);
    } finally {
      setIsSendingMessage(false);
    }
  };

  if (!user) {
    return <AuthScreen onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="app-container">
      <div className="stars-bg"></div>

      {/* Loader Modal Overlay */}
      {isGenerating && (
        <div className="loader-overlay">
          <div className="loader-wheel"></div>
          <div style={{ fontFamily: 'var(--font-heading)', color: 'var(--gold-aurum)', fontSize: '20px', marginBottom: '20px', letterSpacing: '2px' }}>
            COSMIC SYNCHRONIZATION ACTIVE
          </div>
          <div className="loader-status-list glass-panel">
            {generationSteps.map((step, idx) => (
              <div key={idx} className={`loader-step ${step.status}`}>
                <div className="loader-dot"></div>
                <span>{step.label}</span>
                {step.status === 'done' && <CheckCircle2 size={14} style={{ marginLeft: 'auto' }} />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiKey={apiKey}
        onSaveKey={handleSaveApiKey}
        chartStyle={chartStyle}
        onSaveChartStyle={handleSaveChartStyle}
      />

      {/* Header section */}
      <header className="app-header">
        <div className="logo-section">
          <Compass className="logo-icon" size={32} />
          <div className="logo-text">
            <h1>JYOTHIRMAY JYOTHISH</h1>
            <p>Premium Vedic Astrology Studio</p>
          </div>
        </div>

        <nav className="nav-tabs">
          <button 
            className={`nav-tab ${activeTab === 'horoscope' ? 'active' : ''}`}
            onClick={() => setActiveTab('horoscope')}
          >
            <Sparkles size={16} /> Horoscope
          </button>
          <button 
            className={`nav-tab ${activeTab === 'yearly' ? 'active' : ''}`}
            onClick={() => setActiveTab('yearly')}
          >
            <Calendar size={16} /> Yearly
          </button>
          <button 
            className={`nav-tab ${activeTab === 'panchang' ? 'active' : ''}`}
            onClick={() => setActiveTab('panchang')}
          >
            <Sunrise size={16} /> Panchang
          </button>
          <button 
            className={`nav-tab ${activeTab === 'jathak' ? 'active' : ''}`}
            onClick={() => setActiveTab('jathak')}
          >
            <BookOpen size={16} /> Jathak (25-Pages)
          </button>
          <button 
            className={`nav-tab ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <MessageCircle size={16} /> AI Chat
          </button>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ fontSize: '13px', color: '#a3a7c0', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', borderRight: '1px solid var(--glass-border)', paddingRight: '15px' }}>
            <span style={{ fontWeight: '600', color: 'var(--gold-aurum)' }}>{user.name}</span>
            <button 
              onClick={handleLogout} 
              style={{ background: 'none', border: 'none', color: '#eb5757', cursor: 'pointer', fontSize: '11px', padding: 0, fontWeight: 'bold', marginTop: '2px' }}
            >
              Log Out
            </button>
          </div>
          <button className="settings-btn" onClick={() => setIsSettingsOpen(true)}>
            <Settings size={18} />
          </button>
        </div>
      </header>

      {/* Main split-screen layout */}
      <div className="layout-split">
        
        {/* Left Side: Setup Form & Coordinate Details */}
        <aside className="glass-panel" style={{ height: 'fit-content' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--gold-aurum)', fontSize: '18px', marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
            BIRTH CHART INPUTS
          </h2>
          
          <form onSubmit={calculateProfile}>
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                name="name" 
                className="input-field" 
                value={formData.name} 
                onChange={handleInputChange} 
                required 
              />
            </div>

            <div className="input-row">
              <div className="form-group">
                <label>Date of Birth</label>
                <input 
                  type="date" 
                  name="date" 
                  className="input-field" 
                  value={formData.date} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>

              <div className="form-group">
                <label>Time of Birth</label>
                <input 
                  type="time" 
                  name="time" 
                  className="input-field" 
                  value={formData.time} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <label>Reference City</label>
              <select 
                name="place" 
                className="input-field" 
                value={formData.place} 
                onChange={handleInputChange}
              >
                {CITIES.map((c, i) => (
                  <option key={i} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Moon Rashi Input</label>
              <select 
                name="rashiInput" 
                className="input-field" 
                value={formData.rashiInput} 
                onChange={handleInputChange}
              >
                {RASHIS.map((r, i) => (
                  <option key={i} value={r.name}>{r.name}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="cosmic-btn" style={{ width: '100%', marginTop: '10px' }}>
              <RefreshCw size={16} /> RECALCULATE CHART
            </button>
          </form>

          {profile && (
            <div style={{ marginTop: '25px', textAlign: 'left', borderTop: '1px solid var(--glass-border)', paddingTop: '15px' }}>
              <h4 style={{ fontSize: '11px', color: 'var(--gold-aurum)', margin: '0 0 10px 0', textTransform: 'uppercase', letterSpacing: '1px' }}>
                CALCULATED COORDINATES
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: '#a3a7c0' }}>
                <div><strong>Lagna:</strong> {profile.astroDetails.Lagna.rashi} ({profile.astroDetails.Lagna.degree.toFixed(2)}°)</div>
                <div><strong>Moon Nakshatra:</strong> {profile.astroDetails.Mo.nakshatra} (Pada {profile.astroDetails.Mo.pada})</div>
                <div><strong>Ayanamsa:</strong> {profile.ayanamsa.toFixed(4)}° (Lahiri)</div>
                <div><strong>Julian Date:</strong> {profile.jd.toFixed(4)}</div>
              </div>
            </div>
          )}
        </aside>

        {/* Right Side: Tab Contents */}
        <main style={{ minWidth: 0 }}>
          
          {/* TAB 1: HOROSCOPE */}
          {activeTab === 'horoscope' && profile && (
            <section className="glass-panel" style={{ textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--gold-aurum)', margin: 0 }}>
                  Personal Horoscope
                </h2>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <select 
                    name="timePeriod" 
                    className="input-field" 
                    style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '15px' }}
                    value={formData.timePeriod}
                    onChange={handleInputChange}
                  >
                    <option value="daily">Daily Horoscope</option>
                    <option value="weekly">Weekly Horoscope</option>
                  </select>
                  <button className="cosmic-btn" style={{ padding: '8px 16px', fontSize: '12px' }} onClick={triggerHoroscopeGen}>
                    Generate Prediction
                  </button>
                </div>
              </div>

              {!apiKey && (
                <div style={{ display: 'flex', gap: '8px', background: 'rgba(223, 183, 108, 0.1)', padding: '10px 15px', borderRadius: '8px', border: '1px solid var(--gold-aurum)', fontSize: '13px', color: 'var(--gold-aurum)', marginBottom: '15px' }}>
                  <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>No API key loaded. Showing premium local templates. Load a Gemini API key in Settings for fully customized AI predictions.</span>
                </div>
              )}

              {horoscopeResult ? (
                <div className="horoscope-box">
                  <h3>{formData.timePeriod === 'daily' ? 'Daily' : 'Weekly'} Prediction for {formData.name}</h3>
                  {horoscopeResult.split('\n\n').map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 0', color: '#a3a7c0' }}>
                  <Sparkles size={48} style={{ opacity: 0.15, marginBottom: '15px' }} />
                  <p>Click "Generate Prediction" to read your astrological horoscope forecast.</p>
                </div>
              )}

              {/* Display visual charts in horoscope tab for quick view */}
              <div className="charts-toggle-container" style={{ marginTop: '30px', borderTop: '1px solid var(--glass-border)', paddingTop: '20px' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--gold-aurum)', fontSize: '15px', margin: 0 }}>
                  Birth Charts (Kundali Maps)
                </h3>
              </div>
              
              <div className="charts-row">
                <KundaliChart 
                  style={chartStyle}
                  lagnaRashiIndex={profile.charts.D1.lagnaRagnaIndex || profile.charts.D1.lagnaRashiIndex}
                  houses={profile.charts.D1.houses}
                  planetRashi={profile.charts.D1.planetRashi}
                  title="D1 Rasi Kundali"
                />
                <KundaliChart 
                  style={chartStyle}
                  lagnaRashiIndex={profile.charts.D9.lagnaRashiIndex}
                  houses={profile.charts.D9.houses}
                  planetRashi={profile.charts.D9.planetRashi}
                  title="D9 Navamsa Chart"
                />
              </div>
            </section>
          )}

          {/* TAB 2: YEARLY FORECAST */}
          {activeTab === 'yearly' && profile && (
            <section className="glass-panel" style={{ textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--gold-aurum)', margin: 0 }}>
                  Yearly Forecast (Varshaphal)
                </h2>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <select 
                    name="forecastType" 
                    className="input-field" 
                    style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '15px' }}
                    value={formData.forecastType}
                    onChange={handleInputChange}
                  >
                    <option value="Birthday">Birthday Return</option>
                    <option value="Anniversary">Anniversary Return</option>
                  </select>
                  <button className="cosmic-btn" style={{ padding: '8px 16px', fontSize: '12px' }} onClick={triggerYearlyGen}>
                    Generate Forecast
                  </button>
                </div>
              </div>

              {forecastResult ? (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '15px' }}>
                    <button 
                      className="cosmic-btn" 
                      style={{ padding: '6px 14px', fontSize: '11px', background: 'transparent', border: '1px solid var(--gold-aurum)', color: 'var(--gold-aurum)' }}
                      onClick={() => downloadYearlyForecastPdf(profile, forecastResult, formData.forecastType)}
                    >
                      <Download size={14} /> Download Yearly PDF (2-3 Pages)
                    </button>
                  </div>
                  <div className="horoscope-box" style={{ whiteSpace: 'pre-line' }}>
                    {forecastResult}
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '60px 0', color: '#a3a7c0' }}>
                  <Calendar size={48} style={{ opacity: 0.15, marginBottom: '15px' }} />
                  <p>Generate a detailed yearly forecast covering quarters, transit planetary nodes, and remedies.</p>
                </div>
              )}
            </section>
          )}

          {/* TAB 3: PANCHANG */}
          {activeTab === 'panchang' && profile && (
            <section className="glass-panel" style={{ textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--gold-aurum)', margin: 0 }}>
                  Detailed Vedic Panchang
                </h2>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="cosmic-btn" style={{ padding: '8px 16px', fontSize: '12px' }} onClick={triggerPanchangGen}>
                    Synthesize Daily Guidance
                  </button>
                  {panchangSynthesis && (
                    <button 
                      className="cosmic-btn" 
                      style={{ padding: '8px 16px', fontSize: '12px', background: 'transparent', border: '1px solid var(--gold-aurum)', color: 'var(--gold-aurum)' }}
                      onClick={() => downloadPanchangPdf(profile, panchangSynthesis)}
                    >
                      <Download size={14} /> Download PDF
                    </button>
                  )}
                </div>
              </div>

              <div className="panchang-grid">
                <div className="panchang-item">
                  <h4>Tithi (Lunar Day)</h4>
                  <p>{profile.panchang.tithi} ({profile.panchang.tithiPercentage}% complete)</p>
                </div>
                <div className="panchang-item">
                  <h4>Nakshatra</h4>
                  <p>{profile.panchang.nakshatra}</p>
                </div>
                <div className="panchang-item">
                  <h4>Vara (Weekday)</h4>
                  <p>{profile.panchang.vara}</p>
                </div>
                <div className="panchang-item">
                  <h4>Yoga</h4>
                  <p>{profile.panchang.yoga}</p>
                </div>
                <div className="panchang-item">
                  <h4>Karana</h4>
                  <p>{profile.panchang.karana}</p>
                </div>
                <div className="panchang-item">
                  <h4>Sunrise / Sunset</h4>
                  <p>{profile.panchang.sunrise} / {profile.panchang.sunset}</p>
                </div>
                <div className="panchang-item">
                  <h4>Rahu Kalam</h4>
                  <p>{profile.panchang.rahuKalam}</p>
                </div>
                <div className="panchang-item">
                  <h4>Yamagandam</h4>
                  <p>{profile.panchang.yamagandam}</p>
                </div>
                <div className="panchang-item">
                  <h4>Gulika Kalam</h4>
                  <p>{profile.panchang.gulikaKalam}</p>
                </div>
                <div className="panchang-item">
                  <h4>Abhijit Muhurtha</h4>
                  <p>{profile.panchang.abhijitMuhurtha}</p>
                </div>
              </div>

              {panchangSynthesis && (
                <div className="horoscope-box" style={{ marginTop: '20px' }}>
                  <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>Cosmic Alignment Synthesis</h3>
                  <p style={{ fontSize: '14px', lineHeight: '1.6' }}>{panchangSynthesis}</p>
                </div>
              )}
            </section>
          )}

          {/* TAB 4: JATHAK 25-PAGES REPORT */}
          {activeTab === 'jathak' && profile && (
            <section className="glass-panel" style={{ textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                <div>
                  <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--gold-aurum)', margin: 0 }}>
                    Maha Jathak Profile Report
                  </h2>
                  <p style={{ fontSize: '13px', color: '#a3a7c0', marginTop: '4px' }}>
                    Compiles a premium 25-page customized Vedic biography with SVG Kundalis.
                  </p>
                </div>
                <button className="cosmic-btn" onClick={triggerJathakCompilation}>
                  <Download size={16} /> Compile & Download (25+ Pages)
                </button>
              </div>

              <div style={{ background: 'rgba(5, 6, 9, 0.4)', borderRadius: '12px', border: '1px solid var(--glass-border)', padding: '20px' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--gold-aurum)', fontSize: '14px', margin: '0 0 15px 0', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>
                  REPORT SECTION BLUEPRINT (25 PAGES)
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <div style={{ color: 'var(--gold-aurum)', width: '90px' }}>Pages 1-2</div>
                    <div>Title Cover Page & Comprehensive Table of Contents</div>
                  </div>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <div style={{ color: 'var(--gold-aurum)', width: '90px' }}>Pages 3-4</div>
                    <div>Astronomical Parameters & Julian Coordinate Tables</div>
                  </div>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <div style={{ color: 'var(--gold-aurum)', width: '90px' }}>Pages 5-6</div>
                    <div>D1 Rasi & D9 Navamsa Chart Drawings (SVG Layouts)</div>
                  </div>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <div style={{ color: 'var(--gold-aurum)', width: '90px' }}>Pages 7-18</div>
                    <div>The Twelve Houses (Bhavas) Analysis (1 full page per house)</div>
                  </div>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <div style={{ color: 'var(--gold-aurum)', width: '90px' }}>Pages 19-21</div>
                    <div>Planetary Placement Signatures, Conjunctions & Aspect Aspect lines</div>
                  </div>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <div style={{ color: 'var(--gold-aurum)', width: '90px' }}>Pages 22-23</div>
                    <div>Vimshottari Dasha Major Cycles (120-Year Table) & Active Period analysis</div>
                  </div>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <div style={{ color: 'var(--gold-aurum)', width: '90px' }}>Pages 24-25</div>
                    <div>Personalized Gemstone, Fasting, Mantra Remedies & Spiritual advice</div>
                  </div>
                </div>
              </div>

              {hasGeneratedJathak && (
                <div style={{ display: 'flex', gap: '8px', background: 'rgba(43, 138, 62, 0.15)', padding: '12px 18px', borderRadius: '8px', border: '1px solid #2b8a3e', color: '#2b8a3e', fontSize: '13px', marginTop: '20px', alignItems: 'center' }}>
                  <CheckCircle2 size={16} />
                  <strong>Jathak compilation finished successfully!</strong> Your 25+ page PDF has been saved to your downloads folder.
                </div>
              )}
            </section>
          )}

          {/* TAB 5: AI CHAT */}
          {activeTab === 'chat' && profile && (
            <section className="chat-window">
              <div className="chat-header">
                <Compass className="logo-icon" size={20} />
                <div style={{ textAlign: 'left' }}>
                  <h3>Jyothirmay AI Consultant</h3>
                  <p>Chanting Vedic wisdom tailored to {formData.name}</p>
                </div>
              </div>

              <div className="chat-messages">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`chat-message ${msg.sender === 'ai' ? 'ai' : 'user'}`}>
                    {msg.text}
                  </div>
                ))}
                {isSendingMessage && (
                  <div className="chat-message ai" style={{ display: 'flex', gap: '6px', padding: '12px' }}>
                    <div className="loader-dot" style={{ animation: 'glowPulse 1s infinite alternate' }}></div>
                    <div className="loader-dot" style={{ animation: 'glowPulse 1s infinite alternate', animationDelay: '0.2s' }}></div>
                    <div className="loader-dot" style={{ animation: 'glowPulse 1s infinite alternate', animationDelay: '0.4s' }}></div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <form onSubmit={handleSendMessage} className="chat-input-area">
                <input 
                  type="text" 
                  className="chat-input"
                  placeholder="Ask about your Lagna, career house, gemstone remedies..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  disabled={isSendingMessage}
                />
                <button type="submit" className="chat-send-btn" disabled={isSendingMessage || !chatInput.trim()}>
                  <Send size={16} />
                </button>
              </form>
            </section>
          )}

        </main>
      </div>

      <footer style={{ marginTop: '40px', padding: '20px 0', borderTop: '1px solid var(--glass-border)', color: '#a3a7c0', fontSize: '12px' }}>
        <p>© 2026 Jyothirmay Jyothish. All predictions calculated sidereally using Lahiri Ayanamsa systems.</p>
        <p style={{ marginTop: '5px' }}>Guided by ancient astronomical mechanics, powered by Gemini.</p>
      </footer>
    </div>
  );
}
