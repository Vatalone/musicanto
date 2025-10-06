import { cn } from '@/features/lib/utils';
import React from 'react';
import {
  CollectionItemCard,
  CollectionItemLyrics,
  CollectionItemSimilar,
} from '..';

type Props = {
  className?: string;
  id: string;
};

export const CollectionItem: React.FC<Props> = ({ className, id }) => {
  return (
    <div
      className={cn(
        'bg-zinc-900 min-h-[600px] rounded-md p-14 flex justify-between gap-20',
        className,
      )}
    >
      {/* Карточка песни */}
      <CollectionItemCard track={undefined} />

      {/* Текст песни */}
      <CollectionItemLyrics text={''} />

      {/* Похожие песни */}
      <CollectionItemSimilar tracks={undefined} />
    </div>
  );
};
