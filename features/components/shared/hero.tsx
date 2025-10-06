import React from 'react';
import { Container, Title } from '.';
import { cn } from '@/features/lib/utils';

interface Props {
  className?: string;
}

export const Hero: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('relative py-[300px] hero-bg', className)}>
      <Container>
        <div className="flex justify-start">
          {/* Текст */}
          <div className="flex flex-col gap-5 max-w-[600px] px-6 py-6 rounded-md bg-zinc-900">
            <Title size="xl" text="MUSICANTO" className="text-white" />
            <p className="text-white">
              Musicanto is your ultimate music streaming platform, offering a
              vast library of millions of tracks across various genres. Discover
              new artists, create personalized playlists, and enjoy high-quality
              audio streaming anytime, anywhere. With an intuitive interface and
              tailored recommendations, Musicanto makes it easy to explore your
              musical tastes and connect with friends. Join our community of
              music lovers and elevate your listening experience with exclusive
              content and features designed just for you. Whether you&apos;re at
              home or on the go, Musicanto brings the rhythm of the world to
              your fingertips.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
};
