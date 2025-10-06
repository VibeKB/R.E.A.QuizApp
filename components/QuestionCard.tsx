'use client';

import { Question } from '@/schemas/question';
import { cn, getDifficultyColor, getTopicColor } from '@/lib/utils';
import { Bookmark } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  isBookmarked?: boolean;
  onBookmark?: (questionId: string) => void;
  className?: string;
}

export function QuestionCard({ 
  question, 
  isBookmarked = false, 
  onBookmark,
  className 
}: QuestionCardProps) {
  return (
    <div className={cn(
      'bg-white rounded-lg border border-gray-200 p-4 shadow-sm',
      className
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={cn(
            'px-2 py-1 rounded-full text-xs font-medium',
            getTopicColor(question.topic)
          )}>
            {question.topic}
          </span>
          <span className={cn(
            'px-2 py-1 rounded-full text-xs font-medium',
            getDifficultyColor(question.difficulty)
          )}>
            {question.difficulty}단계
          </span>
        </div>
        
        {onBookmark && (
          <button
            onClick={() => onBookmark(question.id)}
            className={cn(
              'p-1 rounded-full transition-colors',
              isBookmarked 
                ? 'text-yellow-500 hover:text-yellow-600' 
                : 'text-gray-400 hover:text-yellow-500'
            )}
          >
            <Bookmark 
              size={16} 
              className={isBookmarked ? 'fill-current' : ''} 
            />
          </button>
        )}
      </div>

      <div className="mb-3">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <span>{question.subtopic}</span>
        </div>
        
        <h3 className="text-lg font-medium text-gray-900 leading-relaxed">
          {question.stem}
        </h3>
      </div>

      {question.type === 'MCQ' && question.choices && (
        <div className="space-y-2">
          {question.choices.map((choice, index) => (
            <div
              key={index}
              className="p-3 bg-gray-50 rounded-lg text-sm text-gray-700"
            >
              {String.fromCharCode(65 + index)}. {choice}
            </div>
          ))}
        </div>
      )}

      {question.type === 'OX' && (
        <div className="flex gap-3">
          <div className="flex-1 p-3 bg-gray-50 rounded-lg text-center text-sm font-medium">
            O (맞음)
          </div>
          <div className="flex-1 p-3 bg-gray-50 rounded-lg text-center text-sm font-medium">
            X (틀림)
          </div>
        </div>
      )}

      {question.type === 'FILL' && (
        <div className="p-3 bg-gray-50 rounded-lg">
          <div className="text-sm text-gray-600 mb-2">정답 입력</div>
          <div className="h-10 border border-gray-300 rounded bg-white"></div>
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-1">
        {question.tags.map((tag, index) => (
          <span
            key={index}
            className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
