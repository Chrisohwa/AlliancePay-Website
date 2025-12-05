"use client";
import React from "react";
import Hero from "./Hero";
import Tools from "./Tools";
import Code from "./Code";
import Options from "./Options";
import Building from "./Building";
import Security from "./Security";

const index = () => {
  return (
    <div>
      <Hero />
      <Tools />
      <Code />
      <Options />
      <Building />
      <Security />
    </div>
  );
};

export default index;
