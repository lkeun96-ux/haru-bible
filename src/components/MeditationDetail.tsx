import { motion } from 'framer-motion';
import { X, Calendar } from 'lucide-react';
import { type SavedMeditation } from '../App';

interface MeditationDetailProps {
    meditation: SavedMeditation;
    onClose: () => void;
}

export const MeditationDetail = ({ meditation, onClose }: MeditationDetailProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="w-full max-w-[380px] bg-white rounded-3xl p-6 shadow-2xl relative flex flex-col gap-6"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-600 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Date Header */}
                <div className="flex items-center gap-2 text-deep-green border-b border-stone-100 pb-4 mt-2">
                    <Calendar className="w-4 h-4" />
                    <span className="font-sans font-bold text-sm tracking-wide">
                        {meditation.date}
                    </span>
                </div>

                {/* Verse Section */}
                <div className="flex flex-col gap-2">
                    <h3 className="text-xs font-bold text-stone-400 tracking-wider">오늘의 말씀</h3>
                    <p className="font-serif text-lg text-text-main leading-relaxed">
                        "{meditation.verseContent}"
                    </p>
                    <span className="text-sm font-bold text-deep-green text-right">
                        {meditation.verseReference}
                    </span>
                </div>

                {/* Note Section */}
                <div className="flex flex-col gap-2">
                    <h3 className="text-xs font-bold text-stone-400 tracking-wider">나의 묵상</h3>
                    <div className="bg-stone-50 rounded-xl p-4 min-h-[120px]">
                        <p className="font-serif text-text-main text-sm leading-relaxed whitespace-pre-wrap">
                            {meditation.content}
                        </p>
                    </div>
                </div>

            </div>
        </motion.div>
    );
};
