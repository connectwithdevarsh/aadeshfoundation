import { motion, useReducedMotion } from 'framer-motion';
import handDonateSrc from '../../assets/hand-donate.png';
import handThumbFrontSrc from '../../assets/hand-thumb-front.png';
import handDesktopSrc from '../../assets/hand-desktop.png';
import handThumbDesktopSrc from '../../assets/hand-thumb-desktop.png';
import coinDonateSrc from '../../assets/coin-donate.png';

/**
 * DonationHandAnimation
 * Anchors a photorealistic layered hand + coin animation directly above Card 2's
 * horizontal black donation slot with independent mobile vs desktop proportions:
 *
 *  - Mobile (< lg): Preserves original compact hand framing cleanly entering from screen right.
 *  - Desktop (>= lg): Uses a slim wide forearm extending seamlessly past the right edge
 *    at 1366px, 1440px & 1920px without overlapping hero buttons or Card 3.
 *
 * Split-Tray Layering so the coin visibly drops INSIDE the black horizontal slot:
 *  z-10 -> Tray Upper Half & Black Slot Interior (behind coin chute -> coin passes over white upper rim into slot!)
 *  z-20 -> Hand Back Layer (arm, palm, index finger behind coin)
 *  z-25 -> Coin Clip Chute (bottom sits at lower half of black slit; opacity remains 1.0 cleanly into slot!)
 *  z-30 -> Tray Lower Front Lip (covers only below the black slit -> coin disappears physically inside the box!)
 *  z-40 -> Foreground Thumb Overlay (locked 1:1 to hand motion so thumb pinches coin front face)
 */
