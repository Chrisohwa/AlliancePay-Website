"use client";
import React from "react";
import Hero from "./Hero";
import Reg from "./Reg";
import Others from "./Others";
import { Box, Flex, useMediaQuery } from "@chakra-ui/react";
import Power from "./Power";

const index = () => {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");
  return (
    <div>
      <Hero />
      <Flex
        justifyContent="center"
        className="full_width"
        px="18px"
        bg="linear-gradient(to right, #0F172A, #1E3A8A33, #581C8733)"
      >
        <Box
          w={isMobile ? "100%" : "1350px"}
          pos="relative"
          color="#fff"
          zIndex={1}
        >
          <Reg />
          <Power />
          <Others />
        </Box>
      </Flex>
    </div>
  );
};

export default index;
