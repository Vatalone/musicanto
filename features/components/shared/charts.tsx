import { cn } from '@/features/lib/utils';
import React from 'react';
import { ChartsItem, Container, Title } from '.';
import Link from 'next/link';

type Props = {
  className?: string;
};

export const Charts: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('py-[100px] bg-zinc-900', className)} id="charts">
      <Container>
        <div className="flex flex-col items-center gap-8">
          <Title size="lg" text="Charts" className="text-white rocksalt" />
          <div className="grid grid-cols-[1fr_1fr_1fr_1fr] w-full gap-5">
            <ChartsItem
              title={'Hip-Hop'}
              link={''}
              imageUrl={
                'https://i.pinimg.com/736x/10/87/8d/10878d1c90f7f14e7ca7ec7bdbf0f5c0.jpg'
              }
            />
            <ChartsItem
              title={'Hip-Hop'}
              link={''}
              imageUrl={
                'https://i.pinimg.com/736x/05/13/0d/05130d93a98d1f33949e5fed4312d21d.jpg'
              }
              className="col-span-2"
            />
            <ChartsItem
              title={'Hip-Hop'}
              link={''}
              imageUrl={
                'https://i.pinimg.com/736x/63/17/65/6317655004ad9ce939a8f3cb31c25c29.jpg'
              }
            />
            <ChartsItem
              title={'Hip-Hop'}
              link={''}
              imageUrl={
                'https://i.pinimg.com/736x/0f/cb/07/0fcb0742e02ea78323773c38ef45cdff.jpg'
              }
            />
            <ChartsItem
              title={'Hip-Hop'}
              link={''}
              imageUrl={
                'https://i.pinimg.com/736x/80/af/0d/80af0d121617139e0273016b12582232.jpg'
              }
            />
            <ChartsItem
              title={'Hip-Hop'}
              link={''}
              imageUrl={
                'https://i.pinimg.com/736x/4b/21/0f/4b210fcdbde64f4966f69de27b04bbd2.jpg'
              }
              className="col-span-2"
            />
          </div>
          <Link
            href={'/collection'}
            className="px-12 py-2 text-white border border-white hover:bg-white hover:text-zinc-900 transition-colors"
          >
            MORE
          </Link>
        </div>
      </Container>
    </div>
  );
};
