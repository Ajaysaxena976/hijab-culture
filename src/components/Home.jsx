import React from 'react';
import BotiqueRail from './BotiqueRail.jsx';
import AtelierStory from './home/AtelierStory.jsx';
import CollectionShowcase from './home/CollectionShowcase.jsx';
import EditorialSlider from './home/EditorialSlider.jsx';
import LookbookSection from './home/LookbookSection.jsx';
import NewArrivals from './home/NewArrivals.jsx';
import BurkhaVideo from './BurkhaVideo.jsx';

export default function Home() {
  return (
    <>
      <BotiqueRail />
      
      <EditorialSlider />
      <NewArrivals />
      <BurkhaVideo/>
      <CollectionShowcase />
      <AtelierStory />
      <LookbookSection />
    </>
  );
}
