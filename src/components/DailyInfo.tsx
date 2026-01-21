import { Sun } from 'lucide-react';

export const DailyInfo = () => {
    const today = new Date();

    // Format date: e.g., 2024.05.21
    const dateString = today.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).replace(/\./g, '.'); // Ensure consistent formatting

    // Format day: e.g., Tuesday
    const dayString = today.toLocaleDateString('en-US', { weekday: 'long' });

    return (
        <div className="flex flex-col items-center mb-8 animate-fade-in">
            <div className="flex items-center gap-2 text-deep-green mb-1">
                <span className="font-serif text-lg font-bold tracking-widest">{dateString}</span>
                <span className="w-px h-4 bg-deep-green/30 mx-1"></span>
                <span className="font-sans text-sm uppercase tracking-wider opacity-80">{dayString}</span>
            </div>
            <div className="flex items-center gap-1.5 text-orange-400/80 bg-orange-50/50 px-3 py-1 rounded-full border border-orange-100/50">
                <Sun className="w-4 h-4" />
                <span className="text-xs font-medium text-stone-500">Sunny</span>
            </div>
        </div>
    );
};
