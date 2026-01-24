import { useState } from 'react';
import { PenLine, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface MemoSectionProps {
    initialContent?: string;
    onSave: (content: string) => void;
}

export const MemoSection = ({ initialContent = '', onSave }: MemoSectionProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [memo, setMemo] = useState(initialContent);

    const handleSave = () => {
        setIsEditing(false);
        if (memo.trim()) {
            onSave(memo);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="w-full max-w-md mt-6 px-1"
        >
            <div className="flex justify-between items-end mb-2 px-1">
                <span className="text-xs text-deep-green/60 font-serif font-bold tracking-widest">오늘의 묵상</span>

                <div className="flex gap-2">
                    {/* Edit Button - Only show if there is saved content and not currently editing */}
                    {!isEditing && memo && (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="p-1.5 text-stone-400 hover:text-deep-green transition-colors rounded-full hover:bg-stone-100"
                            aria-label="Edit memo"
                        >
                            <PenLine className="w-4 h-4" />
                        </button>
                    )}

                    {/* Save Button - Only show when editing */}
                    {isEditing && (
                        <button
                            onClick={handleSave}
                            className="p-1.5 text-deep-green bg-deep-green/10 hover:bg-deep-green/20 transition-colors rounded-full flex items-center gap-1"
                            aria-label="Save memo"
                        >
                            <Check className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            <div className={`
        relative overflow-hidden rounded-xl border transition-all duration-300
        ${isEditing
                    ? 'bg-white border-deep-green/30 shadow-md ring-1 ring-deep-green/10'
                    : 'bg-white/50 border-stone-200/60 dashed-border'
                }
        min-h-[100px]
      `}>
                {isEditing ? (
                    <textarea
                        value={memo}
                        onChange={(e) => setMemo(e.target.value)}
                        placeholder="오늘의 말씀에서 느낀 점을 기록해보세요..."
                        className="w-full h-full min-h-[100px] p-4 bg-transparent border-none resize-none focus:outline-none text-text-main font-serif text-sm leading-relaxed placeholder:text-stone-300"
                        autoFocus
                    />
                ) : (
                    <div
                        onClick={() => setIsEditing(true)}
                        className="w-full h-full min-h-[100px] p-4 cursor-pointer flex items-center justify-center"
                    >
                        {memo ? (
                            <p className="w-full text-text-main font-serif text-sm leading-relaxed whitespace-pre-wrap text-left self-start">
                                {memo}
                            </p>
                        ) : (
                            <div className="flex flex-col items-center justify-center text-stone-300 gap-2">
                                <span className="text-xs">터치하여 메모 작성하기</span>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </motion.div>
    );
};
