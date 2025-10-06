import {
  About,
  Charts,
  Hero,
  Promo,
  TopArtists,
  TopTracks,
} from '@/features/components/shared';
import React from 'react';

export default function Page() {
  return (
    <>
      <Hero />
      <TopTracks />
      <TopArtists />
      <Charts />
      <Promo />
      <About />
    </>
  );
}
