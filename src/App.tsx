/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

const MESSAGES = ["Are you here?", "Yes, I am.", "Speak soon."];

export function TypingMessages() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentMessage = MESSAGES[messageIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayText.length < currentMessage.length) {
        timeoutId = setTimeout(() => {
          setDisplayText(currentMessage.slice(0, displayText.length + 1));
        }, 100);
      } else {
        timeoutId = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeoutId = setTimeout(() => {
          setDisplayText(currentMessage.slice(0, displayText.length - 1));
        }, 50);
      } else {
        setIsDeleting(false);
        setMessageIndex((prevIndex) => (prevIndex + 1) % MESSAGES.length);
      }
    }

    return () => clearTimeout(timeoutId);
  }, [displayText, isDeleting, messageIndex]);

  return (
    <div
      id="typing-messages-container"
      className="absolute left-[48.5%] md:left-[47.5%] lg:left-[48.5%] -translate-x-1/2 bottom-[32%] z-30 w-[110px] sm:w-[130px] flex justify-start text-left items-center pointer-events-none select-none"
    >
      <p className="font-nokia text-[#2A3616] text-[10px] sm:text-[14px] leading-tight break-words min-h-[1.5em] flex items-center">
        <span>{displayText}</span>
        <motion.span
          className="inline-block w-1.5 h-3 bg-[#2A3616] ml-1 align-middle"
          animate={{ opacity: [0, 1, 0] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </p>
    </div>
  );
}

export function Navbar() {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-50 pointer-events-none">
      <nav
        id="navbar"
        className="pointer-events-auto backdrop-blur-md bg-white/20 border border-black/10 rounded-full px-5 py-3 md:px-7 md:py-3.5 flex items-center justify-between shadow-xs transition-colors duration-200"
      >
        {/* Logo */}
        <a
          id="brand-logo"
          href="#"
          className="font-instrument text-[28px] tracking-tight text-[#1a1a1a] select-none hover:opacity-80 transition-opacity"
        >
          dot.
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-10">
          <a
            id="nav-philosophy"
            href="#philosophy"
            className="font-sans text-[14px] text-[#1a1a1a] transition-opacity duration-200 hover:opacity-60"
          >
            Philosophy
          </a>
          <a
            id="nav-trust"
            href="#trust"
            className="font-sans text-[14px] text-[#1a1a1a] transition-opacity duration-200 hover:opacity-60"
          >
            Trust
          </a>
          <a
            id="nav-access"
            href="#access"
            className="font-sans text-[14px] text-[#1a1a1a] transition-opacity duration-200 hover:opacity-60"
          >
            Access
          </a>
          <a
            id="nav-tribe"
            href="#tribe"
            className="font-sans text-[14px] text-[#1a1a1a] transition-opacity duration-200 hover:opacity-60"
          >
            Tribe
          </a>
        </div>

        {/* CTA Button */}
        <button
          id="cta-link-up"
          type="button"
          className="group relative inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#0871E7] text-white font-sans text-[14px] font-medium shadow-[inset_0_-4px_4px_rgba(255,255,255,0.39)] outline-1 outline-[#0871E7] -outline-offset-1 overflow-hidden transition-all duration-200 hover:brightness-105 active:scale-95 cursor-pointer"
        >
          {/* Subtle top glint effect */}
          <span
            className="pointer-events-none absolute w-[80%] h-4 left-[10%] top-[1px] bg-gradient-to-b from-[#DEF0FC] to-transparent rounded-[12px] transition-transform duration-300 group-hover:scale-x-105"
            aria-hidden="true"
          />
          <span className="relative z-10">Link up</span>
        </button>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen bg-[#F3F4ED] pt-24 md:pt-32 flex flex-col items-center justify-start overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          id="hero-bg-video"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260427_054418_a6d194f0-ac86-4df9-abe5-ded73e596d7c.mp4"
            type="video/mp4"
          />
        </video>
        {/* Slight tint overlay */}
        <div className="absolute inset-0 bg-white/5 pointer-events-none" aria-hidden="true" />
      </div>

      {/* Hero Text Container */}
      <div className="relative z-20 pointer-events-none text-center px-4 max-w-4xl mx-auto flex flex-col items-center mt-6 md:mt-10">
        <motion.h1
          id="hero-headline"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-instrument text-[38px] md:text-[56px] lg:text-[72px] leading-[0.85] tracking-tight text-[#1a1a1a] mb-6"
        >
          Short notes. <br /> Daily calm.
        </motion.h1>

        <motion.p
          id="hero-subheadline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans text-[16px] md:text-[18px] text-[#1a1a1a]/70 leading-relaxed font-normal max-w-xl mx-auto"
        >
          Linked with a single anonymous peer. One message every day. A quiet rhythm in the digital noise.
        </motion.p>
      </div>

      {/* Typing Messages Overlaid on Phone Screen */}
      <TypingMessages />
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#F3F4ED] text-[#1a1a1a] selection:bg-[#0871E7]/20 selection:text-[#0871E7]">
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  );
}

