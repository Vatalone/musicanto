'use client';

import React, { useState } from 'react';
import { Container } from '../container';
import { cn } from '@/features/lib/utils';
import { Title } from '../title';
import { TracksItem } from '../tracks-item';
import { AlbumnsItem } from '../albumns-item';
import { CollectionFilter } from './collection-filter';
import { CollectionList } from './collection-list';

type Props = {
  className?: string;
};

export const Collection: React.FC<Props> = ({ className }) => {
  const [typeOfList, setTypeOfList] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  return (
    <div className={cn('py-[50px] min-h-screen', className)}>
      <Container>
        <div className="flex flex-col items-center gap-8">
          <Title text="Collection" size="lg" className="self-start" />
          <div className="flex items-start gap-10 w-full text-white">
            <CollectionFilter
              search={search}
              setSearch={setSearch}
              setTypeOfList={setTypeOfList}
              typeOfList={typeOfList}
            />
            <CollectionList typeOfList={typeOfList} tracks={[]} albumns={[]} />
          </div>
        </div>
      </Container>
    </div>
  );
};
