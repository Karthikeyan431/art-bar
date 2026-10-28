"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const HeroPortraitScene = dynamic(() => import("../three/HeroPortraitScene"), { ssr: false, loading: () => <div className="scene-loading" aria-hidden="true" /> });

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  return <section className="hero-v2" id="top">
    <div className="hero-glow" /><div className="hero-stem" aria-hidden="true">✦</div>
    <div className="shell hero-layout">
      <motion.div className="hero-content" initial={reducedMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, ease: [0.22, 1, 0.36, 1] }}>
        <p className="eyebrow">TURN MOMENTS INTO ART</p><h1>CUSTOM PORTRAITS<br />FOR A LIFETIME</h1><p className="hero-lede">Handcrafted portraits and art education for a more creative world.</p>
        <div className="hero-actions"><a className="button button-dark" href="#start">Order a Portrait <span>→</span></a><a className="button button-outline" href="#classes">Explore Classes <span>→</span></a></div>
        <div className="hero-stats"><div><b>500+</b><span>Portraits</span></div><div><b>1K+</b><span>Happy Clients</span></div><div><b>4.8<i>★</i></b><span>Rating</span></div></div>
      </motion.div>
      <div className="hero-art" aria-label="A floating framed portrait, subtly lit in 3D"><HeroPortraitScene /><motion.figure className="hero-portrait-image" initial={reducedMotion ? false : { opacity: 0, rotate: -8, y: 20 }} animate={{ opacity: 1, rotate: -4.5, y: 0 }} transition={{ duration: 1, delay: .15, ease: [0.22, 1, 0.36, 1] }}><Image src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1100&q=88" alt="A hand-drawn style portrait of a smiling woman" width={1100} height={1400} sizes="(max-width: 600px) 45vw, 30vw" priority /><figcaption>More than art.<br />It&apos;s a feeling.</figcaption></motion.figure><span className="artbar-tag">ART BAR</span></div>
    </div>
  </section>;
}
