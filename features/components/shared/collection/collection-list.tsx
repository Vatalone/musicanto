import { cn } from '@/features/lib/utils';
import React from 'react';
import { AlbumnsItem, TracksItem } from '..';

type Props = {
  className?: string;
  typeOfList: boolean;
  tracks: any[];
  albumns: any[];
};

export const CollectionList: React.FC<Props> = ({ className, typeOfList }) => {
  return (
    <div
      className={cn('w-5/6 bg-zinc-900 p-4 rounded-sm h-[600px]', className)}
    >
      {typeOfList && (
        <div className="flex flex-col w-full gap-2 scrollbar overflow-auto h-full pr-4">
          {[...Array(9)].map((track, idx) => (
            <TracksItem
              key={idx}
              title={''}
              author={''}
              duration={0}
              className="bg-white text-zinc-900"
            />
          ))}
        </div>
      )}
      {!typeOfList && (
        <div className="grid grid-cols-[1fr_1fr_1fr] w-full gap-3 scrollbar overflow-auto h-full pr-4">
          {[...Array(9)].map((track, idx) => (
            <AlbumnsItem title={''} author={''} key={idx} />
          ))}
        </div>
      )}
    </div>
  );
};
