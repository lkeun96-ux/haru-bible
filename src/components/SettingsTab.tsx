import { motion } from 'framer-motion';
import { Bell, Moon, Info, ChevronRight } from 'lucide-react';

export const SettingsTab = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full flex-1 flex flex-col items-center overflow-y-auto hidden-scrollbar px-6 pb-24 pt-4"
        >
            <h2 className="w-full text-left font-serif font-bold text-xl text-deep-green mb-6">설정</h2>

            <div className="w-full flex flex-col gap-2">
                {/* Push Notifications */}
                <div className="w-full bg-white p-4 rounded-xl shadow-sm border border-stone-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-stone-100 rounded-full text-stone-500">
                            <Bell className="w-4 h-4" />
                        </div>
                        <span className="font-sans text-text-main font-medium">푸시 알림</span>
                    </div>
                    <div className="w-10 h-6 bg-deep-green rounded-full relative cursor-pointer">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                </div>

                {/* Theme */}
                <div className="w-full bg-white p-4 rounded-xl shadow-sm border border-stone-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-stone-100 rounded-full text-stone-500">
                            <Moon className="w-4 h-4" />
                        </div>
                        <span className="font-sans text-text-main font-medium">테마 설정</span>
                    </div>
                    <span className="text-xs text-stone-400 font-sans">라이트 모드</span>
                </div>

                {/* App Info */}
                <div className="w-full bg-white p-4 rounded-xl shadow-sm border border-stone-100 flex items-center justify-between mt-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-stone-100 rounded-full text-stone-500">
                            <Info className="w-4 h-4" />
                        </div>
                        <span className="font-sans text-text-main font-medium">앱 정보</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-stone-400 font-sans">v0.1.0</span>
                        <ChevronRight className="w-4 h-4 text-stone-300" />
                    </div>
                </div>

            </div>
        </motion.div>
    );
};
