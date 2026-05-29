export interface DailyReading {
	day: string;
	date: string;
	title: string;
	content: string;
	bibleTexts?: string[];
}

export interface WeeklyLesson {
	quarter: string;
	quarterTitle: string;
	lessonNumber: number;
	title: string;
	dateRange: string;
	startDate: string;
	endDate: string;
	memoryVerse: string;
	memoryVerseRef: string;
	introduction: string;
	readings: DailyReading[];
	discussionQuestions: string[];
}
