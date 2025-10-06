import { cn } from '@/features/lib/utils';
import React from 'react';

interface Props {
  className?: string;
  duration: number;
}

export const AudioPlayerFunc: React.FC<Props> = ({ className, duration }) => {
  return (
    <div
      className={cn(
        'flex flex-row items-center justify-between gap-4 w-auto',
        className,
      )}
    >
      <div className="w-[600px] flex justify-between items-center">
        <div className="w-[90%] h-[2px] rounded-[2px] bg-white cursor-pointer"></div>
        <p className="text-white text-xs">{'1:38'}</p>
      </div>
    </div>
  );
};
