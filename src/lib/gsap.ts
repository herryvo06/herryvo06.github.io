/** Single GSAP entry point (DESIGN.md 6): register plugins once, import gsap from here. */
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollToPlugin);

export { gsap, useGSAP };
