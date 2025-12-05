"use client";
import React from "react";
import { Box, Flex, useMediaQuery } from "@chakra-ui/react";
import { motion } from "framer-motion";

const Hero = () => {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");

  return (
    <Flex
      justifyContent="center"
      align="center"
      px="18px"
      className="full_width"
      pos="relative"
      overflow="hidden"
      minH="100vh"
      pb="30px"
      fontFamily="SF Pro Display"
    >
      <video
        src="https://tag-signature.s3.eu-west-1.amazonaws.com/africa11.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      <Box
        bg="#02011E"
        opacity={0.8}
        pos="absolute"
        left="0"
        top="0"
        w="full"
        h="full"
      />
      <Box
        w={isMobile ? "100%" : "1350px"}
        pos="relative"
        mt={{ base: "100px", md: "200px" }}
        color="#fff"
        zIndex={1}
      >
        <Box
          fontSize={{ base: "40px", md: "72px" }}
          lineHeight="130%"
          fontWeight={700}
          w={{ base: "100%", md: "47%" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Empowering
          </motion.div>
        </Box>
        <Box
          fontSize={{ base: "40px", md: "72px" }}
          textAlign="end"
          lineHeight="130%"
          fontWeight={700}
          w={{ base: "100%", md: "45%" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <span
              style={{
                background:
                  "linear-gradient(to right, #60A5FA, #C084FC, #34D399)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "inline-block",
              }}
            >
              Businesses
            </span>
          </motion.div>
        </Box>

        <Flex
          align="flex-end"
          justifyContent="flex-end"
          w={{ base: "100%", md: "60%" }}
        >
          <Box
            mt={{ base: "25px", md: "32px" }}
            mb={{ base: "50px", md: "82px" }}
            color="#CBD5E1"
            textAlign="center"
            fontSize={{ base: "15px", md: "20px" }}
            lineHeight={{ base: "160%", md: "32px" }}
            w={{ base: "100%", md: "95%" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Alliance Pay is a trusted partner for secure and convenient
              payment service solutions. we offer a widerange of payment options
              and tools designed to meet your needs as a business entity and
              individuals
            </motion.div>
          </Box>
        </Flex>
      </Box>
    </Flex>
  );
};

export default Hero;
