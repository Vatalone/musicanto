import { cn } from '@/features/lib/utils';
import React from 'react';
import { Skeleton } from '../ui';
import { Play } from 'lucide-react';
import Link from 'next/link';

type Props = {
  className?: string;
  title: string;
  author: string;
  imageUrl?: string;
  duration: number;
  loading?: boolean;
};

export const TracksItem: React.FC<Props> = ({
  className,
  title,
  author,
  imageUrl,
  duration,
  loading,
}) => {
  return (
    <>
      {!loading ? (
        <div
          className={cn(
            'bg-zinc-900 text-white py-2 px-4 rounded-[5px] flex items-center justify-between cursor-pointer group',
            className,
          )}
        >
          <div className="flex items-center gap-5">
            <div className="w-[50px] h-[50px] relative">
              <img
                src="https://sun58-2.userapi.com/impg/pyjRE5iRGx0PSNXSpP9A-u9aUuckJvjVyVcPCw/k2bNH4MsWDI.jpg?size=300x300&quality=95&sign=9313a5abb0236f879dacc371868c5630&type=audio"
                className="rounded-sm w-full h-full object-cover"
              />
              <div className="w-full h-full absolute top-0 left-0 rounded-sm opacity-0 bg-black/50 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-[27px] h-[27px] flex items-center justify-center bg-white rounded-full absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] opacity-0 group-hover:opacity-100 transition-opacity">
                <Play color="black" fill="black" className="w-3/5 h-3/5" />
              </div>
            </div>

            <div className="flex flex-col">
              <Link
                href={`/collection/${123}`}
                className="hover:underline transition-all"
              >
                HUYOMAYO
              </Link>
              <Link
                href={`/profile/${123}`}
                className="text-sm text-zinc-500 hover:underline transition-all"
              >
                Pepel Nahudi
              </Link>
            </div>
          </div>
          <div className="text-[12px] text-zinc-500">1:48</div>
        </div>
      ) : (
        <Skeleton className="h-[66px] bg-slate-300/10" />
      )}
    </>
  );
};
