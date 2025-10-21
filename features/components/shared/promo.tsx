import { cn } from '@/features/lib/utils';
import React from 'react';
import { Container } from './container';
import { Title } from './title';
import Image from 'next/image';

import image from '@/public/images/hero-image.png';
import { Button } from '../ui';
import { LockOpen } from 'lucide-react';

type Props = {
  className?: string;
};

export const Promo: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('py-[100px]', className)}>
      <Container>
        <div className="bg-gradient-to-r from-primary to-zinc-900 px-10 py-8 text-white flex justify-between rounded-md relative overflow-hidden">
          <div className="flex flex-col gap-5 max-w-[600px]">
            <Title text="Create an account" size="xl" />
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Voluptatem distinctio, perferendis officiis neque fugit eos
              impedit veritatis unde, nemo quaerat nobis minus. Iste sunt vero
              dignissimos ducimus laboriosam distinctio dolorem eveniet modi!
              Dolores sunt voluptates amet, veritatis itaque id in quibusdam
              necessitatibus
            </p>
            <Button
              variant={'outline'}
              size={'lg'}
              className="group relative w-60"
            >
              <p className="text-[14px] group-hover:opacity-0 transition-all">
                Sign in
              </p>
              <LockOpen
                color="white"
                className="absolute opacity-100 right-0 top-[50%] -translate-y-[50%] group-hover:right-4 transition-all"
              />
            </Button>
          </div>
          <div className="absolute bottom-0 -right-28">
            <Image src={image} alt={''} width={500} height={500} />
          </div>
        </div>
      </Container>
    </div>
  );
};
