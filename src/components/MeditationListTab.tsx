import { motion } from 'framer-motion';
import { type BibleVerse, bibleVerses } from '../data/bible';
import type { SavedMeditation } from '../App';
import { ChevronRight, Bookmark } from 'lucide-react';

interface MeditationListTabProps {
    todayVerse: BibleVerse;
    savedMeditations: SavedMeditation[];
}

export const MeditationListTab = ({ todayVerse, savedMeditations }: MeditationListTabProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full flex-1 flex flex-col items-center overflow-y-auto hidden-scrollbar px-6 pb-24 pt-4"
        >
            <h2 className="w-full text-left font-serif font-bold text-xl text-deep-green mb-6">나의 묵상</h2>

            {/* Today's Verse Section */}
            <div className="w-full mb-8">
                <span className="text-xs font-bold text-stone-400 tracking-wider mb-2 block">오늘의 말씀</span>
                <div className="w-full bg-deep-green/5 p-5 rounded-2xl border border-deep-green/10">
                    <p className="font-serif font-medium text-text-main text-lg mb-2 leading-relaxed">
                        "{todayVerse.verse}"
                    </p>
                    <span className="text-xs text-deep-green font-bold block text-right">
                        {todayVerse.reference}
                    </span>
                </div>
            </div>

            {/* Saved Meditations List */}
            <div className="w-full flex flex-col gap-4">
                <span className="text-xs font-bold text-stone-400 tracking-wider mb-0 block">묵상 노트 ({savedMeditations.length})</span>

                {savedMeditations.length === 0 ? (
                    <div className="w-full py-10 flex flex-col items-center justify-center text-stone-300 gap-2 border-2 border-dashed border-stone-100 rounded-xl">
                        <Bookmark className="w-8 h-8 opacity-20" />
                        <span className="text-xs">아직 작성된 묵상이 없습니다</span>
                    </div>
                ) : (
                    savedMeditations.map((note) => {
                        // Find original verse info if needed
                        const originalVerse = bibleVerses.find(v => v.id === note.verseId);

                        return (
                            <div
                                key={note.id}
                                className="w-full bg-white p-5 rounded-xl shadow-sm border border-stone-100 flex flex-col gap-3 group active:scale-[0.98] transition-transform"
                            >
                                <div className="flex justify-between items-start w-full border-b border-stone-50 pb-3">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-stone-400 font-sans bg-stone-50 px-2 py-0.5 rounded-full self-start mb-1">
                                            {note.date}
                                        </span>
                                        <span className="text-xs font-bold text-deep-green">
                                            {originalVerse?.reference || 'Unknown Reference'}
                                        </span>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-stone-300" />
                                </div>

                                <p className="text-sm text-text-main font-serif leading-relaxed line-clamp-3">
                                    {note.content}
                                </p>
                            </div>
                        );
                    })
                )}
            </div>
        </motion.div>
    );
};
