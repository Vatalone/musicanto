import { cn } from '@/features/lib/utils';
import React from 'react';

type Props = {
  size: 'sm' | 'md' | 'lg' | 'xl';
  text: string;
  className?: string;
};

export const Title: React.FC<Props> = ({ className, text, size }) => {
  return (
    <h1
      className={cn('leading-none', className, {
        'text-[24px]': size === 'sm',
        'text-[32px]': size === 'md',
        'text-[48px]': size === 'lg',
        'text-[64px]': size === 'xl',
      })}
    >
      {text}
    </h1>
  );
};
