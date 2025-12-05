"use client";
import React from "react";
import { clients } from "@/store/constants";
import { Box, Flex, Image, useMediaQuery } from "@chakra-ui/react";
import { motion } from "framer-motion";

const Partners = () => {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");
  return (
    <Flex
      fontFamily="SF Pro Display"
      mt={{ base: "80px", md: "110px" }}
      py={{ base: "60px", md: "96px" }}
      justifyContent="center"
      pos="relative"
      px="18px"
      className="full_width"
      bg="linear-gradient(to right, #1E293B, #0F172A)"
    >
      <Image
        src="/assets/img76.png"
        pos="absolute"
        top="0"
        left="0"
        w="400px"
        h="400px"
      />
      <Image
        src="/assets/img77.png"
        pos="absolute"
        bottom="0"
        right="0"
        w="400px"
        h="400px"
      />
      <Box w={isMobile ? "100%" : "1350px"}>
        <Flex flexDir="column" align="center" textAlign="center">
          <Box
            color="#fff"
            fontWeight={700}
            fontSize={{ base: "30px", md: "48px" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Our{" "}
              <span
                style={{
                  background: "linear-gradient(to right, #60A5FA, #C084FC)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline-block",
                }}
              >
                Partners
              </span>
            </motion.div>
          </Box>

          <Box
            mt="16px"
            w={{ base: "100%", md: "45%" }}
            color="#CBD5E1"
            fontSize={{ base: "15px", md: "18px" }}
            lineHeight={{ base: "160%", md: "28px" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              We've built strategic alliances with leading financial
              institutions, technology companies, and regulatory bodies across
              Africa to deliver world-class payment solutions.
            </motion.div>
          </Box>
        </Flex>

        <Flex
          flexWrap="wrap"
          mt="64px"
          align="center"
          gap="24px"
          justifyContent="center"
        >
          {clients
            .slice(0, 2)
            .concat(clients.slice(3, 6))
            .concat(clients.slice(10, 11))
            .map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ x: [-50, 0], opacity: 1 }}
                transition={{ duration: 1, delay: i * 0.2 }}
              >
                <Flex
                  bg="#1E293B80"
                  border="1px solid #334155"
                  backdropFilter="blur(4px)"
                  justifyContent="center"
                  align="center"
                  p="13px 25px"
                  borderRadius="16px"
                >
                  <Image
                    key={i}
                    src={item}
                    objectFit="contain"
                    w={{ base: "80px", md: "133px" }}
                    h={{ base: "80px", md: "133px" }}
                  />
                </Flex>
              </motion.div>
            ))}
        </Flex>
      </Box>
    </Flex>
  );
};

export default Partners;
