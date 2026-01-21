import { Home, BookOpen, Settings } from 'lucide-react';

interface BottomNavProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

export const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => {
    const tabs = [
        { id: 'home', icon: Home, label: '홈' },
        { id: 'list', icon: BookOpen, label: '묵상' },
        { id: 'settings', icon: Settings, label: '설정' },
    ];

    return (
        <nav className="w-full h-[80px] bg-white/80 backdrop-blur-md border-t border-stone-100 flex justify-around items-center px-6 pb-4 z-20 absolute bottom-0 shadow-[0_-4px_20px_rgba(0,0,0,0.02)]">
            {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={`flex flex-col items-center gap-1 p-2 transition-all duration-300 ${isActive ? 'text-deep-green transform scale-105' : 'text-stone-300 hover:text-stone-400'
                            }`}
                    >
                        <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                        <span className={`text-[10px] font-sans font-medium ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                            {tab.label}
                        </span>
                    </button>
                );
            })}
        </nav>
    );
};
