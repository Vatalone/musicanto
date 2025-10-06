'use client';

import { cn } from '@/features/lib/utils';
import React from 'react';
import { CollectionFilterGenres, Title } from '..';
import { Input, Switch } from '../../ui';

type Props = {
  className?: string;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  setTypeOfList: React.Dispatch<React.SetStateAction<boolean>>;
  typeOfList: boolean;
};

export const CollectionFilter: React.FC<Props> = ({
  className,
  search,
  setSearch,
  typeOfList,
  setTypeOfList,
}) => {
  return (
    <div className={cn('w-1/6 bg-primary p-4 rounded-sm', className)}>
      <div className="flex flex-col gap-2.5">
        <Title text="Filters" size="sm" />
        <div className="p-1 bg-white rounded-sm flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <Switch
              onCheckedChange={() => setTypeOfList(prev => !prev)}
              checked={typeOfList}
              className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-primary"
            />
            <p className="text-zinc-900 font-extrabold">
              {typeOfList ? 'Tracks' : 'Albumns'}
            </p>
          </div>
          <Input
            className="text-zinc-900"
            type="text"
            placeholder="Song..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <CollectionFilterGenres items={[]} />
        </div>
      </div>
    </div>
  );
};
