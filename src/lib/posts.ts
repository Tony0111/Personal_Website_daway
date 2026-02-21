// Client-side types and helpers for blog list
// This file only contains types and pure functions - no server-side code (fs, path, etc.)

export interface PostMeta {
  slug: string;
  id: string;
  title: string;
  date: string;
  summary: string;
  category: string;
  tags: string[];
  coverImage?: string;
  series?: string;
  seriesOrder?: number;
}

export interface Post extends PostMeta {
  content: string;
}

// 从日期字符串提取月份，格式 "YY.MM"
export function getMonthFromDate(date: string): string {
  const d = new Date(date);
  const year = d.getFullYear().toString().slice(-2);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${year}.${month}`;
}

export interface TimelineMonth<T = PostMeta> {
  month: string;
  displayLabel: string;
  yearMonth: string;
  posts: T[];
}

export interface TimelineYear<T = PostMeta> {
  year: number;
  months: TimelineMonth<T>[];
}

export function groupPostsByYearAndMonth<T extends { date: string; id: string }>(
  postsData: T[]
): TimelineYear<T>[] {
  const grouped = new Map<string, T[]>();

  postsData.forEach((post) => {
    const [year, month] = post.date.split('-').slice(0, 2);
    const yearMonth = `${year}-${month}`;
    if (!grouped.has(yearMonth)) {
      grouped.set(yearMonth, []);
    }
    grouped.get(yearMonth)!.push(post);
  });

  const sorted = Array.from(grouped.entries()).sort((a, b) =>
    b[0].localeCompare(a[0])
  );

  const yearMap = new Map<number, TimelineMonth<T>>();
  sorted.forEach(([yearMonth, postList]) => {
    const [year, month] = yearMonth.split('-');
    const yearNum = parseInt(year);
    if (!yearMap.has(yearNum)) {
      yearMap.set(yearNum, []);
    }
    yearMap.get(yearNum)!.push({
      month,
      displayLabel: `${month}月`,
      yearMonth,
      posts: postList.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      ),
    });
  });

  const years = Array.from(yearMap.keys()).sort((a, b) => b - a);
  return years.map((year) => ({
    year,
    months: yearMap.get(year)!,
  }));
}

export function getUniqueMonths(postsData: PostMeta[]): string[] {
  const monthsSet = new Set<string>();
  postsData.forEach((post) => {
    monthsSet.add(getMonthFromDate(post.date));
  });
  return Array.from(monthsSet).sort((a, b) => {
    const [yearA, monthA] = a.split('.').map(Number);
    const [yearB, monthB] = b.split('.').map(Number);
    if (yearA !== yearB) return yearB - yearA;
    return monthB - monthA;
  });
}

export function getPostsByCategory(
  category: string,
  postsData: PostMeta[]
): PostMeta[] {
  if (category === '全部') return postsData;
  return postsData.filter((post) => post.category === category);
}
