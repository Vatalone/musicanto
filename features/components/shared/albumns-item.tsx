import { cn } from '@/features/lib/utils';
import React from 'react';

type Props = {
  className?: string;
  title: string;
  author: string;
  imageUrl?: string;
  isActive: boolean;
};

export const AlbumnsItem: React.FC<Props> = ({
  className,
  title,
  author,
  imageUrl,
  isActive,
}) => {
  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <img
        src="https://sun58-2.userapi.com/impg/pyjRE5iRGx0PSNXSpP9A-u9aUuckJvjVyVcPCw/k2bNH4MsWDI.jpg?size=300x300&quality=95&sign=9313a5abb0236f879dacc371868c5630&type=audio"
        alt=""
        className={`w-4/5 h-4/5 object-cover rounded-sm ${isActive ? 'w-full h-full transition-all' : ''}`}
      />
      <div className="flex flex-col items-center">
        <p className="text-xl font-semibold">AUTUMN BLUES</p>
        <p>Pepel Nahudi</p>
      </div>
    </div>
  );
};
