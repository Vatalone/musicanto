'use client';

import { cn } from '@/features/lib/utils';
import React from 'react';
import { Container } from '../container';
import Stories from 'react-insta-stories';

type Props = {
  className?: string;
};

const stories = [
  {
    url: 'https://i.pinimg.com/736x/9b/b8/36/9bb836879091a6d43431eba6215b76ea.jpg',
  },
  {
    url: 'https://i.pinimg.com/736x/11/46/72/11467274e31815329c51ea1a87059679.jpg',
  },
  {
    url: 'https://i.pinimg.com/736x/11/46/72/11467274e31815329c51ea1a87059679.jpg',
  },
];

export const ProfileStories: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('bg-zinc-900 py-[50px]', className)}>
      <Container>
        <div className="flex gap-5 items-center">
          {stories.map((story, idx) => (
            <div className="w-[400px] h-[600px] bg-white" key={idx}></div>
          ))}
        </div>
      </Container>
    </div>
  );
};
