import { cn } from '@/features/lib/utils';
import React from 'react';
import { Container } from './container';
import Link from 'next/link';

type Props = {
  className?: string;
};

export const Footer: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('bg-zinc-900 text-white py-[50px]', className)}>
      <Container>
        <div className="flex justify-between items-center">
          <div className="text-2xl outline-none">
            <Link href={'/'}>
              <h1 className="rocksalt">MUSICANTO</h1>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
};
