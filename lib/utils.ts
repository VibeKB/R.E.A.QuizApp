import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export function calculateAccuracy(correct: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}

export function getDifficultyColor(difficulty: number): string {
  switch (difficulty) {
    case 1: return 'text-green-600 bg-green-100';
    case 2: return 'text-blue-600 bg-blue-100';
    case 3: return 'text-yellow-600 bg-yellow-100';
    case 4: return 'text-orange-600 bg-orange-100';
    case 5: return 'text-red-600 bg-red-100';
    default: return 'text-gray-600 bg-gray-100';
  }
}

export function getDifficultyText(difficulty: number): string {
  switch (difficulty) {
    case 1: return '쉬움';
    case 2: return '보통';
    case 3: return '어려움';
    case 4: return '매우 어려움';
    case 5: return '최고 난이도';
    default: return '알 수 없음';
  }
}

export function getTopicColor(topic: string): string {
  switch (topic) {
    case '법률행위': return 'bg-purple-100 text-purple-800';
    case '물권법': return 'bg-blue-100 text-blue-800';
    case '계약법': return 'bg-green-100 text-green-800';
    case '민사특별법': return 'bg-orange-100 text-orange-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateSessionId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
