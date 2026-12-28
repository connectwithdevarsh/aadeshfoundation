import type { CSSProperties } from 'react';
import handDonateSrc from '../../assets/hand-donate.png';
import handThumbFrontSrc from '../../assets/hand-thumb-front.png';
import coinDonateSrc from '../../assets/coin-donate.png';

const desktopArmFeatherMask: CSSProperties = {
  WebkitMaskImage:
    'linear-gradient(to right, #000000 0%, #000000 58%, rgba(0,0,0,0) 92%)',
  maskImage:
    'linear-gradient(to right, #000000 0%, #000000 58%, rgba(0,0,0,0) 92%)',
};

/**
 * DonationHandAnimation
 * Uses a single synchronized CSS keyframe timeline across flat top-level stacking
 * siblings (`z-[10]`, `z-[20]`, `z-[25]`, `z-[30]`, `z-[40]`) with zero
 * intermediate `transform` stacking-context traps:
 *
 *  z-[10] -> Tray Upper Plate & Black Slot Opening (behind dropping coin)
 *  z-[20] -> Hand Back Layer (palm, index finger behind coin)
 *  z-[25] -> Coin Drop Chute (unclipped horizontally so coin stays gripped on entry;
 *            clipped only below `bottom-[21px]` at slot interior floor)
 *  z-[30] -> Tray Lower Front Lip (masks lower portion of coin as it enters the slot)
 *  z-[40] -> Foreground Thumb Overlay (in front of coin face with natural pinch grip)
 */
export function DonationHandAnimation() {
  return (
    <div
      aria-hidden="true"
      className="relative z-20 mx-auto mb-5 w-full max-w-[260px] pt-1 select-none"
    >
      <div className="pointer-events-none relative h-12 w-full">
        {/* ================= z-[10] TRAY UPPER PLATE & BLACK SLOT OPENING ================= */}
        <div className="animate-af-tray pointer-events-none absolute inset-0 z-[10] flex items-center justify-center rounded-2xl border border-white/60 bg-[#EEF8F5] px-5 shadow-[inset_0_2px_6px_rgba(7,50,50,0.14),0_4px_12px_rgba(0,0,0,0.16)]">
          <div className="h-3 w-full max-w-[165px] rounded-full bg-[#062C2C] shadow-[inset_0_2px_5px_rgba(0,0,0,0.85)] ring-1 ring-white/40" />
        </div>

        {/* ================= z-[20] MOBILE HAND BACK (< lg) ================= */}
        <div className="pointer-events-none absolute bottom-[20px] left-1/2 z-[20] w-[300px] -translate-x-[14%] sm:bottom-[22px] sm:w-[345px] lg:hidden">
          <div className="relative aspect-[760/437] w-full">
            <img
              src={handDonateSrc}
              alt=""
              loading="eager"
              decoding="sync"
              className="animate-af-hand pointer-events-none h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(6,38,38,0.18)]"
            />
          </div>
        </div>

        {/* ================= z-[20] DESKTOP HAND BACK (>= lg) ================= */}
        <div
          style={desktopArmFeatherMask}
          className="
            pointer-events-none absolute bottom-[18px] left-1/2 z-[20] hidden -translate-x-[14.5%]
            lg:block lg:w-[315px] xl:w-[335px] 2xl:w-[350px]
          "
        >
          <div className="relative aspect-[760/437] w-full origin-[14%_55%] -rotate-[5deg]">
            <img
              src={handDonateSrc}
              alt=""
              loading="eager"
              decoding="sync"
              className="animate-af-hand pointer-events-none h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(6,38,38,0.16)]"
            />
          </div>
        </div>

        {/* ================= z-[25] COIN DROP CHUTE (Clips ONLY below slot lip bottom-[21px]) ================= */}
        <div className="pointer-events-none absolute inset-x-[-220px] bottom-[21px] z-[25] h-[270px] overflow-hidden">
          {/* Mobile Coin (< lg) */}
          <div className="absolute bottom-[52px] left-1/2 h-[50px] w-[50px] -translate-x-1/2 sm:bottom-[63px] sm:h-[56px] sm:w-[56px] lg:hidden">
            <img
              src={coinDonateSrc}
              alt=""
              loading="eager"
              decoding="sync"
              className="animate-af-coin h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(7,35,35,0.28)]"
            />
          </div>

          {/* Desktop Coin (>= lg) */}
          <div
            className="
              absolute left-1/2 hidden -translate-x-1/2
              lg:bottom-[56px] lg:block lg:h-[50px] lg:w-[50px]
              xl:bottom-[60px] xl:h-[52px] xl:w-[52px]
              2xl:bottom-[63px] 2xl:h-[54px] 2xl:w-[54px]
            "
          >
            <img
              src={coinDonateSrc}
              alt=""
              loading="eager"
              decoding="sync"
              className="animate-af-coin h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(7,35,35,0.28)]"
            />
          </div>
        </div>

        {/* ================= z-[30] TRAY LOWER FRONT LIP (Masks Coin Below Black Slit) ================= */}
        <div
          aria-hidden="true"
          className="animate-af-tray pointer-events-none absolute inset-x-0 bottom-0 z-[30] h-[21px] rounded-b-2xl border-x border-b border-white/60 bg-[#EEF8F5] shadow-[inset_0_2px_3px_rgba(6,44,44,0.08)]"
        >
          <div className="mx-auto h-[2px] w-full max-w-[163px] rounded-b-full bg-white/70" />
          <span className="animate-af-slot-glow pointer-events-none mx-auto -mt-1.5 block h-2.5 w-36 rounded-full bg-gradient-to-r from-transparent via-[#F4A646]/75 to-transparent blur-[4px]" />
        </div>

        {/* ================= z-[40] MOBILE FOREGROUND THUMB OVERLAY (< lg) ================= */}
        <div className="pointer-events-none absolute bottom-[20px] left-1/2 z-[40] w-[300px] -translate-x-[14%] sm:bottom-[22px] sm:w-[345px] lg:hidden">
          <div className="relative aspect-[760/437] w-full">
            <img
              src={handThumbFrontSrc}
              alt=""
              loading="eager"
              decoding="sync"
              className="animate-af-thumb pointer-events-none h-full w-full object-contain drop-shadow-[-2px_3px_4px_rgba(32,16,8,0.42)]"
            />
          </div>
        </div>

        {/* ================= z-[40] DESKTOP FOREGROUND THUMB OVERLAY (>= lg) ================= */}
        <div
          style={desktopArmFeatherMask}
          className="
            pointer-events-none absolute bottom-[18px] left-1/2 z-[40] hidden -translate-x-[14.5%]
            lg:block lg:w-[315px] xl:w-[335px] 2xl:w-[350px]
          "
        >
          <div className="relative aspect-[760/437] w-full origin-[14%_55%] -rotate-[5deg]">
            <img
              src={handThumbFrontSrc}
              alt=""
              loading="eager"
              decoding="sync"
              className="animate-af-thumb pointer-events-none h-full w-full object-contain drop-shadow-[-2px_3px_4px_rgba(32,16,8,0.42)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
