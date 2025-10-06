'use client';

import { cn } from '@/features/lib/utils';
import React, { useState } from 'react';
import { AuthModal, Container, HeaderNavigation } from '.';
import Link from 'next/link';
import { Button } from '../ui';
import { LockOpen } from 'lucide-react';

interface Props {
  className?: string;
  type?: 'main' | 'default';
}

export const Header: React.FC<Props> = ({ className, type = 'default' }) => {
  const [openModal, setOpenModal] = useState<boolean>(false);

  return (
    <div
      className={cn(
        'bg-primary py-4 text-white fixed top-0 w-full z-50',
        className,
      )}
    >
      <Container>
        <div className="flex justify-between items-center">
          {/* Логотип */}
          <div className="text-xl outline-none">
            <Link href={'/'}>
              <h1 className="rocksalt">MUSICANTO</h1>
            </Link>
          </div>

          {/* Навигация */}
          {type === 'main' && <HeaderNavigation />}

          {/* Кнопка регистрации */}
          <Button
            variant={'outline'}
            size={'lg'}
            className="group relative"
            onClick={() => setOpenModal(true)}
          >
            <p className="text-[14px] group-hover:opacity-0 transition-all">
              Log in
            </p>
            <LockOpen
              color="white"
              className="absolute opacity-100 right-0 top-[50%] -translate-y-[50%] group-hover:right-4 transition-all"
            />
          </Button>
          <AuthModal open={openModal} onClose={() => setOpenModal(false)} />
        </div>
      </Container>
    </div>
  );
};
