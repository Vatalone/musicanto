'use client';

import { Minus } from 'lucide-react';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';

export const PageIndicator: React.FC = () => {
  const [pageName, setPageName] = useState<string>('');
  const path = usePathname();
  useEffect(() => {
    setPageName(path.split('/')[1]);
  });

  return (
    <div className="flex items-center gap-2 bg-zinc-900 text-white px-8 py-2 fixed left-0 top-[50%] -translate-y-[50%] -translate-x-[40%] -rotate-90 z-10 rounded-b-md border border-white">
      <Minus />
      <p>
        {pageName.length == 0
          ? 'Main'
          : pageName[0].toUpperCase() + pageName.slice(1)}
      </p>
      <Minus />
    </div>
  );
};
