'use client';
import { cn } from '@/features/lib/utils';
import React from 'react';
import { AlbumnsItem, TracksItem } from '..';
import { Input } from '../../ui';
import { SearchIcon, Send } from 'lucide-react';

type Props = {
  className?: string;
  typeOfList: boolean;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  tracks: any[];
  albumns: any[];
};

export const CollectionList: React.FC<Props> = ({
  className,
  typeOfList,
  search,
  setSearch,
}) => {
  return (
    <div className="flex flex-col gap-2 w-2/3">
      <div className="relative">
        <Input
          className="text-white rounded-sm bg-zinc-900"
          type="text"
          placeholder="Song..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        {search.length ? (
          <Send
            className="absolute top-[50%] right-2 -translate-y-[50%] cursor-pointer"
            size={18}
          />
        ) : (
          <SearchIcon
            className="absolute top-[50%] right-2 -translate-y-[50%] cursor-pointer"
            size={18}
          />
        )}

        {search.length ? (
          <div className="absolute z-10 left-0 top-11 w-full bg-zinc-900 shadow-lg rounded-sm text-white py-5 overflow-hidden flex flex-col gap-1">
            {[...Array(4)].map((el, idx) => (
              <p
                key={idx}
                className="transition-colors hover:bg-white hover:text-primary px-3"
              >
                SO EXPENSIVE by Pepel Nahudi
              </p>
            ))}
          </div>
        ) : (
          <></>
        )}
      </div>
      <div className={cn('bg-zinc-900 p-4 rounded-sm h-[600px]', className)}>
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
              <AlbumnsItem title={''} author={''} key={idx} isActive={false} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
