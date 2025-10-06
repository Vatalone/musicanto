'use client';

import { CollectionItem, Container } from '@/features/components/shared';
import { useParams } from 'next/navigation';
import React from 'react';

export default function Page() {
  const params = useParams<{ id: string }>();
  console.log(params);
  return (
    <div className="py-[50px] h-screen flex items-center">
      <Container>
        <CollectionItem id={params.id} />
      </Container>
    </div>
  );
}
