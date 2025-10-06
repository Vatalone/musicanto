import { cn } from '@/features/lib/utils';
import Link from 'next/link';
import React from 'react';

type Props = {
  className?: string;
  title: string;
  link: string;
  imageUrl: string;
};

export const ChartsItem: React.FC<Props> = ({
  className,
  imageUrl,
  title,
  link,
}) => {
  return (
    <div
      className={cn(
        'rounded-md overflow-hidden relative h-[280px] group',
        className,
      )}
    >
      <img
        src={imageUrl}
        alt=""
        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
      />
      <p className="absolute z-[2] left-[50%] bottom-4 -translate-x-[50%] flex flex-col gap-1 text-white font-bold">
        {title}
      </p>
      <div className="absolute w-full h-full top-0 left-0 bg-gradient-to-b from-transparent to-zinc-900 z-0"></div>
      <Link href={link} className="absolute top-0 left-0 w-full h-full z-[2]" />
    </div>
  );
};
