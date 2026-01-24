import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Moon, Info, ChevronRight, X, Clock } from 'lucide-react';
import { NotificationService, type NotificationSettings } from '../utils/notificationService';
import { TimeUtils } from '../utils/TimeUtils';

export const SettingsTab = () => {
    const [settings, setSettings] = useState<NotificationSettings>({
        pushEnabled: false,
        pushTimeMinutes: 480
    });
    const [showTimePicker, setShowTimePicker] = useState(false);

    // Load settings on mount
    useEffect(() => {
        const loaded = NotificationService.loadSettings();
        setSettings(loaded);
    }, []);

    const handleTogglePush = async () => {
        const newValue = !settings.pushEnabled;

        if (newValue) {
            const result = await NotificationService.requestPermission();
            if (!result) {
                // Permission denied logic could go here (e.g. show toast)
                return;
            }
        }

        const newSettings = { ...settings, pushEnabled: newValue };
        setSettings(newSettings);
        NotificationService.saveSettings(newSettings);
    };

    const handleTimeSave = (minutes: number) => {
        const newSettings = { ...settings, pushTimeMinutes: minutes };
        setSettings(newSettings);
        NotificationService.saveSettings(newSettings);
        setShowTimePicker(false);
    };

    const displayTime = TimeUtils.minutesToDisplay(settings.pushTimeMinutes);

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
                {/* Push Notifications Toggle */}
                <div className="w-full bg-white p-4 rounded-xl shadow-sm border border-stone-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-stone-100 rounded-full text-stone-500">
                            <Bell className="w-4 h-4" />
                        </div>
                        <span className="font-sans text-text-main font-medium">푸시 알림</span>
                    </div>
                    <div
                        onClick={handleTogglePush}
                        className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors duration-200 ${settings.pushEnabled ? 'bg-deep-green' : 'bg-stone-300'}`}
                    >
                        <motion.div
                            animate={{ x: settings.pushEnabled ? 16 : 4 }}
                            className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                        />
                    </div>
                </div>

                {/* Time Setting (Visible if ON) */}
                <AnimatePresence>
                    {settings.pushEnabled && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                        >
                            <div
                                onClick={() => setShowTimePicker(true)}
                                className="w-full bg-white p-4 rounded-xl shadow-sm border border-stone-100 flex items-center justify-between cursor-pointer active:scale-[0.99] transition-transform"
                            >
                                <div className="flex items-center gap-3 pl-2">
                                    <div className="w-1 h-8 border-l-2 border-stone-100 ml-3 mr-1" />
                                    <span className="font-sans text-stone-600 font-medium text-sm">알림 시간 설정</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-deep-green font-bold font-sans">{displayTime.label}</span>
                                    <ChevronRight className="w-4 h-4 text-stone-300" />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Theme */}
                <div className="w-full bg-white p-4 rounded-xl shadow-sm border border-stone-100 flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-stone-100 rounded-full text-stone-500">
                            <Moon className="w-4 h-4" />
                        </div>
                        <span className="font-sans text-text-main font-medium">테마 설정</span>
                    </div>
                    <span className="text-xs text-stone-400 font-sans">라이트 모드</span>
                </div>

                {/* App Info */}
                <div className="w-full bg-white p-4 rounded-xl shadow-sm border border-stone-100 flex items-center justify-between mt-2">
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

            {/* Time Picker Modal */}
            <AnimatePresence>
                {showTimePicker && (
                    <TimePickerModal
                        initialMinutes={settings.pushTimeMinutes}
                        onClose={() => setShowTimePicker(false)}
                        onSave={handleTimeSave}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
};

// Internal Time Picker Component
const TimePickerModal = ({ initialMinutes, onClose, onSave }: { initialMinutes: number, onClose: () => void, onSave: (m: number) => void }) => {
    const initial = TimeUtils.minutesToDisplay(initialMinutes);
    const [meridiem, setMeridiem] = useState<'AM' | 'PM'>(initial.meridiem as 'AM' | 'PM');
    const [hour, setHour] = useState(initial.hour12);
    const [minute, setMinute] = useState(initial.minute);

    const handleSave = () => {
        const total = TimeUtils.displayToMinutes(meridiem, hour, minute);
        onSave(total);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-xl"
            >
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-lg text-deep-green flex items-center gap-2">
                        <Clock className="w-5 h-5" />
                        시간 설정
                    </h3>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-stone-100 text-stone-400">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex justify-center gap-2 mb-8">
                    {/* Meridiem */}
                    <div className="flex flex-col gap-1 h-32 overflow-y-auto hidden-scrollbar snap-y snap-mandatory bg-stone-50 rounded-xl w-20 items-center justify-center relative">
                        {['AM', 'PM'].map(m => (
                            <button
                                key={m}
                                onClick={() => setMeridiem(m as 'AM' | 'PM')}
                                className={`w-full py-2 text-center font-bold transition-colors ${meridiem === m ? 'text-deep-green text-xl' : 'text-stone-300 text-sm'}`}
                            >
                                {m}
                            </button>
                        ))}
                    </div>

                    {/* Hour */}
                    <div className="h-32 w-20 bg-stone-50 rounded-xl overflow-y-auto hidden-scrollbar flex flex-col items-center py-10 relative">
                        {Array.from({ length: 12 }, (_, i) => i + 1).map(h => (
                            <button
                                key={h}
                                onClick={() => setHour(h)}
                                className={`w-full py-1 text-center font-bold transition-colors shrink-0 h-10 flex items-center justify-center ${hour === h ? 'text-deep-green text-xl' : 'text-stone-300 text-sm'}`}
                            >
                                {h}
                            </button>
                        ))}
                    </div>

                    <span className="text-2xl font-bold text-stone-300 self-center">:</span>

                    {/* Minute */}
                    <div className="h-32 w-20 bg-stone-50 rounded-xl overflow-y-auto hidden-scrollbar flex flex-col items-center py-10 relative">
                        {Array.from({ length: 60 }, (_, i) => i).map(m => (
                            <button
                                key={m}
                                onClick={() => setMinute(m)}
                                className={`w-full py-1 text-center font-bold transition-colors shrink-0 h-10 flex items-center justify-center ${minute === m ? 'text-deep-green text-xl' : 'text-stone-300 text-sm'}`}
                            >
                                {String(m).padStart(2, '0')}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    onClick={handleSave}
                    className="w-full py-3.5 bg-deep-green text-white rounded-xl font-bold text-sm shadow-lg shadow-deep-green/20 active:scale-[0.98] transition-transform"
                >
                    저장하기
                </button>
            </motion.div>
        </div>
    );
}
