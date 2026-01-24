import { motion } from 'framer-motion';
import { X, Calendar, PenTool, Hash, Quote } from 'lucide-react';
import type { WeeklySummaryDetail as DetailType } from '../utils/summaryHelper';

interface WeeklySummaryDetailProps {
    detail: DetailType;
    onClose: () => void;
}

export const WeeklySummaryDetail = ({ detail, onClose }: WeeklySummaryDetailProps) => {
    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="w-full max-w-[430px] bg-white rounded-t-3xl md:rounded-3xl p-6 relative z-10 max-h-[85vh] overflow-y-auto hidden-scrollbar flex flex-col gap-6 pb-12 md:pb-6"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex justify-between items-center border-b border-stone-100 pb-4">
                    <div className="flex flex-col gap-0.5">
                        <h2 className="font-serif font-bold text-xl text-deep-green">{detail.title}</h2>
                        <span className="text-xs text-stone-400 font-sans">{detail.periodLabel}</span>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-stone-400 hover:text-deep-green transition-colors rounded-full hover:bg-stone-50"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Section 1: Keywords */}
                <div className="flex flex-col gap-3">
                    <span className="text-xs font-bold text-stone-400 tracking-wider flex items-center gap-1.5">
                        <Hash className="w-3 h-3" />
                        자주 쓴 단어 TOP 10
                    </span>
                    <div className="flex flex-wrap gap-2">
                        {detail.keywordsTop10.length > 0 ? (
                            detail.keywordsTop10.map((item, idx) => (
                                <span
                                    key={item.word}
                                    className={`
                                        px-3 py-1.5 rounded-full text-sm font-medium
                                        ${idx < 3
                                            ? 'bg-deep-green/10 text-deep-green border border-deep-green/20'
                                            : 'bg-stone-50 text-stone-500 border border-stone-100'
                                        }
                                    `}
                                >
                                    {item.word}
                                    <span className="text-[10px] ml-1 opacity-60">
                                        {item.count}
                                    </span>
                                </span>
                            ))
                        ) : (
                            <span className="text-sm text-stone-400 py-2">아직 기록된 키워드가 없습니다.</span>
                        )}
                    </div>
                </div>

                {/* Section 2: Stats Grid */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-stone-50 p-4 rounded-2xl flex flex-col gap-1 items-center justify-center text-center border border-stone-100">
                        <Calendar className="w-5 h-5 text-deep-green mb-1 opacity-50" />
                        <span className="text-2xl font-bold text-text-main font-serif">
                            {detail.daysWithNotes}<span className="text-sm font-sans text-stone-400 font-normal ml-0.5">/7일</span>
                        </span>
                        <span className="text-xs text-stone-400">기록한 날</span>
                    </div>
                    <div className="bg-stone-50 p-4 rounded-2xl flex flex-col gap-1 items-center justify-center text-center border border-stone-100">
                        <PenTool className="w-5 h-5 text-deep-green mb-1 opacity-50" />
                        <span className="text-2xl font-bold text-text-main font-serif">
                            {detail.totalChars}
                        </span>
                        <span className="text-xs text-stone-400">총 작성 글자수</span>
                    </div>
                </div>

                {/* Section 3: Highlight (Optional) */}
                {detail.highlightLine && (
                    <div className="flex flex-col gap-3">
                        <span className="text-xs font-bold text-stone-400 tracking-wider flex items-center gap-1.5">
                            <Quote className="w-3 h-3" />
                            기억에 남는 문장
                        </span>
                        <div className="bg-deep-green/5 p-5 rounded-2xl border border-deep-green/10 relative overflow-hidden">
                            <p className="font-serif text-text-main leading-relaxed relative z-10 italic">
                                "{detail.highlightLine}"
                            </p>
                            <Quote className="absolute -bottom-2 -right-2 w-16 h-16 text-deep-green/5 rotate-12" />
                        </div>
                    </div>
                )}

                {/* Close Button (Mobile Friendly) */}
                <button
                    onClick={onClose}
                    className="w-full py-3.5 bg-deep-green text-white rounded-xl font-bold text-sm mt-2 shadow-lg shadow-deep-green/20 active:scale-[0.98] transition-transform"
                >
                    닫기
                </button>

            </motion.div>
        </div>
    );
};
