import React, { Suspense } from "react";
import { Box } from "@chakra-ui/react";
import Hero from "./Hero";
import Contact from "./Contact";
import Team from "./Team";
import Touch from "./Touch";

const index = () => {
  return (
    <Box>
      <Hero />
      <Contact />
      <Team />
      <Suspense fallback={<Box />}>
        <Touch />
      </Suspense>
    </Box>
  );
};

export default index;
