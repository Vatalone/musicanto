import { cn } from '@/features/lib/utils';
import React from 'react';
import { Container } from '../container';
import { Title } from '../title';
import { ProfilePresentDecoration } from './profile-present-decoration';

type Props = {
  className?: string;
};

export const ProfilePresent: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('pb-[50px] relative', className)}>
      <div className="relative">
        <img
          src="https://i.pinimg.com/736x/f3/50/60/f35060f7a2cecfa1ba21b7baa8111b2f.jpg"
          alt=""
          className="w-full h-72 object-cover"
        />
        <Title
          text="Musicant"
          size="xl"
          className="absolute top-16 left-5 text-white uppercase font-bold text"
        />
      </div>
      <Container>
        <div className="flex flex-col items-center gap-10">
          <img
            src="https://i.pinimg.com/736x/0d/c2/ba/0dc2ba266376aa89db18cab72663bd22.jpg"
            alt=""
            className="rounded-full w-[300px] h-[300px] object-cover mt-[-100px] relative z-[2] shadow-xl"
          />
          <Title text="Pepel Nahudi" size="lg" />
          <div className="flex items-center gap-6 justify-center">
            <button className="flex items-center gap-2">
              <span className="text-xl font-semibold">10</span>follows
            </button>
            <div className="w-[1px] h-[20px] bg-primary"></div>
            <button className="flex items-center gap-2">
              <span className="text-xl font-semibold">20</span>followers
            </button>
          </div>
          <p className="text-center max-w-2xl text-lg">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. At
            explicabo expedita ratione totam esse, et ea nulla. Libero pariatur
            quos aliquid dolore quis, eligendi quae voluptas veniam unde laborum
            facere voluptatem quisquam ea officiis maiores natus, cupiditate
            harum, possimus aliquam! Perferendis inventore consectetur
            temporibus eos iure? Nihil asperiores possimus corrupti laborum.
            Harum molestias, nemo nesciunt velit quo dolorum, numquam pariatur
          </p>
        </div>
      </Container>

      {/* Decoration blocks */}
      <ProfilePresentDecoration />
    </div>
  );
};
