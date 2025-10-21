import { cn } from '@/features/lib/utils';
import React from 'react';

interface Props {
  className?: string;
}

export const HeaderNavigation: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('flex items-center gap-6', className)}>
      <a href="#tops" className="relative inline-block transition-all group">
        tops
        <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-white transition-all duration-300 ease-in-out group-hover:w-full"></span>
      </a>
      <a href="#charts" className="relative inline-block transition-all group">
        charts
        <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-white transition-all duration-300 ease-in-out group-hover:w-full"></span>
      </a>
      <a href="#about" className="relative inline-block transition-all group">
        about
        <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-white transition-all duration-300 ease-in-out group-hover:w-full"></span>
      </a>
    </div>
  );
};
