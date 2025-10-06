'use client';

import { cn } from '@/features/lib/utils';
import React, { useState } from 'react';
import { Container } from '../container';
import { Title } from '../title';
import { Button } from '../../ui';
import { AlbumnsItem } from '../albumns-item';
import { Swiper, SwiperSlide } from 'swiper/react';

type Props = {
  className?: string;
};

export const ProfileLists: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('bg-white py-[50px] min-h-[650px]', className)}>
      <Container>
        <div className="flex flex-col items-center gap-8">
          <Title
            text="Playlists"
            size="lg"
            className="text-primary text-left self-start"
          />
          <div className="w-full">
            <Swiper slidesPerView={3} spaceBetween={30}>
              {[...Array(9)].map((playlist, idx) => (
                <SwiperSlide key={idx}>
                  {({ isActive }) => (
                    <AlbumnsItem title={''} author={''} isActive={isActive} />
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </Container>
    </div>
  );
};
