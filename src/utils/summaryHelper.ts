import type { SavedMeditation } from '../App';

export interface WeeklySummaryDetail {
    title: string;
    periodLabel: string; // e.g. "01.21 00.00 ~ 01.27 00.00"
    body: string;
    templateType: 'empty' | 'keyword' | 'repeated' | 'count';
    keywordsTop10: { word: string; count: number }[];
    daysWithNotes: number;
    totalChars: number;
    highlightLine?: string;
}

const STOPWORDS = new Set([
    "그리고", "그러나", "그래서", "하지만", "오늘", "이번", "말씀", "묵상", "기도",
    "하나님", "주님", "예수님", "저는", "나는", "내가", "너무", "정말", "하다",
    "되는", "있다", "없다", "같다", "때문", "것", "수", "등"
]);

function formatDateForLabel(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${month}.${day}`;
}

export function getThisWeekRange(now: Date = new Date()): { start: Date, end: Date, label: string } {
    const currentDay = now.getDay(); // 0 (Sun) - 6 (Sat)

    const start = new Date(now);
    start.setDate(now.getDate() - currentDay); // Go back to Sunday
    start.setHours(0, 0, 0, 0);

    const end = new Date(start);
    end.setDate(start.getDate() + 7); // Next Sunday (exclusive)
    end.setHours(0, 0, 0, 0);

    const label = `${formatDateForLabel(start)} ~ ${formatDateForLabel(end)}`;

    return { start, end, label };
}

export function getThisWeekNotes(notes: SavedMeditation[], now: Date = new Date()): SavedMeditation[] {
    const { start, end } = getThisWeekRange(now);

    return notes.filter(note => {
        const noteDate = new Date(note.dateISO);
        return noteDate >= start && noteDate < end;
    });
}

function extractKeywords(text: string): { word: string; count: number }[] {
    // Simple tokenization: remove special chars, split by whitespace
    const rawTokens = text.replace(/[^\w\s가-힣]/g, '').split(/\s+/);

    const frequency: Record<string, number> = {};

    rawTokens.forEach(token => {
        // Basic filtering
        if (token.length <= 1) return; // Ignore single chars
        if (!isNaN(Number(token))) return; // Ignore numbers
        if (STOPWORDS.has(token)) return;

        frequency[token] = (frequency[token] || 0) + 1;
    });

    return Object.entries(frequency)
        .map(([word, count]) => ({ word, count }))
        .sort((a, b) => {
            if (b.count !== a.count) return b.count - a.count;
            return b.word.length - a.word.length; // Per spec: longer words first if tie
        });
}

export function buildWeeklySummary(notes: SavedMeditation[]): WeeklySummaryDetail {
    const { label } = getThisWeekRange();
    const recentNotes = getThisWeekNotes(notes);
    const count = recentNotes.length;

    // Basic stats
    const totalChars = recentNotes.reduce((acc, note) => acc + note.content.length, 0);

    // Highlight Line: First sentence of the longest note
    let highlightLine: string | undefined;
    if (recentNotes.length > 0) {
        const longestNote = [...recentNotes].sort((a, b) => b.content.length - a.content.length)[0];
        highlightLine = longestNote.content.split(/[.!?\n]/)[0];
        if (highlightLine && highlightLine.length > 30) {
            highlightLine = highlightLine.substring(0, 30) + '...';
        }
    }

    // Keywords
    const allContent = recentNotes.map(n => n.content).join(' ');
    const keywords = extractKeywords(allContent);
    const keywordsTop10 = keywords.slice(0, 10);
    const top1 = keywords[0];

    const baseDetail: WeeklySummaryDetail = {
        title: '이번주 요약',
        periodLabel: label,
        body: '',
        templateType: 'count', // Default
        keywordsTop10,
        daysWithNotes: count,
        totalChars,
        highlightLine
    };

    // 1. Empty Case
    if (count === 0) {
        return {
            ...baseDetail,
            body: '이번주 묵상이 아직 없어요. 오늘 한 줄 묵상부터 시작해볼까요?',
            templateType: 'empty',
        };
    }

    // 2. Repeated Word Template (Top word count >= 2)
    if (top1 && top1.count >= 2) {
        return {
            ...baseDetail,
            body: `이번주 ‘${top1.word}’을/를 ${top1.count}번 기록했어요`,
            templateType: 'repeated'
        };
    }

    // 3. Keywords Template (at least 1 keyword found)
    if (keywords.length > 0) {
        const top3 = keywords.slice(0, 3).map(k => k.word).join(' · ');
        return {
            ...baseDetail,
            body: `이번주 묵상 키워드: ${top3}`,
            templateType: 'keyword'
        };
    }

    // 4. Fallback: Count Template
    return {
        ...baseDetail,
        body: `이번주 ${count}일의 묵상을 기록했어요`,
        templateType: 'count'
    };
}
