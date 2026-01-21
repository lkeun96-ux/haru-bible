import { motion } from 'framer-motion';
import { Bird, Share2 } from 'lucide-react';
import { useState } from 'react';

interface VerseCardProps {
    verse?: string;
    reference?: string;
}

export const VerseCard = ({
    verse = "태초에 하나님이 천지를 창조하시니라",
    reference = "창세기 1:1"
}: VerseCardProps) => {
    const [showShareToast, setShowShareToast] = useState(false);

    const handleShare = async () => {
        const shareData = {
            title: '하루성경',
            text: `${verse}\n- ${reference}\n\n[하루성경에서 보기]`,
            url: window.location.href,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(shareData.text);
                setShowShareToast(true);
                setTimeout(() => setShowShareToast(false), 2000);
            }
        } catch (err) {
            console.error('Error sharing:', err);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-md w-full mx-auto relative"
        >
            <div className="bg-white p-8 rounded-xl shadow-sm border border-stone-100 flex flex-col items-center text-center relative overflow-hidden">
                {/* Decorative element */}
                <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-deep-green to-transparent opacity-20" />

                <Bird className="w-8 h-8 text-deep-green/30 mb-6" />

                <h1 className="text-2xl md:text-3xl font-serif leading-relaxed text-text-main mb-8 word-keep">
                    {verse}
                </h1>

                <p className="text-sm md:text-base text-text-muted font-sans tracking-widest uppercase mb-4">
                    {reference}
                </p>

                <button
                    onClick={handleShare}
                    className="flex items-center gap-2 text-stone-400 hover:text-deep-green transition-colors mt-2"
                >
                    <Share2 className="w-4 h-4" />
                    <span className="text-xs">공유하기</span>
                </button>

                <div className="mt-8 opacity-20 text-[10px] tracking-widest">
                    HARU BIBLE
                </div>
            </div>

            {/* Copy Toast */}
            {showShareToast && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white text-xs px-3 py-1.5 rounded-full whitespace-nowrap"
                >
                    클립보드에 복사되었습니다
                </motion.div>
            )}
        </motion.div>
    );
};
