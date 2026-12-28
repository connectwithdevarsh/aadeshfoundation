import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Info, Share2 } from 'lucide-react';
import { CAMPAIGN_IMAGES, IMPACT_GALLERY_MEDIA } from '../data/foundationData';
import { useTranslation } from '../i18n';
import type { GalleryImage } from '../types/foundation';
import { PageHero } from '../components/common/PageHero';
import { ActionPillButton } from '../components/common/ActionPillButton';
import { SectionHeading } from '../components/common/SectionHeading';
import { SectionReveal } from '../components/common/SectionReveal';
import { ImageGallery } from '../components/common/ImageGallery';
import { CTASection } from '../components/common/CTASection';

export function CampaignDetailPage() {
  const { campaignId } = useParams();
  const { t, language } = useTranslation();
  const [shareStatus, setShareStatus] = useState('');

  const campaign = t.campaigns.items.find((c) => c.id === campaignId);

  if (!campaign) {
    return (
      <div className="mx-auto max-w-[900px] px-5 py-24 text-center">
        <h1 className="font-display text-3xl font-extrabold text-[#0D6E6E]">
          {t.notFound.title}
        </h1>
        <p className="mt-3 text-[#0D2622]/75">{t.campaigns.bannerNote}</p>
        <div className="mt-6 flex justify-center">
          <ActionPillButton to="/campaigns" variant="forest">
            {t.campaigns.allLink}
          </ActionPillButton>
        </div>
      </div>
    );
  }

  const img = CAMPAIGN_IMAGES[campaign.id] ?? CAMPAIGN_IMAGES['sample-meal-drive'];
  const gallery: GalleryImage[] = [
    { id: `${campaign.id}-main`, src: img.src, alt: img.alt, caption: campaign.title },
    ...IMPACT_GALLERY_MEDIA.slice(0, 2).map((item, idx) => ({
      id: `${campaign.id}-${item.id}`,
      src: item.src,
      alt: item.alt,
      caption: t.gallery.captions[idx] ?? item.alt,
    })),
  ];

  const handleShare = async () => {
    const shareData = {
      title: `${campaign.title} — ${t.common.brandName}`,
      text: `${campaign.title} (${campaign.statusLabel}) — ${campaign.description}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareStatus(t.common.copied);
      } else {
        await navigator.clipboard.writeText(
          `${shareData.title}\n${shareData.text}\n${shareData.url}`
        );
        setShareStatus(t.common.copied);
      }
    } catch {
      setShareStatus(
        `${t.common.chatWhatsapp}: ${t.common.founderPhone}`
      );
    }
  };

  const overviewLabel =
    language === 'gu'
      ? 'અભિયાન વિગત'
      : language === 'hi'
        ? 'अभियान विवरण'
        : 'Campaign Overview';

  return (
    <div>
      <PageHero
        eyebrow={campaign.statusLabel}
        title={campaign.title}
        subtitle={campaign.description}
        surface="bright-green"
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.campaigns, href: '/campaigns' },
          { label: campaign.title },
        ]}
        image={img.src}
        imageAlt={img.alt}
        imageCaption={campaign.category}
        actions={
          <>
            <ActionPillButton
              to={`/donate?campaign=${encodeURIComponent(campaign.title)}`}
              variant="forest"
            >
              {t.campaigns.donateBtn}
            </ActionPillButton>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/45 bg-white/15 px-5 py-2.5 font-display text-sm font-bold text-white backdrop-blur-xs hover:bg-white/25"
            >
              <Share2 className="h-4 w-4" />
              <span>{t.campaigns.shareBtn}</span>
            </button>
          </>
        }
      />

      {shareStatus && (
        <div className="bg-[#0D6E6E] px-5 py-2.5 text-center text-xs font-semibold text-[#F8C978]">
          {shareStatus}
        </div>
      )}

      {/* Pre-launch transparency strip */}
      <div className="border-b border-[#0D6E6E]/10 bg-[#E5F6EE]">
        <div className="mx-auto flex max-w-[1220px] items-center gap-3 px-5 py-3.5 text-xs font-medium text-[#0D6E6E] sm:px-8 sm:text-sm">
          <Info className="h-4 w-4 shrink-0 text-[#0D6E6E]" />
          <span>{campaign.transparencyNote}</span>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <SectionReveal className="space-y-7 lg:col-span-7">
              <div>
                <SectionHeading
                  eyebrow={t.campaigns.goalHeading}
                  title={t.campaigns.goalSub}
                />
                <p className="mt-4 text-[1.02rem] leading-[1.75] text-[#0D2622]/82">
                  {campaign.objective}
                </p>
              </div>

              <div className="rounded-[24px] border border-[#0D6E6E]/12 bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-extrabold text-[#0D6E6E]">
                  {t.campaigns.detailsHeading}
                </h2>
                <ul className="mt-4 space-y-3">
                  {campaign.activityDetails.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0D2622]/82"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D6E6E]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.08} className="space-y-6 lg:col-span-5">
              <div className="rounded-[26px] border border-[#0D6E6E]/12 bg-[#0D6E6E] p-7 text-white shadow-lg">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 font-display text-xs font-bold text-[#F8C978]">
                  {campaign.statusLabel}
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-white">
                  {t.campaigns.supportHeading}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#E5F6EE]/90">
                  {campaign.waysToSupport.map((way) => (
                    <li key={way} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F8C978]" />
                      <span>{way}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-3">
                  <ActionPillButton
                    to={`/donate?campaign=${encodeURIComponent(campaign.title)}`}
                    variant="lime"
                    className="justify-center"
                  >
                    {t.campaigns.donateBtn}
                  </ActionPillButton>
                  <Link
                    to="/volunteer"
                    className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 py-3 font-display text-sm font-bold text-white hover:bg-white/20"
                  >
                    {t.common.volunteerWithUs}
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-[#0D6E6E]/12 bg-[#F6FAF8] p-5">
                <p className="font-display text-xs font-bold tracking-wider text-[#0D6E6E] uppercase">
                  {overviewLabel} · {t.common.regdLabel}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#0D2622]/75">
                  {t.campaigns.bannerNote}
                </p>
              </div>
            </SectionReveal>
          </div>

          {/* Photo Gallery */}
          <div className="mt-16">
            <SectionHeading
              eyebrow={t.missions.galleryEyebrow}
              title={campaign.title}
            />
            <div className="mt-7">
              <ImageGallery images={gallery} columns={3} />
            </div>
          </div>

          <div className="mt-10">
            <Link
              to="/campaigns"
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#0D6E6E] hover:text-[#074444]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t.campaigns.allLink}</span>
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title={t.involve.title}
        description={t.involve.subtitle}
        primaryLabel={t.common.getInvolved}
        primaryTo="/get-involved"
        secondaryLabel={t.common.contactUs}
        secondaryTo="/contact"
      />
    </div>
  );
}
