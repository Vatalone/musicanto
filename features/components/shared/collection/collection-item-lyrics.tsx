import React from 'react';
import { Title } from '../title';
import { cn } from '@/features/lib/utils';

type Props = {
  className?: string;
  text: string;
};

export const CollectionItemLyrics: React.FC<Props> = ({ className, text }) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center text-white bg-primary px-4 py-4 rounded-sm w-[300px] gap-2 max-h-[488px]',
        className,
      )}
    >
      <Title size="md" text="Lyrics" />
      <p className="text-center overflow-auto scrollbar pr-3 green-text">
        Lorem ipsum dolor sit amet.
        <br />
        Lorem ipsum
        <br />
        Lorem ipsum dolor
        <br />
        Lorem ipsum dolor sit amet.
        <br />
        Lorem ipsum amet.
        <br />
      </p>
    </div>
  );
};
