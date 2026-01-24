import { useState, useEffect } from 'react';
import { NotificationService } from './utils/notificationService';
import { BottomNav } from './components/BottomNav';
import { HomeTab } from './components/HomeTab';
import { MeditationListTab } from './components/MeditationListTab';
import { SettingsTab } from './components/SettingsTab';
import { AnimatePresence } from 'framer-motion';
import { bibleVerses, type BibleVerse } from './data/bible';

export interface SavedMeditation {
  id: string; // timestamp
  date: string;
  dateISO: string; // YYYY-MM-DD
  verseId: number;
  verseContent: string;
  verseReference: string;
  content: string;
}

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [todayVerse] = useState<BibleVerse>(() => {
    // Initialize Today's Verse based on date
    // Logic: Use day of month to select verse info
    const today = new Date();
    const dayOfMonth = today.getDate();
    const index = (dayOfMonth - 1) % bibleVerses.length;
    return bibleVerses[index];
  });

  // Initialize Notification Service
  useEffect(() => {
    NotificationService.checkAndReschedule();
  }, []);

  const [savedMeditations, setSavedMeditations] = useState<SavedMeditation[]>(() => {
    // 2. Load Saved Meditations
    const loaded = localStorage.getItem('haru-bible-meditations');
    return loaded ? JSON.parse(loaded) : [];
  });

  // Effect removed as state is initialized lazily

  const handleSaveMeditation = (content: string) => {
    const now = new Date();
    const todayISO = now.toLocaleDateString('en-CA');

    // Check if entry for today already exists
    const existingIndex = savedMeditations.findIndex(m => m.dateISO === todayISO);

    if (existingIndex >= 0) {
      // Update existing
      const updatedList = [...savedMeditations];
      updatedList[existingIndex] = {
        ...updatedList[existingIndex],
        content,
        id: Date.now().toString() // Optional: update timestamp or keep original? Keeping original creation time might be better, but ID usually implies unique. Let's update timestamp to reflect "last modified" effectively or keep ID. If ID is key, we should keep ID.
        // Let's keep original ID but update content.
      };
      setSavedMeditations(updatedList);
      localStorage.setItem('haru-bible-meditations', JSON.stringify(updatedList));
    } else {
      // Create new
      const newMeditation: SavedMeditation = {
        id: Date.now().toString(),
        date: now.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }),
        dateISO: todayISO, // YYYY-MM-DD format
        verseId: todayVerse.id,
        verseContent: todayVerse.verse,
        verseReference: todayVerse.reference,
        content
      };

      const updated = [newMeditation, ...savedMeditations];
      setSavedMeditations(updated);
      localStorage.setItem('haru-bible-meditations', JSON.stringify(updated));
    }
  };

  // Find today's meditation content if it exists
  const todayISO = new Date().toLocaleDateString('en-CA');
  const todayMeditation = savedMeditations.find(m => m.dateISO === todayISO);

  // Sync logic: If a meditation exists for today, show THAT verse on Home.
  // Otherwise, show the deterministic todayVerse.
  const displayedVerse = todayMeditation
    ? bibleVerses.find(v => v.id === todayMeditation.verseId) || todayVerse
    : todayVerse;

  return (
    <div className="min-h-screen w-full bg-[#E5E5E5] flex items-center justify-center p-0 md:p-8 font-sans">
      {/* Mobile Frame Container */}
      <div className="w-full max-w-[430px] h-[100dvh] md:h-[850px] bg-paper shadow-2xl md:rounded-[40px] overflow-hidden flex flex-col relative border-4 border-white">

        {/* Status Bar Area (Mock) */}
        <div className="w-full h-12 flex justify-between items-end px-6 pb-2 text-xs font-medium text-text-main/80 z-20 shrink-0">
          <span>9:41</span>
          <div className="flex gap-1.5">
            {/* Circles removed */}
          </div>
        </div>

        {/* Content Area with AnimatePresence for transitions */}
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <HomeTab
              key="home"
              todayVerse={displayedVerse}
              initialContent={todayMeditation?.content}
              onSaveMeditation={handleSaveMeditation}
            />
          )}
          {activeTab === 'list' && (
            <MeditationListTab
              key="list"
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
