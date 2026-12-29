import React from 'react';
import { canBuildKit, KitBuilder } from '../components/KitBuilder';
import { NoPieces } from '../components/NoPieces';
import { VisitStore } from '../components/VisitStore';

export function KitPage() {
  return (
    <>
      {canBuildKit() ? <KitBuilder as="h1" /> : <NoPieces as="h1" />}
      <VisitStore />
    </>
  );
}
