'use client';

import React from 'react';
import { Title } from '.';
import { Button } from '../ui';

export const About: React.FC = () => {
  return (
    <div className="py-20 px-4" id="about">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 flex flex-col items-center gap-5">
          <Title
            size="lg"
            text="About MUSICANTO"
            className="text-primary rocksalt font-bold"
          />
          <p className="text-xl text-gray-700">
            Your personal musical universe
          </p>
        </div>

        <div className="grid grid-cols-2 gap-52 items-center">
          <div className="space-y-6">
            <div className="bg-primary p-8 rounded-2xl border">
              <h3 className="text-2xl font-bold text-white mb-4 rocksalt">
                🎧 Music with no LIMITS!
              </h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                Open the world of crazy music. Thousands of tracks, hundreads of
                singers and unlimited abilities for your music prefers.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-primary">
              <h3 className="text-2xl font-bold text-primary mb-4 rocksalt">
                ⚡️ New Sound
              </h3>
              <p className="text-lg text-primary leading-relaxed">
                We collect the most fresh and actual music only. From
                indi-singers to world-stars - everything in one place.
              </p>
            </div>
          </div>
          <div className="p-8 bg-primary w-[100%] flex items-center justify-center">
            <img
              src="https://i.pinimg.com/1200x/bc/e3/8f/bce38fa8ea3cd13eadb52397530410c2.jpg"
              alt=""
              className="w-[300px] rotate-6 rounded-sm hover:rotate-0 transition-transform"
            />
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-zinc-900 p-8 rounded-2xl border border-white/10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 rocksalt">
              Join to our moving
            </h3>
            <p className="text-lg text-gray-200 mb-6">
              Musicanto — is more than music platform. This is community of new
              sound lovers.
            </p>
            <Button
              variant={'outline'}
              size={'lg'}
              className="w-[200px] text-md"
            >
              Listen
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
