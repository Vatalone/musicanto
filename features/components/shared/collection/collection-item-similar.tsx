import React from 'react';
import { Title, TracksItem } from '..';
import { cn } from '@/features/lib/utils';

type Props = {
  className?: string;
  tracks: any;
};

export const CollectionItemSimilar: React.FC<Props> = ({
  className,
  tracks,
}) => {
  return (
    <div
      className={cn(
        'bg-white p-4 flex flex-col items-center gap-2 rounded-sm w-[300px]',
        className,
      )}
    >
      <Title size="md" text="Similar" className="text-zinc-900" />
      <div className="flex flex-col w-full gap-1">
        {[...Array(6)].map((track, idx) => (
          <TracksItem key={idx} title={''} author={''} duration={0} />
        ))}
      </div>
    </div>
  );
};
