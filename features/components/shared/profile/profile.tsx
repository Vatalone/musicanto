import { cn } from '@/features/lib/utils';
import React from 'react';
import {
  ProfileStories,
  ProfilePresent,
  ProfileTracks,
  ProfileLists,
} from '..';

type Props = {
  className?: string;
  type: 'user' | 'musicant';
};

export const Profile: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('', className)}>
      <ProfilePresent />
      <ProfileStories />
      <ProfileTracks />
      <ProfileLists />
    </div>
  );
};
