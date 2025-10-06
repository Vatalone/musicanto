import { Crown, Play } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

type Props = {
  className?: string;
  title: string;
  author: string;
  isWinner?: boolean;
  position: number;
  imageUrl?: string;
};

export const TopTracksItem: React.FC<Props> = ({
  className,
  title,
  author,
  isWinner = false,
  position,
  imageUrl,
}) => {
  return (
    <>
      <div
        className={`flex items-center gap-4 ${!isWinner && 'flex-col-reverse'}`}
      >
        {isWinner ? (
          <div className="flex flex-col items-center">
            <Crown color="#1d2c17" width={80} height={80} />
            <h6 className="text-[150px] leading-none text-primary">1</h6>
          </div>
        ) : (
          <div className="text-white bg-primary rounded-full py-2 px-4">
            <h1 className="text-[40px] leading-none">{position}</h1>
          </div>
        )}

        <div
          className={`rounded-md overflow-hidden relative ${isWinner ? 'w-[250px] h-[400px]' : 'w-[200px] h-[350px]'}`}
        >
          <img src={imageUrl} alt="" className="w-full h-full object-cover" />
          {/* Play Button */}
          <button className="z-[2] absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] p-8 rounded-full bg-zinc-900 opacity-40 flex items-center justify-center hover:opacity-80 transition-opacity">
            <Play color="#ffffff" width={30} height={30} />
          </button>
          <div className="absolute z-[2] left-4 bottom-4 flex flex-col gap-1 text-white">
            <Link href={`/collection/${123}`} className="font-[600]">
              {title}
            </Link>
            <Link href={`/profile/${123}`} className="font-[600]">
              {author}
            </Link>
          </div>
          <div className="absolute w-full h-full top-0 left-0 bg-gradient-to-b from-transparent to-zinc-900 z-0"></div>
        </div>
      </div>
    </>
  );
};
