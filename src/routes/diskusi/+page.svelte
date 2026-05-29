<script lang="ts">
	import { getCurrentLesson, getUpcomingLesson, getTodayReading, weeklyLessons } from '$lib/diskusi';
	import type { WeeklyLesson } from '$lib/diskusi';

	let lesson = $derived(getCurrentLesson() ?? getUpcomingLesson() ?? weeklyLessons[weeklyLessons.length - 1]);
	let todayReading = $derived(lesson ? getTodayReading(lesson) : undefined);
	let expandedDay = $state<string | null>(null);

	function toggleDay(day: string) {
		expandedDay = expandedDay === day ? null : day;
	}

	function isToday(dayName: string): boolean {
		const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
		return days[new Date().getDay()] === dayName;
	}

	function isPast(dayName: string, lesson: WeeklyLesson): boolean {
		const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
		const todayIndex = new Date().getDay();
		const dayIndex = days.indexOf(dayName);
		const now = new Date();
		const start = new Date(lesson.startDate);
		const end = new Date(lesson.endDate);
		if (now < start) return false;
		if (now > end) return true;
		return dayIndex < todayIndex;
	}

	const dayIcons: Record<string, string> = {
		Minggu: '🌅',
		Senin: '📖',
		Selasa: '✝️',
		Rabu: '🙏',
		Kamis: '💡',
		Jumat: '🕊️'
	};
</script>

<svelte:head>
	<title>Diskusi Alkitab — {lesson?.title ?? 'Pelajaran Mingguan'}</title>
</svelte:head>

<div class="page-transition px-5 pt-8">
	<!-- Header -->
	<div class="mb-6">
		<a href="/" class="text-primary text-sm font-medium">← Beranda</a>
		<h1 class="text-2xl font-extrabold text-primary-dark mt-2">Diskusi Alkitab</h1>
		<p class="text-gray-500 text-sm mt-1">Pelajaran Mingguan</p>
	</div>

	{#if lesson}
		<!-- Lesson Info Card -->
		<div class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-500 p-6 mb-6 shadow-lg">
			<div class="relative z-10">
				<div class="flex items-center gap-2 mb-2">
					<span class="bg-white/20 text-white text-xs font-bold px-2.5 py-1 rounded-full">
						Pelajaran {lesson.lessonNumber}
					</span>
					<span class="text-emerald-100 text-xs">{lesson.dateRange}</span>
				</div>
				<h2 class="text-white text-xl font-bold mt-2">{lesson.title}</h2>
				<p class="text-emerald-100 text-sm mt-1">{lesson.quarterTitle}</p>
			</div>
			<div class="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full"></div>
			<div class="absolute -right-2 top-14 w-20 h-20 bg-white/5 rounded-full"></div>
		</div>

		<!-- Memory Verse -->
		<div class="mb-6 p-5 bg-amber-50 rounded-2xl border border-amber-200/50">
			<div class="flex items-start gap-3">
				<span class="text-2xl mt-0.5">📜</span>
				<div>
					<p class="text-xs font-bold text-amber-700 uppercase tracking-wider mb-1">Ayat Hafalan</p>
					<p class="text-gray-800 text-sm italic leading-relaxed">{lesson.memoryVerse}</p>
					<p class="text-amber-700 text-xs font-semibold mt-2">— {lesson.memoryVerseRef}</p>
				</div>
			</div>
		</div>

		<!-- Introduction -->
		<div class="mb-6 p-4 bg-white rounded-2xl shadow-sm">
			<p class="text-gray-700 text-sm leading-relaxed">{lesson.introduction}</p>
		</div>

		<!-- Today's Highlight -->
		{#if todayReading}
			<div class="mb-6 p-4 bg-primary/5 rounded-2xl border border-primary/10">
				<div class="flex items-center gap-2 mb-2">
					<span class="relative flex h-2.5 w-2.5">
						<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
						<span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
					</span>
					<p class="text-xs font-bold text-primary uppercase tracking-wider">Bacaan Hari Ini</p>
				</div>
				<h3 class="font-bold text-gray-800 text-sm">{todayReading.title}</h3>
				<p class="text-gray-600 text-xs mt-1 leading-relaxed">{todayReading.content}</p>
				{#if todayReading.bibleTexts}
					<div class="flex flex-wrap gap-1.5 mt-3">
						{#each todayReading.bibleTexts as text}
							<span class="bg-primary/10 text-primary text-xs font-medium px-2 py-0.5 rounded-full">{text}</span>
						{/each}
					</div>
				{/if}
			</div>
		{/if}

		<!-- Daily Readings -->
		<div class="mb-6">
			<h3 class="font-bold text-gray-800 mb-3">Bacaan Harian</h3>
			<div class="space-y-2">
				{#each lesson.readings as reading}
					{@const today = isToday(reading.day)}
					{@const past = isPast(reading.day, lesson)}
					<button
						onclick={() => toggleDay(reading.day)}
						class="w-full text-left rounded-2xl bg-white shadow-sm transition-all duration-200 hover:shadow-md
							{today ? 'ring-2 ring-primary/30' : ''}"
					>
						<div class="flex items-center gap-3 p-4">
							<div class="w-10 h-10 rounded-xl flex items-center justify-center text-lg
								{past ? 'bg-gray-100' : today ? 'bg-primary/10' : 'bg-emerald-50'}">
								{#if past}
									<span class="text-gray-400">✓</span>
								{:else}
									{dayIcons[reading.day] ?? '📖'}
								{/if}
							</div>
							<div class="flex-1 min-w-0">
								<div class="flex items-center gap-2">
									<span class="text-xs font-bold {today ? 'text-primary' : 'text-gray-500'}">{reading.day}, {reading.date}</span>
									{#if today}
										<span class="bg-primary text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">HARI INI</span>
									{/if}
								</div>
								<h4 class="font-bold text-gray-800 text-sm mt-0.5">{reading.title}</h4>
							</div>
							<span class="text-gray-300 transition-transform duration-200 {expandedDay === reading.day ? 'rotate-90' : ''}">›</span>
						</div>

						{#if expandedDay === reading.day}
							<div class="px-4 pb-4 border-t border-gray-100 pt-3">
								<p class="text-gray-600 text-sm leading-relaxed">{reading.content}</p>
								{#if reading.bibleTexts}
									<div class="flex flex-wrap gap-1.5 mt-3">
										{#each reading.bibleTexts as text}
											<span class="bg-emerald-50 text-emerald-700 text-xs font-medium px-2.5 py-1 rounded-full">{text}</span>
										{/each}
									</div>
								{/if}
							</div>
						{/if}
					</button>
				{/each}
			</div>
		</div>

		<!-- Discussion Questions -->
		<div class="mb-8">
			<h3 class="font-bold text-gray-800 mb-3">Pertanyaan Diskusi</h3>
			<div class="bg-white rounded-2xl shadow-sm p-5 space-y-4">
				{#each lesson.discussionQuestions as question, i}
					<div class="flex gap-3">
						<span class="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center mt-0.5">
							{i + 1}
						</span>
						<p class="text-gray-700 text-sm leading-relaxed">{question}</p>
					</div>
				{/each}
			</div>
		</div>

		<!-- Quarter Info -->
		<div class="mb-6 text-center">
			<p class="text-gray-400 text-xs">{lesson.quarter} — {lesson.quarterTitle}</p>
		</div>
	{:else}
		<div class="text-center py-12">
			<span class="text-4xl">📅</span>
			<p class="text-gray-500 mt-3">Belum ada pelajaran untuk minggu ini.</p>
		</div>
	{/if}
</div>
