/** Single GSAP entry point (DESIGN.md 6): register plugins once, import gsap from here. */
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export { gsap, useGSAP };
