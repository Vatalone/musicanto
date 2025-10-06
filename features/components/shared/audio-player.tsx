'use client';

import { cn } from '@/features/lib/utils';
import React, { useState } from 'react';
import {
  EllipsisVertical,
  Heart,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import { AudioPlayerInfo } from './audio-player-info';
import { AudioPlayerFunc } from './audio-player-func';
import { AudioPlayerExtra } from './audio-player-extra';

interface Props {
  className?: string;
  id: number;
}

export const AudioPlayer: React.FC<Props> = ({ id, className }) => {
  const [liked, setLiked] = useState(false);

  const track = {
    title: '',
    author: '',
    imageUrl: '',
    duration: 0,
  };

  return (
    <>
      <div
        className={cn(
          'fixed top-[72px] left-0 w-full py-3 px-20 bg-zinc-900 z-40 shadow-[0px_10px_20px_0px_rgba(0,0,0,0.3)]',
          className,
        )}
      >
        <div className="flex items-center justify-between h-full">
          {/* Информация */}
          <AudioPlayerInfo
            image={track.imageUrl}
            title={track.title}
            author={track.author}
          />
          {/* Функционал */}
          <AudioPlayerFunc duration={track.duration} />
          {/* Дополнительно */}
          <AudioPlayerExtra liked={liked} setLiked={setLiked} />
        </div>
      </div>
    </>
  );
};
