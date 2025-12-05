import React from "react";
import { Box } from "@chakra-ui/react";
import Features from "./Features";
import Trust from "./Trust";
import Power2 from "./Power2";
import Why from "./Why";
import Simple from "./Simple";
import Connect from "./Connect";

const Others = () => {
  return (
    <Box pt={{ base: "100px 0 40px", md: "190px 0 80px" }} color="#fff">
      <Features />
      <Power2 />
      <Why />
      <Trust />
      <Simple />
      <Connect />
    </Box>
  );
};

export default Others;
