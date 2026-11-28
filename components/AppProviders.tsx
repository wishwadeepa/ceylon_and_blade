'use client';

import React from 'react';
import { MotionConfig } from 'motion/react';
import { BagProvider } from '@/context/BagContext';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <BagProvider>{children}</BagProvider>
    </MotionConfig>
  );
}
