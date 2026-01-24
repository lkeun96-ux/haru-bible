export interface NotificationSettings {
    pushEnabled: boolean;
    pushTimeMinutes: number; // 0-1439
}

const STORAGE_KEY = 'haru-bible-settings';
let scheduleTimeoutId: number | null = null;

export const NotificationService = {
    loadSettings(): NotificationSettings {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
        return {
            pushEnabled: false,
            pushTimeMinutes: 480, // Default 08:00 AM
        };
    },

    saveSettings(settings: NotificationSettings) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        this.checkAndReschedule();
    },

    async requestPermission(): Promise<boolean> {
        if (!('Notification' in window)) {
            alert('이 브라우저는 알림을 지원하지 않습니다.');
            return false;
        }

        if (Notification.permission === 'granted') {
            return true;
        }

        const permission = await Notification.requestPermission();
        return permission === 'granted';
    },

    scheduleDailyNotification(minutesFromMidnight: number) {
        this.cancelDailyNotification();

        const now = new Date();
        const target = new Date(now);

        const hours = Math.floor(minutesFromMidnight / 60);
        const minutes = minutesFromMidnight % 60;

        target.setHours(hours, minutes, 0, 0);

        // If target time has passed for today, schedule for tomorrow
        if (target <= now) {
            target.setDate(target.getDate() + 1);
        }

        const delay = target.getTime() - now.getTime();
        console.log(`Notification scheduled for ${target.toLocaleString()} (in ${delay}ms)`);

        scheduleTimeoutId = window.setTimeout(() => {
            this.triggerNotification();
            // Reschedule for next day
            this.scheduleDailyNotification(minutesFromMidnight);
        }, delay);
    },

    cancelDailyNotification() {
        if (scheduleTimeoutId !== null) {
            window.clearTimeout(scheduleTimeoutId);
            scheduleTimeoutId = null;
        }
    },

    triggerNotification() {
        if (Notification.permission === 'granted') {
            // Note: Mobile browsers might not show this unless PWA installed, 
            // but works for desktop/testing.
            new Notification("오늘의 말씀이 준비되었어요", {
                body: "잠시 시간을 내어 오늘도 말씀으로 살아가요.",
                icon: "/vite.svg" // Placeholder, assuming default web assets
            });
        }
    },

    checkAndReschedule() {
        const settings = this.loadSettings();
        if (settings.pushEnabled && Notification.permission === 'granted') {
            this.scheduleDailyNotification(settings.pushTimeMinutes);
        } else {
            this.cancelDailyNotification();
        }
    }
};
