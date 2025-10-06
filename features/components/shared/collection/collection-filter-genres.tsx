'use client';

import React, { useState } from 'react';
import { Checkbox } from '../../ui';
import { cn } from '@/features/lib/utils';

type Props = {
  className?: string;
  items: any[];
};

export const CollectionFilterGenres: React.FC<Props> = ({
  className,
  items,
}) => {
  const [showAll, setShowAll] = useState<'Shown' | 'Hiden'>('Hiden');
  const colors = [
    'bg-gradient-to-br from-pink-300 to-purple-700',
    'bg-gradient-to-br from-orange-300 to-pink-700',
    'bg-gradient-to-br from-blue-400 to-indigo-900',
  ];
  const happyness = ['Usual', 'Happy', 'Sad'];
  return (
    <div
      className={cn(
        'flex items-center justify-center gap-1 text-zinc-900 p-2 text-sm border border-primary rounded-sm',
        className,
      )}
    >
      {showAll === 'Hiden'
        ? [...Array(3)].map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-center text-white w-20 h-20 rounded-sm ${colors[idx]} `}
            >
              <p>{happyness[idx]}</p>
            </div>
          ))
        : [...Array(9)].map((item, idx) => (
            <label key={idx} className="flex items-center gap-2 text-zinc-600">
              <Checkbox />
              <p>Hip-hop</p>
            </label>
          ))}

      {/* {showAll === 'Hiden' ? (
        <button
          className="text-[12px] font-[900] text-primary"
          onClick={() => setShowAll('Shown')}
        >
          Show All
        </button>
      ) : (
        <button
          className="text-[12px] font-[900] text-primary"
          onClick={() => setShowAll('Hiden')}
        >
          Hide
        </button>
      )} */}
    </div>
  );
};
