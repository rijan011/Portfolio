import { introConfig } from "@/components/home/introConfig";

/**
 * Runs before first paint. On a full page load of "/" (and when the visitor
 * hasn't asked for reduced motion) it sets html.intro-run so the hero starts
 * on the dark screen and the loading animation in components/home/Hero.tsx plays.
 * Like casamomo.at, it plays on every visit unless `oncePerSession` is true.
 */
const once = introConfig.oncePerSession;
const key = JSON.stringify(introConfig.storageKey);

export const introScript = `try{var d=document.documentElement;if(location.pathname==='/'&&!matchMedia('(prefers-reduced-motion: reduce)').matches${
  once ? `&&!sessionStorage.getItem(${key})` : ""
}){d.classList.add('intro-run')}}catch(e){}`;
