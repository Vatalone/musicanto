'use client';

import { cn } from '@/features/lib/utils';
import React from 'react';
import { CollectionFilterGenres, Title } from '..';
import { Switch } from '../../ui';

type Props = {
  className?: string;
  setTypeOfList: React.Dispatch<React.SetStateAction<boolean>>;
  typeOfList: boolean;
};

export const CollectionFilter: React.FC<Props> = ({
  className,
  typeOfList,
  setTypeOfList,
}) => {
  return (
    <div className={cn('w-1/3 bg-primary p-4 rounded-sm', className)}>
      <div className="flex flex-col gap-2.5">
        <Title text="Filters" size="sm" className="rocksalt" />
        <div className="p-1 bg-white rounded-sm flex flex-col gap-2">
          <div className="flex items-center gap-3 justify-center">
            <p
              className={` font-extrabold ${typeOfList ? 'text-zinc-400' : 'text-zinc-900'}`}
            >
              Albumns
            </p>
            <Switch
              onCheckedChange={() => setTypeOfList(prev => !prev)}
              checked={typeOfList}
              className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-primary"
            />
            <p
              className={` font-extrabold ${typeOfList ? 'text-zinc-900' : 'text-zinc-400'}`}
            >
              Tracks
            </p>
          </div>
          <CollectionFilterGenres items={[]} />
        </div>
      </div>
    </div>
  );
};
