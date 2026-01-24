import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import type { SavedMeditation } from '../App';
import { CalendarView } from './CalendarView';
import { MeditationDetail } from './MeditationDetail';
import { WeeklySummaryCard } from './WeeklySummaryCard';
import { WeeklySummaryDetail } from './WeeklySummaryDetail';
import { buildWeeklySummary } from '../utils/summaryHelper';

interface MeditationListTabProps {
    savedMeditations: SavedMeditation[];
}

export const MeditationListTab = ({ savedMeditations }: MeditationListTabProps) => {
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const activeMeditation = selectedDate
        ? savedMeditations.find(m => m.dateISO === selectedDate)
        : null;

    const weeklySummary = useMemo(() => buildWeeklySummary(savedMeditations), [savedMeditations]);

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full flex-1 flex flex-col items-center overflow-y-auto hidden-scrollbar px-2 pb-24 pt-4 relative"
        >
            <h2 className="w-full text-left font-serif font-bold text-xl text-deep-green mb-6 px-4">나의 묵상</h2>

            <WeeklySummaryCard
                summary={weeklySummary}
                onClick={() => setIsDetailOpen(true)}
            />

            <CalendarView
                savedMeditations={savedMeditations}
                onDateClick={(dateISO) => setSelectedDate(dateISO)}
            />

            <AnimatePresence>
                {/* Daily Meditation Detail */}
                {selectedDate && activeMeditation && (
                    <MeditationDetail
                        meditation={activeMeditation}
                        onClose={() => setSelectedDate(null)}
                    />
                )}

                {/* Weekly Summary Detail Modal */}
                {isDetailOpen && (
                    <WeeklySummaryDetail
                        detail={weeklySummary}
                        onClose={() => setIsDetailOpen(false)}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
};
