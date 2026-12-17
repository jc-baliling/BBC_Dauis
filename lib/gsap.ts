import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
let registered = false;
export function registerGSAP() { if (!registered) { gsap.registerPlugin(ScrollTrigger); registered = true; } }