export function DonationHandAnimation() {
  const shouldReduceMotion = useReducedMotion();

  // Shared 5.4s cycle timestamps
  const times = [0, 0.24, 0.36, 0.58, 0.7, 0.9, 1];

  const mobileHandX = [130, 0, 0, 0, 18, 140, 140];
  const desktopHandX = [150, 0, 0, 0, 22, 165, 165];
  const handY = [-28, 0, 4, 0, -10, -34, -34];
  const handRotate = [3, 0, -1.2, 0, 1.2, 3, 3];
  const handOpacity = [0, 1, 1, 1, 1, 0, 0];

  // Coin stays opacity=1 until completely tucked below the lower slot lip
  const mobileCoinX = [130, 0, 0, 0, 0, 0, 0];
  const desktopCoinX = [150, 0, 0, 0, 0, 0, 0];
  const coinY = [-28, 0, 4, 96, 106, 106, 106];
  const coinRotate = [8, 5, 2, 0, 0, 0, 0];
  const coinScale = [1, 1, 0.98, 0.93, 0.92, 0.92, 0.92];
  const coinOpacity = [0, 1, 1, 1, 0, 0, 0];

  const transition = {
    duration: 5.4,
    times,
    repeat: Infinity,
    repeatDelay: 1.5,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <div
      aria-hidden="true"
      className="relative z-20 mx-auto mb-5 w-full max-w-[260px] pt-2 select-none"
    >
      <div className="pointer-events-none relative h-12 w-full">
        {/* ================= MOBILE HAND & THUMB (< lg — preserved positioning) ================= */}
        <div className="absolute bottom-[24px] left-1/2 w-[300px] -translate-x-[9.2%] sm:w-[360px] lg:hidden">
          <div className="relative aspect-[760/437] w-full">
            <motion.img
              src={handDonateSrc}
              alt=""
              initial={false}
              animate={
                shouldReduceMotion
                  ? { x: 0, y: 0, rotate: 0, opacity: 1 }
                  : { x: mobileHandX, y: handY, rotate: handRotate, opacity: handOpacity }
              }
              transition={shouldReduceMotion ? { duration: 0 } : transition}
              className="pointer-events-none relative z-20 h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(6,38,38,0.18)]"
            />
            <motion.img
              src={handThumbFrontSrc}
              alt=""
              initial={false}
              animate={
                shouldReduceMotion
                  ? { x: 0, y: 0, rotate: 0, opacity: 1 }
                  : { x: mobileHandX, y: handY, rotate: handRotate, opacity: handOpacity }
              }
              transition={shouldReduceMotion ? { duration: 0 } : transition}
              className="pointer-events-none absolute inset-0 z-40 h-full w-full object-contain"
            />
          </div>
        </div>

        {/* ================= DESKTOP / LAPTOP SLIM EXTENDED ARM (>= lg) ================= */}
        <div
          className="
            pointer-events-none absolute bottom-[36px] left-1/2 hidden -translate-x-[5.4%]
            lg:block lg:w-[760px] xl:w-[820px] 2xl:w-[1040px]
          "
        >
          <div className="relative aspect-[1120/314] w-full">
            <motion.img
              src={handDesktopSrc}
              alt=""
              initial={false}
              animate={
                shouldReduceMotion
                  ? { x: 0, y: 0, rotate: 0, opacity: 1 }
                  : { x: desktopHandX, y: handY, rotate: handRotate, opacity: handOpacity }
              }
              transition={shouldReduceMotion ? { duration: 0 } : transition}
              className="pointer-events-none relative z-20 h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(6,38,38,0.16)]"
            />
            <motion.img
              src={handThumbDesktopSrc}
              alt=""
              initial={false}
              animate={
                shouldReduceMotion
                  ? { x: 0, y: 0, rotate: 0, opacity: 1 }
                  : { x: desktopHandX, y: handY, rotate: handRotate, opacity: handOpacity }
              }
              transition={shouldReduceMotion ? { duration: 0 } : transition}
              className="pointer-events-none absolute inset-0 z-40 h-full w-full object-contain"
            />
          </div>
        </div>

        {/* ================= COIN CLIP CHUTE (Ends cleanly INSIDE the bottom half of the black slot) ================= */}
        {/* Black slot sits vertically at bottom 18px..30px of this 48px tray; chute bottom-[20px] clips strictly behind the front tray lip below the black slit */}
        <div
          className="
            pointer-events-none absolute bottom-[20px] left-1/2 z-25 h-[165px] w-[100px]
            -translate-x-1/2 overflow-hidden sm:h-[185px] sm:w-[110px]
          "
        >
          {/* Mobile Coin (tracks mobile hand pinch height) */}
          <div className="absolute bottom-[24px] left-1/2 h-[52px] w-[52px] -translate-x-1/2 sm:bottom-[30px] sm:h-[60px] sm:w-[60px] lg:hidden">
            <motion.img
              src={coinDonateSrc}
              alt=""
              initial={false}
              animate={
                shouldReduceMotion
                  ? { x: 0, y: 0, rotate: 6, scale: 1, opacity: 1 }
                  : {
                      x: mobileCoinX,
                      y: coinY,
                      rotate: coinRotate,
                      scale: coinScale,
                      opacity: coinOpacity,
                    }
              }
              transition={shouldReduceMotion ? { duration: 0 } : transition}
              className="h-full w-full object-contain drop-shadow-[0_8px_12px_rgba(7,35,35,0.28)]"
            />
          </div>

          {/* Desktop Coin (tracks slim desktop hand pinch y=83%, proportional 46px–54px) */}
          <div
            className="
              absolute bottom-[26px] left-1/2 hidden h-[46px] w-[46px] -translate-x-1/2
              lg:block xl:bottom-[28px] xl:h-[50px] xl:w-[50px] 2xl:bottom-[38px] 2xl:h-[56px] 2xl:w-[56px]
            "
          >
            <motion.img
              src={coinDonateSrc}
              alt=""
              initial={false}
              animate={
                shouldReduceMotion
                  ? { x: 0, y: 0, rotate: 5, scale: 1, opacity: 1 }
                  : {
                      x: desktopCoinX,
                      y: coinY,
                      rotate: coinRotate,
                      scale: coinScale,
                      opacity: coinOpacity,
                    }
              }
              transition={shouldReduceMotion ? { duration: 0 } : transition}
              className="h-full w-full object-contain drop-shadow-[0_8px_12px_rgba(7,35,35,0.28)]"
            />
          </div>
        </div>

        {/* ================= SPLIT-TRAY SLOT HARDWARE ================= */}
        {/* Animated container syncs subtle impact dip across both tray halves */}
        <motion.div
          initial={false}
          animate={
            shouldReduceMotion
              ? { y: 0 }
              : { y: [0, 0, 0, 0, 2.5, -0.5, 0] }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 5.4,
                  times: [0, 0.54, 0.58, 0.6, 0.65, 0.72, 1],
                  repeat: Infinity,
                  repeatDelay: 1.5,
                }
          }
          className="relative h-12 w-full"
        >
          {/* Layer A (z-10): Back Upper Plate + Full Black Slot Interior (behind coin chute!) */}
          <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl border border-white/60 bg-[#EEF8F5] px-5 shadow-[inset_0_2px_6px_rgba(7,50,50,0.14),0_4px_12px_rgba(0,0,0,0.16)]">
            <div className="h-3 w-full max-w-[165px] rounded-full bg-[#062C2C] shadow-[inset_0_2px_5px_rgba(0,0,0,0.85)] ring-1 ring-white/40" />
          </div>

          {/* Layer B (z-30): Lower Front Lip covering strictly below the black slot slit so coin disappears INSIDE the slot */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 z-30 h-[21px] rounded-b-2xl border-x border-b border-white/60 bg-[#EEF8F5] shadow-[inset_0_2px_3px_rgba(6,44,44,0.08)]"
          >
            {/* Subtle Bottom Slot Rim Highlight & Coin Landing Glow */}
            <div className="mx-auto h-[2px] w-full max-w-[163px] rounded-b-full bg-white/70" />
            {!shouldReduceMotion && (
              <motion.span
                initial={false}
                animate={{
                  opacity: [0, 0, 0.9, 0],
                  scaleX: [0.5, 0.5, 1.15, 1.3],
                }}
                transition={{
                  duration: 5.4,
                  times: [0, 0.56, 0.62, 0.74],
                  repeat: Infinity,
                  repeatDelay: 1.5,
                  ease: 'easeOut',
                }}
                className="pointer-events-none mx-auto -mt-1.5 block h-2.5 w-36 rounded-full bg-gradient-to-r from-transparent via-[#F4A646]/75 to-transparent blur-[4px]"
              />
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
