import React from 'react';
import BotiqueRail from './BotiqueRail.jsx';
import AtelierStory from './home/AtelierStory.jsx';
import CollectionShowcase from './home/CollectionShowcase.jsx';
import LookbookSection from './home/LookbookSection.jsx';
import NewArrivals from './home/NewArrivals.jsx';

export default function Home() {
  return (
    <>
      <BotiqueRail />
      <NewArrivals />
      <CollectionShowcase />
      <AtelierStory />
      <LookbookSection />
    </>
  );
}
