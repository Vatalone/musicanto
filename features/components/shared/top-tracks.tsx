'use client';

import React from 'react';
import { Container, Title, TopTracksItem } from '.';

type Props = {
  className?: string;
};

export const TopTracks: React.FC<Props> = () => {
  return (
    <div className="py-[100px]" id="tops">
      <Container>
        <div className="flex flex-col items-center gap-8">
          <Title
            size="lg"
            text="Top of this week"
            className="text-primary rocksalt"
          />
          <div className="flex items-start justify-center gap-16">
            <TopTracksItem
              title={'Хороша сейчас'}
              author={'Gone Fludd'}
              position={1}
              imageUrl="https://sun58-2.userapi.com/impg/orD3NEB6yelVA09OR5rNHF6mF0aE0-jmw8ffhQ/ywvA4MIpmec.jpg?size=300x300&quality=95&sign=cdd6062885fa91a34c5ab4a12752a375&type=audio"
              isWinner={true}
            />
            <TopTracksItem
              title={'Ангелы'}
              author={'ailie'}
              position={2}
              imageUrl="https://sun9-12.userapi.com/impg/kc_XjSs6uJEgfKmDLJffr5fJFChU1pZO-3spug/z9NK68zWlSo.jpg?size=300x300&quality=95&sign=11f4f42e0534f97be86c90f422203e00&type=audio"
            />
            <TopTracksItem
              title={'HUYOMAYO'}
              author={'Pepel Nahudi'}
              position={3}
              imageUrl="https://sun58-2.userapi.com/impg/pyjRE5iRGx0PSNXSpP9A-u9aUuckJvjVyVcPCw/k2bNH4MsWDI.jpg?size=300x300&quality=95&sign=9313a5abb0236f879dacc371868c5630&type=audio"
            />
          </div>
        </div>
      </Container>
    </div>
  );
};
