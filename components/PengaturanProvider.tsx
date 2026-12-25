'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { PENGATURAN_BAWAAN, type Pengaturan } from '@/lib/cms/pengaturan';

const PengaturanContext = createContext<Pengaturan>(PENGATURAN_BAWAAN);

/** Dipasang sekali di app/layout.tsx supaya komponen browser bisa membaca pengaturan CMS. */
export function PengaturanProvider({ nilai, children }: { nilai: Pengaturan; children: ReactNode }) {
  return <PengaturanContext value={nilai}>{children}</PengaturanContext>;
}

export function usePengaturan(): Pengaturan {
  return useContext(PengaturanContext);
}
