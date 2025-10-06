import { cn } from '@/features/lib/utils';
import { CirclePlay, EllipsisVertical, Heart } from 'lucide-react';
import React from 'react';

type Props = {
  className?: string;
  track: any;
};

export const CollectionItemCard: React.FC<Props> = ({ className, track }) => {
  return (
    <div
      className={cn('text-white flex flex-col items-center gap-3', className)}
    >
      <img
        src="https://sun58-2.userapi.com/impg/pyjRE5iRGx0PSNXSpP9A-u9aUuckJvjVyVcPCw/k2bNH4MsWDI.jpg?size=300x300&quality=95&sign=9313a5abb0236f879dacc371868c5630&type=audio"
        alt=""
        className="w-80 h-80 object-cover rounded-sm"
      />
      <h4 className="text-3xl">HUYOMAYO</h4>
      <p>Pepel Nahudi</p>
      <div className="flex justify-between items-center w-full mt-4">
        <button>
          <Heart className="hover:scale-110 transition-transform" />
        </button>
        <button>
          <CirclePlay
            className="hover:scale-110 transition-transform"
            width={50}
            height={50}
          />
        </button>
        <button>
          <EllipsisVertical className="hover:scale-110 transition-transform" />
        </button>
      </div>
    </div>
  );
};
