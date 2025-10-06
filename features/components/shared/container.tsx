import { cn } from '@/features/lib/utils';
import React from 'react';

interface Props {
  className?: string;
}

export const Container: React.FC<React.PropsWithChildren<Props>> = ({
  children,
  className,
}) => {
  return (
    <div className={cn('max-w-[1200px] mx-auto', className)}>{children}</div>
  );
};
