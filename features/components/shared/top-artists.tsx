'use client';

import React from 'react';
import { Container } from './container';
import { cn } from '@/features/lib/utils';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, EffectFade, Autoplay, Mousewheel } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

import { Title } from './title';

type Props = {
  className?: string;
};

export const TopArtists: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('py-[100px] bg-primary', className)}>
      <Container>
        <div className="w-full">
          <Swiper
            modules={[Pagination, EffectFade, Autoplay, Mousewheel]}
            effect="fade"
            autoplay={{ delay: 5000 }}
            spaceBetween={50}
            slidesPerView={1}
            mousewheel={true}
            fadeEffect={{ crossFade: true }}
            loop={true}
            pagination={{ clickable: true }}
            onSwiper={swiper => console.log(swiper)}
          >
            <SwiperSlide>
              <div className="flex items-start gap-10 justify-center py-6 rounded-md bg-white">
                {/* Картинка */}
                <div className="w-[300px] h-[400px] rounded-md overflow-hidden">
                  <img
                    src="https://i.pinimg.com/736x/51/8e/a5/518ea541dc580177e640f982ccff6373.jpg"
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Описание */}
                <div className="flex flex-col gap-1 max-w-2xl text-black">
                  <Title size="md" text="Gone Fludd" className="rocksalt" />
                  <p>
                    Gone Fludd, born Alexander Buze in Murmansk, Russia, is a
                    rising star in the contemporary music scene, known for his
                    unique fusion of rap, trap, and pop-rap. He began his
                    musical journey in 2012, initially as a guitarist, before
                    shifting to songwriting and production. His breakthrough
                    came with the 2020 release of his debut album, &quot;Voodoo
                    Child,&quot; which showcased his innovative sound and
                    lyrical depth. In 2021, he released the mini-album &quot;Lil
                    Chill,&quot; which received critical acclaim and topped
                    charts on platforms like Apple Music. His music often
                    reflects personal experiences and societal issues,
                    resonating with a diverse audience. In December 2024, he
                    announced the formation of &quot;Glam Go Gang!&quot; with
                    fellow artists Iroh, Cakeboy, and Flipper Floyd, aiming to
                    explore new musical territories. His latest album,
                    &quot;Fluddality,&quot; released in September 2024, stirred
                    mixed reactions but quickly climbed the charts, solidifying
                    his status as a significant player in the modern music
                    landscape.
                  </p>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="flex items-start gap-10 justify-center py-6 rounded-md bg-white">
                {/* Картинка */}
                <div className="w-[300px] h-[400px] rounded-md overflow-hidden">
                  <img
                    src="https://lastfm.freetls.fastly.net/i/u/ar0/398a18958fa20f1a6f55d6826913cab4.jpg"
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Описание */}
                <div className="flex flex-col gap-1 max-w-2xl text-black">
                  <Title size="md" text="Pepel Nahudi" className="rocksalt" />
                  <p>
                    Pepel Nahudi, a talented artist from Tbilisi, Georgia,
                    gained widespread recognition with his hit song
                    &quot;HUYOMAYO.&quot; Blending traditional Georgian melodies
                    with contemporary hip-hop beats, Pepel&apos;s music reflects
                    his cultural heritage while appealing to a modern audience.
                    &quot;HUYOMAYO,&quot; released in 2022, quickly became a
                    viral sensation, celebrated for its catchy chorus and
                    infectious rhythm. The song&apos;s lyrics explore themes of
                    love, resilience, and the struggles of youth, resonating
                    deeply with listeners both in Georgia and abroad.
                    Pepel&apos;s unique style and charismatic performances have
                    earned him a dedicated fanbase, and he has been praised for
                    his ability to bridge the gap between traditional and modern
                    music. Following the success of &quot;HUYOMAYO,&quot; he
                    released his debut album, which further showcased his
                    artistic range and storytelling prowess. As Pepel Nahudi
                    continues to evolve as an artist, he remains committed
                  </p>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="flex items-start gap-10 justify-center py-6 rounded-md bg-white">
                {/* Картинка */}
                <div className="w-[300px] h-[400px] rounded-md overflow-hidden">
                  <img
                    src="https://avatars.yandex.net/get-music-content/5413882/013a0814.a.19926261-1/m1000x1000?webp=false"
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Описание */}
                <div className="flex flex-col gap-1 max-w-2xl text-black">
                  <Title size="md" text="Ailie" className="rocksalt" />
                  <p>
                    Ailie, a rising star in the music industry, hails from the
                    vibrant city of Dublin, Ireland. With a passion for music
                    that ignited in her childhood, she began writing songs at
                    the age of 12, drawing inspiration from her experiences and
                    the rich tapestry of Irish folklore. Her breakthrough came
                    in 2021 with the release of her debut single, &quot;Whispers
                    of the Wind,&quot; which showcased her ethereal voice and
                    poignant lyrics. The song quickly gained traction on
                    streaming platforms, earning her a dedicated fanbase. In
                    2023, Ailie released her first EP, &quot;Echoes of the
                    Heart,&quot; which further established her as a unique voice
                    in the indie-pop genre. Her music blends traditional
                    elements with modern sounds, creating a captivating
                    listening experience. With her enchanting melodies and
                    heartfelt storytelling, Ailie continues to captivate
                    audiences, and her journey is just beginning as she aims to
                    leave a lasting mark on the music scene.
                  </p>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </Container>
    </div>
  );
};
