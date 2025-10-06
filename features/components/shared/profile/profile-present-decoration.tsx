import React from 'react';
import { Circle, Star } from 'lucide-react';

export const ProfilePresentDecoration: React.FC = () => {
  return (
    <>
      <Star
        width={200}
        height={200}
        className="absolute left-10 top-[70%] rotate-12"
      />
      <Star
        width={150}
        height={150}
        className="absolute right-6 top-[33%] -rotate-12"
      />
      <Circle width={70} height={70} className="absolute right-20 top-[70%]" />
      <Circle width={50} height={50} className="absolute right-16 top-[77%]" />
      <Circle width={50} height={50} className="absolute left-16 top-[32%]" />
      <Circle width={80} height={80} className="absolute left-20 top-[38%]" />
    </>
  );
};
