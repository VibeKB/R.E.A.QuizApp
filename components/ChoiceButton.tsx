'use client';

import { cn } from '@/lib/utils';
import { CheckCircle, XCircle } from 'lucide-react';

interface ChoiceButtonProps {
  choice: string;
  index: number;
  isSelected?: boolean;
  isCorrect?: boolean;
  isWrong?: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export function ChoiceButton({
  choice,
  index,
  isSelected = false,
  isCorrect = false,
  isWrong = false,
  onClick,
  disabled = false,
}: ChoiceButtonProps) {
  const getButtonStyles = () => {
    if (disabled) {
      if (isCorrect) {
        return 'bg-green-100 border-green-500 text-green-800';
      }
      if (isWrong) {
        return 'bg-red-100 border-red-500 text-red-800';
      }
      return 'bg-gray-100 border-gray-300 text-gray-500';
    }
    
    if (isSelected) {
      return 'bg-blue-100 border-blue-500 text-blue-800';
    }
    
    return 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50';
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'w-full p-4 rounded-lg border-2 text-left transition-all duration-200',
        'flex items-center gap-3',
        getButtonStyles(),
        !disabled && 'hover:shadow-md'
      )}
    >
      <div className={cn(
        'w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-medium',
        isCorrect ? 'bg-green-500 border-green-500 text-white' :
        isWrong ? 'bg-red-500 border-red-500 text-white' :
        isSelected ? 'bg-blue-500 border-blue-500 text-white' :
        'bg-white border-gray-400 text-gray-600'
      )}>
        {String.fromCharCode(65 + index)}
      </div>
      
      <span className="flex-1">{choice}</span>
      
      {disabled && (
        <div className="flex-shrink-0">
          {isCorrect && <CheckCircle size={20} className="text-green-600" />}
          {isWrong && <XCircle size={20} className="text-red-600" />}
        </div>
      )}
    </button>
  );
}
