'use client';

import React, { useState } from 'react';
import { Container } from '../container';
import { cn } from '@/features/lib/utils';
import { CollectionFilter } from './collection-filter';
import { CollectionList } from './collection-list';

type Props = {
  className?: string;
};

export const Collection: React.FC<Props> = ({ className }) => {
  const [typeOfList, setTypeOfList] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  return (
    <div className={cn('py-[200px] min-h-screen', className)}>
      <Container>
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-start gap-10 w-full text-white">
            <CollectionFilter
              setTypeOfList={setTypeOfList}
              typeOfList={typeOfList}
            />
            <CollectionList
              typeOfList={typeOfList}
              tracks={[]}
              albumns={[]}
              search={search}
              setSearch={setSearch}
            />
          </div>
        </div>
      </Container>
    </div>
  );
};
