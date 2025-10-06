import { cn } from '@/features/lib/utils';
import { EllipsisVertical, Heart, Volume2 } from 'lucide-react';
import React, { Dispatch, SetStateAction } from 'react';

interface Props {
  className?: string;
  liked: boolean;
  setLiked: Dispatch<SetStateAction<boolean>>;
}

export const AudioPlayerExtra: React.FC<Props> = ({
  className,
  liked,
  setLiked,
}) => {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      <div className="flex items-center gap-1">
        <button className="hover:-translate-y-1 transition">
          <Volume2 color="white" size={20} />
        </button>
        <div className="w-20 h-[2px] rounded-[2px] bg-white cursor-pointer"></div>
      </div>
      <button
        onClick={() => setLiked(prev => !prev)}
        className="hover:-translate-y-1 transition"
      >
        <Heart
          color="white"
          size={20}
          fill={!liked ? '#18181b' : 'white'}
          className={`${liked && 'animate-bounce-min'}`}
        />
      </button>
    </div>
  );
};
