"use client";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import Navbar from "./navbar";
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
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        <div
          key={pathname}
          className="w-screen h-screen bg-gradient-to-b from-page-from to-page-to"
        >
          <motion.div
            className="h-[140vh] w-screen fixed bg-black top-0 rounded-b-[100px] z-40"
            initial={{ y: "-40vh" }}
            animate={{ y: "-140vh" }}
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
              y: "140vh",
              transition: reduceMotion
                ? { duration: 0 }
                : { type: "tween", duration: 0.3, delay: 0.4, ease: "easeOut" },
            }}
          />
          <div className="h-24">
            <Navbar />
          </div>
          <main className="h-[calc(100vh-6rem)]">{children}</main>
        </div>
      </AnimatePresence>
    </MotionConfig>
  );
};

export default TransitionProvider;
