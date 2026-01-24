export const TimeUtils = {
    minutesToDisplay(totalMinutes: number) {
        const hours24 = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        const meridiem = hours24 < 12 ? 'AM' : 'PM';

        let hour12 = hours24 % 12;
        if (hour12 === 0) hour12 = 12;

        const minuteStr = String(minutes).padStart(2, '0');

        return {
            meridiem,
            hour12,
            minute: minutes,
            label: `${meridiem} ${String(hour12).padStart(2, '0')}:${minuteStr}`
        };
    },

    displayToMinutes(meridiem: 'AM' | 'PM', hour12: number, minute: number): number {
        let hour24 = hour12;
        if (meridiem === 'AM' && hour12 === 12) hour24 = 0;
        if (meridiem === 'PM' && hour12 !== 12) hour24 += 12;

        return hour24 * 60 + minute;
    }
};
