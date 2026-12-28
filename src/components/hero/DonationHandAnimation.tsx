import { motion, useReducedMotion } from 'framer-motion';
import handDonateSrc from '../../assets/hand-donate.png';
import handThumbFrontSrc from '../../assets/hand-thumb-front.png';
import handDesktopSrc from '../../assets/hand-desktop.png';
import handThumbDesktopSrc from '../../assets/hand-thumb-desktop.png';
import coinDonateSrc from '../../assets/coin-donate.png';

/**
 * DonationHandAnimation
 * Uses explicit sibling top-level stacking contexts (`z-[10]`, `z-[20]`, `z-[25]`,
 * `z-[30]`, `z-[40]`) so CSS transform alignment never traps the thumb overlay
 * behind the coin:
 *
 *  z-[10] -> Tray Upper Half & Black Slot Interior
 *  z-[20] -> Hand Back Layer (wrist, palm & background index finger behind coin)
 *  z-[25] -> Coin Clip Chute (in front of index finger & upper white tray; enters black slot cleanly)
 *  z-[30] -> Tray Lower Front Lip (masks coin below the black slot slit so it enters inside)
 *  z-[40] -> Foreground Thumb Overlay (in front of coin face with realistic pinch contact shadow)
 */
export function DonationHandAnimation() {
  const shouldReduceMotion = useReducedMotion();

  const times = [0, 0.24, 0.36, 0.58, 0.7, 0.9, 1];

  const mobileHandX = [130, 0, 0, 0, 18, 140, 140];
  const desktopHandX = [145, 0, 0, 0, 22, 160, 160];
  const handY = [-24, 0, 3, 0, -10, -30, -30];
  const handRotate = [3, 0, -1.2, 0, 1.2, 3, 3];
  const handOpacity = [0, 1, 1, 1, 1, 0, 0];

  // Subtle thumb micro-lift when releasing the coin
  const thumbX = [145, 0, 0, 2, 22, 160, 160];
  const mobileThumbX = [130, 0, 0, 2, 18, 140, 140];

  // Coin moves cleanly with fingers until t=0.36 release, then enters inside the black slot
  const mobileCoinX = [130, 0, 0, 0, 0, 0, 0];
  const desktopCoinX = [145, 0, 0, 0, 0, 0, 0];
  const coinY = [-24, 0, 3, 96, 106, 106, 106];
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
      className="relative z-20 mx-auto mb-5 w-full max-w-[260px] pt-1 select-none"
    >
      <div className="pointer-events-none relative h-12 w-full">
        {/* ================= MOBILE HAND BACK LAYER (< lg) — z-[20] ================= */}
        <div className="absolute bottom-[24px] left-1/2 z-[20] w-[300px] -translate-x-[9.2%] sm:w-[360px] lg:hidden">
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
              className="pointer-events-none h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(6,38,38,0.18)]"
            />
          </div>
        </div>

        {/* ================= DESKTOP HAND BACK LAYER (>= lg) — z-[20] ================= */}
        <div
          className="
            pointer-events-none absolute bottom-[28px] left-1/2 z-[20] hidden -translate-x-[5.6%]
            lg:block lg:w-[700px] xl:w-[760px] 2xl:w-[960px]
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
              className="pointer-events-none h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(6,38,38,0.16)]"
            />
          </div>
        </div>

        {/* ================= COIN CLIP CHUTE — z-[25] (Between Back Hand z-20 & Front Thumb z-40!) ================= */}
        <div
          className="
            pointer-events-none absolute bottom-[20px] left-1/2 z-[25] h-[165px] w-[100px]
            -translate-x-1/2 overflow-hidden sm:h-[185px] sm:w-[110px]
          "
        >
          {/* Mobile Coin (cradled neatly inside mobile pinch) */}
          <div className="absolute bottom-[28px] left-1/2 h-[54px] w-[54px] -translate-x-1/2 sm:bottom-[35px] sm:h-[62px] sm:w-[62px] lg:hidden">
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
              className="h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(7,35,35,0.28)]"
            />
          </div>

          {/* Desktop Coin (tucked crisply inside desktop thumb & index grip) */}
          <div
            className="
              absolute bottom-[20px] left-1/2 hidden h-[44px] w-[44px] -translate-x-1/2
              lg:block xl:bottom-[22px] xl:h-[46px] xl:w-[46px] 2xl:bottom-[27px] 2xl:h-[54px] 2xl:w-[54px]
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
              className="h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(7,35,35,0.28)]"
            />
          </div>
        </div>

        {/* ================= SPLIT-TRAY SLOT HARDWARE ================= */}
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
          {/* Layer A (z-[10]): Upper Plate & Black Slot Interior behind the coin */}
          <div className="absolute inset-0 z-[10] flex items-center justify-center rounded-2xl border border-white/60 bg-[#EEF8F5] px-5 shadow-[inset_0_2px_6px_rgba(7,50,50,0.14),0_4px_12px_rgba(0,0,0,0.16)]">
            <div className="h-3 w-full max-w-[165px] rounded-full bg-[#062C2C] shadow-[inset_0_2px_5px_rgba(0,0,0,0.85)] ring-1 ring-white/40" />
          </div>

          {/* Layer B (z-[30]): Lower Front Lip masking only below the black slit */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 z-[30] h-[21px] rounded-b-2xl border-x border-b border-white/60 bg-[#EEF8F5] shadow-[inset_0_2px_3px_rgba(6,44,44,0.08)]"
          >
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

        {/* ================= MOBILE FOREGROUND THUMB OVERLAY (< lg) — z-[40] ================= */}
        <div className="pointer-events-none absolute bottom-[24px] left-1/2 z-[40] w-[300px] -translate-x-[9.2%] sm:w-[360px] lg:hidden">
          <div className="relative aspect-[760/437] w-full">
            <motion.img
              src={handThumbFrontSrc}
              alt=""
              initial={false}
              animate={
                shouldReduceMotion
                  ? { x: 0, y: 0, rotate: 0, opacity: 1 }
                  : { x: mobileThumbX, y: handY, rotate: handRotate, opacity: handOpacity }
              }
              transition={shouldReduceMotion ? { duration: 0 } : transition}
              className="pointer-events-none h-full w-full object-contain drop-shadow-[-2px_3px_4px_rgba(32,16,8,0.42)]"
            />
          </div>
        </div>

        {/* ================= DESKTOP FOREGROUND THUMB OVERLAY (>= lg) — z-[40] ================= */}
        <div
          className="
            pointer-events-none absolute bottom-[28px] left-1/2 z-[40] hidden -translate-x-[5.6%]
            lg:block lg:w-[700px] xl:w-[760px] 2xl:w-[960px]
          "
        >
          <div className="relative aspect-[1120/314] w-full">
            <motion.img
              src={handThumbDesktopSrc}
              alt=""
              initial={false}
              animate={
                shouldReduceMotion
                  ? { x: 0, y: 0, rotate: 0, opacity: 1 }
                  : { x: thumbX, y: handY, rotate: handRotate, opacity: handOpacity }
              }
              transition={shouldReduceMotion ? { duration: 0 } : transition}
              className="pointer-events-none h-full w-full object-contain drop-shadow-[-2px_3px_4px_rgba(32,16,8,0.42)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
