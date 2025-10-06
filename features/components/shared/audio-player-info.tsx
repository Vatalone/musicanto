import { cn } from '@/features/lib/utils';
import { Play, SkipBack, SkipForward } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

interface Props {
  className?: string;
  image?: string;
  title: string;
  author: string;
}

export const AudioPlayerInfo: React.FC<Props> = ({
  className,
  image,
  title,
  author,
}) => {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <img
        src="https://sun58-2.userapi.com/impg/F0G_yxyYcov_9jPp6-Tr_NjAbbt8HYPni_dT4A/AbFx0HmQ3PM.jpg?size=160x160&quality=95&sign=dfb23a42f7a779f37efeeb18f9f5bf1f&type=audio"
        alt=""
        className="w-10 h-10 rounded-[5px]"
      />
      <div className="text-white flex flex-col gap-1">
        <Link href={`/${''}`} className="text-sm font-bold">
          {'ХУДРИЧ prod. by CAKEBOY'}
        </Link>
        <Link href={`/${''}`} className="text-xs text-zinc-500">
          {'GONE.Fludd'}
        </Link>
      </div>
      <div className="flex items-center gap-4 ml-10">
        <button className="w-6 h-6 rounded-full bg-white flex justify-center items-center hover:scale-110 transition">
          <SkipBack fill="black" size={14} />
        </button>
        <button className="w-8 h-8 rounded-full bg-white flex justify-center items-center hover:scale-110 transition">
          <Play fill="black" size={18} />
        </button>
        <button className="w-6 h-6 rounded-full bg-white flex justify-center items-center hover:scale-110 transition">
          <SkipForward fill="black" size={14} />
        </button>
      </div>
    </div>
  );
};
