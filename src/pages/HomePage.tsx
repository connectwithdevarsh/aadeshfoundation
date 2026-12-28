import { useState } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { ImpactStatsBar } from '../components/sections/ImpactStatsBar';
import { OurStorySection } from '../components/sections/OurStorySection';
import { MissionVisionSection } from '../components/sections/MissionVisionSection';
import { WhyUsSection } from '../components/sections/WhyUsSection';
import { MissionAreasSection } from '../components/sections/MissionAreasSection';
import { FeaturedCampaignsSection } from '../components/sections/FeaturedCampaignsSection';
import { DonationUpiSection } from '../components/sections/DonationUpiSection';
import { HelpAnotherWaySection } from '../components/sections/HelpAnotherWaySection';
import { HomepageGallerySection } from '../components/sections/HomepageGallerySection';
import { CommunityClosingSection } from '../components/sections/CommunityClosingSection';
import { HomepageFaqSection } from '../components/sections/HomepageFaqSection';
import { ContactConnectSection } from '../components/sections/ContactConnectSection';
import { InfoModals } from '../components/modals/InfoModals';
import type { InvolveOption, ModalType } from '../types/foundation';

export function HomePage() {
  const [modal, setModal] = useState<ModalType>(null);
  const [presetInterest, setPresetInterest] = useState<
    InvolveOption['interestValue'] | 'Need support'
  >('Volunteer');
  const [presetArea, setPresetArea] = useState('');
  const [presetNonce, setPresetNonce] = useState(0);

  const handleGoToContact = (
    interest: InvolveOption['interestValue'],
    missionArea = ''
  ) => {
    setPresetInterest(interest);
    setPresetArea(missionArea);
    setPresetNonce((n) => n + 1);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <HeroSection onOpenPreview={() => setModal({ kind: 'preview' })} />
      <ImpactStatsBar />
      <OurStorySection onOpenFullStory={() => setModal({ kind: 'story' })} />
      <MissionVisionSection />
      <WhyUsSection />
      <MissionAreasSection />
      <FeaturedCampaignsSection />
      <DonationUpiSection />
      <HelpAnotherWaySection />
      <HomepageGallerySection />
      <CommunityClosingSection />
      <HomepageFaqSection />
      <ContactConnectSection
        presetInterest={presetInterest}
        presetArea={presetArea}
        presetNonce={presetNonce}
      />

      <InfoModals
        modal={modal}
        onClose={() => setModal(null)}
        onGoToContact={handleGoToContact}
      />
    </>
  );
}
