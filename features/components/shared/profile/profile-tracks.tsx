'use client';

import { cn } from '@/features/lib/utils';
import React from 'react';
import { Container } from '../container';
import { Title } from '../title';
import { TracksItem } from './../tracks-item';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/grid';

import { Grid } from 'swiper/modules';

type Props = {
  className?: string;
};

export const ProfileTracks: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('py-[50px] bg-primary', className)}>
      <Container>
        <div className="flex flex-col items-center gap-8">
          <Title
            text="Tracks"
            size="lg"
            className="text-white text-left self-start"
          />

          <div className="w-full">
            {/* {[...Array(length)].map((track, idx) => (
              <TracksItem
                key={idx}
                title={''}
                author={''}
                duration={0}
                loading={false}
              />
            ))} */}
            <Swiper
              slidesPerView={3}
              grid={{
                rows: 3,
              }}
              modules={[Grid]}
              className="tracks-swiper"
            >
              {[...Array(12)].map((track, idx) => (
                <SwiperSlide key={idx}>
                  <TracksItem
                    title={''}
                    author={''}
                    duration={0}
                    loading={false}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </Container>
    </div>
  );
};
