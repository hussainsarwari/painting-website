import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Tear down GSAP before React unmounts pinned nodes.
 * Pin spacers re-parent DOM; late useEffect cleanup causes removeChild errors.
 */
export function safeRevert(ctx) {
  try {
    ScrollTrigger.getAll().forEach((st) => {
      try {
        st.kill(true);
      } catch {
        try {
          st.kill(false);
        } catch {
          // ignore
        }
      }
    });
  } catch {
    // ignore
  }

  if (ctx) {
    try {
      ctx.revert();
    } catch {
      try {
        ctx.kill();
      } catch {
        // ignore
      }
    }
  }

  try {
    gsap.killTweensOf("*");
  } catch {
    // ignore
  }
}
