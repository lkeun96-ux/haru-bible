import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import type { WeeklySummaryDetail } from '../utils/summaryHelper';

interface WeeklySummaryCardProps {
    summary: WeeklySummaryDetail;
    onClick: () => void;
}

export const WeeklySummaryCard = ({ summary, onClick }: WeeklySummaryCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full px-4 mb-6 relative z-10 pointer-events-auto"
        >
            <div
                onClick={onClick}
                role="button"
                tabIndex={0}
                className="w-full bg-gradient-to-r from-deep-green/5 to-transparent p-4 rounded-xl border border-deep-green/10 flex items-center justify-between cursor-pointer active:scale-[0.99] transition-transform shadow-sm hover:shadow-md hover:bg-white/50"
            >
                <div className="flex flex-col gap-1 overflow-hidden">
                    <div className="flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 text-deep-green/60" />
                        <span className="text-[10px] font-bold text-deep-green/60 tracking-wider">
                            {summary.title}
                        </span>
                        <span className="text-[10px] text-stone-300 font-sans tracking-tight">
                            {summary.periodLabel}
                        </span>
                    </div>
                    <p className="text-sm text-text-main font-medium truncate font-serif">
                        {summary.body}
                    </p>
                </div>

                <ChevronRight className="w-4 h-4 text-stone-300 shrink-0 ml-2" />
            </div>
        </motion.div>
    );
};
