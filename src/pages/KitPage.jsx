import React from 'react';
import { KitBuilder } from '../components/KitBuilder';
import { VisitStore } from '../components/VisitStore';

export function KitPage() {
  return (
    <>
      <KitBuilder as="h1" />
      <VisitStore />
    </>
  );
}
