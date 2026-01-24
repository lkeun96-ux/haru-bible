import { VerseCard } from './VerseCard';
import { DailyInfo } from './DailyInfo';
import { MemoSection } from './MemoSection';
import { motion } from 'framer-motion';
import { type BibleVerse } from '../data/bible';

interface HomeTabProps {
    todayVerse: BibleVerse;
    initialContent?: string;
    onSaveMeditation: (content: string) => void;
}

export const HomeTab = ({ todayVerse, initialContent, onSaveMeditation }: HomeTabProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="w-full flex-1 flex flex-col items-center overflow-y-auto hidden-scrollbar px-6 pb-24"
        >
            <header className="w-full flex justify-between items-center py-4 mb-2 shrink-0">
                <span className="font-serif font-bold text-xl text-deep-green">하루성경</span>
                <div className="w-8 h-8 rounded-full bg-stone-200/50"></div>
            </header>

            <div className="w-full flex flex-col items-center">
                <DailyInfo />

                <div className="w-full my-4">
                    <VerseCard verse={todayVerse.verse} reference={todayVerse.reference} />
                </div>

                <MemoSection
                    initialContent={initialContent}
                    onSave={onSaveMeditation}
                />
            </div>

            <div className="h-4 w-full shrink-0" />
        </motion.div>
    );
};
