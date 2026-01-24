import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { type SavedMeditation } from '../App';

interface CalendarViewProps {
    savedMeditations: SavedMeditation[];
    onDateClick: (dateISO: string) => void;
}

export const CalendarView = ({ savedMeditations, onDateClick }: CalendarViewProps) => {
    const [currentDate, setCurrentDate] = useState(new Date());

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();

    // Create array for days
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => i);

    const prevMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };

    const isToday = (day: number) => {
        const today = new Date();
        return (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        );
    };

    const hasMeditation = (day: number) => {
        const dateString = new Date(year, month, day).toLocaleDateString('en-CA');
        return savedMeditations.some(m => m.dateISO === dateString);
    };

    const handleDateClick = (day: number) => {
        const dateString = new Date(year, month, day).toLocaleDateString('en-CA');
        if (hasMeditation(day)) {
            onDateClick(dateString);
        }
    };

    return (
        <div className="w-full px-4">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <button onClick={prevMonth} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                    <ChevronLeft className="w-5 h-5 text-deep-green" />
                </button>
                <span className="font-serif font-bold text-xl text-deep-green">
                    {year}년 {month + 1}월
                </span>
                <button onClick={nextMonth} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                    <ChevronRight className="w-5 h-5 text-deep-green" />
                </button>
            </div>

            {/* Weekdays */}
            <div className="grid grid-cols-7 mb-2">
                {['일', '월', '화', '수', '목', '금', '토'].map((day) => (
                    <div key={day} className="text-center text-xs font-bold text-stone-400 py-2">
                        {day}
                    </div>
                ))}
            </div>

            {/* Days */}
            <div className="grid grid-cols-7 gap-2">
                {blanks.map((_, i) => (
                    <div key={`blank-${i}`} className="aspect-square" />
                ))}
                {days.map((day) => {
                    const hasRecord = hasMeditation(day);
                    const today = isToday(day);

                    return (
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            key={day}
                            onClick={() => handleDateClick(day)}
                            className={`
                aspect-square rounded-full flex items-center justify-center text-sm relative
                ${hasRecord ? 'cursor-pointer hover:bg-deep-green/10' : 'cursor-default'}
                ${today ? 'border-2 border-deep-green text-deep-green font-bold' : 'text-text-main'}
              `}
                        >
                            <span className={`relative z-10 ${hasRecord ? 'font-bold' : ''}`}>{day}</span>
                            {hasRecord && (
                                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[10px] leading-none text-deep-green">
                                    ✝️
                                </div>
                            )}
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
};
