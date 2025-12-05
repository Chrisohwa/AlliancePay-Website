"use client";

import React, { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { scroller } from "react-scroll";
import Hero from "./Hero";
import Purpose from "./Purpose";
import Values from "./Values";
import Partners from "./Partners";
import Ready from "./Ready";
import Reg from "./Reg";
import Features from "./Features";

// separate component to use searchParams
const AboutUsContent = () => {
  const searchParams = useSearchParams();
  const scrollTo = searchParams.get("scrollTo");

  useEffect(() => {
    if (scrollTo) {
      setTimeout(() => {
        scroller.scrollTo(scrollTo, {
          duration: 400,
          delay: 0,
          smooth: "easeInOutQuart",
          offset: -120,
        });
      }, 300);
    }
  }, [scrollTo]);

  return (
    <div>
      <Hero />
      <Purpose />
      <Values />
      <Partners />
      <Features />
      <Reg />
      <Ready />
    </div>
  );
};

const AboutUsPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AboutUsContent />
    </Suspense>
  );
};

export default AboutUsPage;
