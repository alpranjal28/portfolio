"use client";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import Navbar from "./navbar";
import { SeasonalParticles, SeasonalToggle } from "./seasonalParticles";
import { usePathname } from "next/navigation";

const TransitionProvider = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const pathname = usePathname();
  // Curtains animate height, which MotionConfig's reducedMotion doesn't cover,
  // so make them instant ourselves. Only the transition changes, keeping the
  // server-rendered markup identical (no hydration mismatch).
  const reduceMotion = useReducedMotion();
  // Both curtains are fixed 140vh panels that slide (transform) rather than
  // resize: a growing/shrinking height counts as layout shift (CLS) and
  // re-lays out the page every frame. Sliding a 140vh panel by the amount its
  // height used to change gives the same picture: the visible edge sits at
  // 140vh + y (top curtain) or 140vh - y from the bottom (bottom curtain).
  // They rest 1vh past the edge, or rounding leaves a hairline on phones.
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        <div
          key={pathname}
          // isolate: keeps the particles' negative z-index above this gradient.
          className="isolate w-screen h-screen bg-gradient-to-b from-page-from to-page-to"
        >
          <SeasonalParticles />
          <motion.div
            className="h-[140vh] w-screen fixed bg-black top-0 rounded-b-[100px] z-40"
            initial={{ y: "-40vh" }}
            animate={{ y: "-141vh" }}
            exit={{ y: "0vh" }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "tween", duration: 0.4, ease: "easeOut" }
            }
          />
          {/* <motion.div
          className="fized m-auto top-0 bottom-0 left-0 right-0 text-paper cursor-default text-8xl z-50 w-fit h-fit"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {pathname.substring(1)}
        </motion.div> */}
          <motion.div
            className="h-[140vh] w-screen fixed bg-black rounded-t-[100px] bottom-0 z-40"
            initial={{ y: "0vh" }}
            animate={{
              y: "141vh",
              transition: reduceMotion
                ? { duration: 0 }
                : { type: "tween", duration: 0.3, delay: 0.4, ease: "easeOut" },
            }}
          />
          <div className="h-24">
            <Navbar />
          </div>
          <main className="h-[calc(100vh-6rem)]">{children}</main>
          {/* Phones have no free corner: there it is in the mobile menu. */}
          <SeasonalToggle className="hidden md:block fixed bottom-3 left-3 z-30 bg-surface/50 text-muted hover:bg-ink hover:text-paper" />
        </div>
      </AnimatePresence>
    </MotionConfig>
  );
};

export default TransitionProvider;
