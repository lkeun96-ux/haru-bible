import { useState, useEffect } from 'react';
import { BottomNav } from './components/BottomNav';
import { HomeTab } from './components/HomeTab';
import { MeditationListTab } from './components/MeditationListTab';
import { SettingsTab } from './components/SettingsTab';
import { AnimatePresence } from 'framer-motion';
import { bibleVerses, type BibleVerse } from './data/bible';

export interface SavedMeditation {
  id: string; // timestamp
  date: string;
  verseId: number;
  content: string;
}

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [todayVerse, setTodayVerse] = useState<BibleVerse>(bibleVerses[0]);
  const [savedMeditations, setSavedMeditations] = useState<SavedMeditation[]>([]);

  useEffect(() => {
    // 1. Initialize Today's Verse
    // Simple random logic for prototype: Pick random index
    // In production, this would be based on the date to ensure same verse for all day
    const randomIndex = Math.floor(Math.random() * bibleVerses.length);
    setTodayVerse(bibleVerses[randomIndex]);

    // 2. Load Saved Meditations
    const loaded = localStorage.getItem('haru-bible-meditations');
    if (loaded) {
      setSavedMeditations(JSON.parse(loaded));
    }
  }, []);

  const handleSaveMeditation = (content: string) => {
    const newMeditation: SavedMeditation = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }),
      verseId: todayVerse.id,
      content
    };

    const updated = [newMeditation, ...savedMeditations];
    setSavedMeditations(updated);
    localStorage.setItem('haru-bible-meditations', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen w-full bg-[#E5E5E5] flex items-center justify-center p-0 md:p-8 font-sans">
      {/* Mobile Frame Container */}
      <div className="w-full max-w-[430px] h-[100dvh] md:h-[850px] bg-paper shadow-2xl md:rounded-[40px] overflow-hidden flex flex-col relative border-4 border-white">

        {/* Status Bar Area (Mock) */}
        <div className="w-full h-12 flex justify-between items-end px-6 pb-2 text-xs font-medium text-text-main/80 z-20 shrink-0">
          <span>9:41</span>
          <div className="flex gap-1.5">
            <div className="w-4 h-4 rounded-full border border-current opacity-50"></div>
            <div className="w-4 h-4 rounded-full border border-current opacity-50"></div>
          </div>
        </div>

        {/* Content Area with AnimatePresence for transitions */}
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <HomeTab
              key="home"
              todayVerse={todayVerse}
              onSaveMeditation={handleSaveMeditation}
            />
          )}
          {activeTab === 'list' && (
            <MeditationListTab
              key="list"
              todayVerse={todayVerse}
              savedMeditations={savedMeditations}
            />
          )}
          {activeTab === 'settings' && <SettingsTab key="settings" />}
        </AnimatePresence>

        {/* Bottom Navigation */}
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}

export default App;
