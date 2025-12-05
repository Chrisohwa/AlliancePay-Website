"use client";
import React from "react";
import {
  Box,
  Button,
  Flex,
  Image,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";
import Link from "next/link";
import { motion } from "framer-motion";

const Hero = () => {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");

  return (
    <Flex
      justifyContent="center"
      fontFamily="SF Pro Display"
      px="18px"
      className="full_width"
      pos="relative"
      overflow="hidden"
      minH={{ base: "", md: "100vh" }}
      pb="50px"
    >
      <Image
        src="/assets/img78.jpg"
        pos="absolute"
        left="0"
        top="0"
        w="full"
        h="full"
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
      <Box w={isMobile ? "100%" : "1350px"} pos="relative">
        <Flex
          align="flex-start"
          justifyContent="space-between"
          flexDir={{ base: "column", md: "row" }}
          gap={{ base: "50px", md: "unset" }}
          mt={{ base: "170px", md: "250px" }}
          color="#fff"
          zIndex={1}
        >
          <Box w={{ base: "100%", md: "55%" }}>
            <Flex
              bg="#1E293B80"
              backdropFilter="blur(4px)"
              rounded="full"
              align="center"
              gap="5px"
              p="8px 16px"
              color="#CBD5E1"
              border="1px solid #33415580"
              fontSize="14px"
              w="fit-content"
              fontWeight={500}
            >
              <Box w="8px" h="8px" rounded="full" bg="#34D399" />
              <Text>Developer-first payment platform</Text>
            </Flex>

            <Box
              mt="24px"
              fontSize={{ base: "35px", md: "70px" }}
              lineHeight="120%"
              fontWeight={700}
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [50, 0], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                Build with <br />
                <span
                  style={{
                    background: "linear-gradient(to bottom, #34D399, #60A5FA)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    display: "inline-block",
                  }}
                >
                  AlliancePay
                </span>
              </motion.div>
            </Box>
            <Box
              mt={{ base: "40px", md: "51px" }}
              color="#CBD5E1"
              fontSize={{ base: "15px", md: "18px" }}
              w={{ base: "100%", md: "75%" }}
              lineHeight={{ base: "170%", md: "32px" }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [-50, 0], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                No matter how you want to collect payments, AlliancePay gives
                you the flexibility to choose what works best for your business.
                From full API integrations to hosted checkouts and simple
                payment links, we make getting paid effortless, secure, and
                perfectly suited to your needs.
              </motion.div>
            </Box>

            <Flex align="center" gap="16px" mt="32px">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [50, 0], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <Box w={{ base: "100%", md: "190px" }}>
                  <Link
                    href="https://alliance-pay.readme.io/reference"
                    target="_blank"
                  >
                    <Button
                      h={{ base: "50px", md: "58px" }}
                      w="full"
                      bg="linear-gradient(to right, #059669, #2563EB)"
                      color="#fff"
                      border="none"
                    >
                      API Reference
                    </Button>
                  </Link>
                </Box>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [-50, 0], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <Box w={{ base: "100%", md: "214px" }}>
                  <Link
                    href="https://alliance-pay.readme.io/docs/introduction"
                    target="_blank"
                  >
                    <Button
                      border="2px solid #475569"
                      bg="transparent"
                      gap="12px"
                      w="full"
                      h={{ base: "50px", md: "58px" }}
                    >
                      API Documentation
                    </Button>
                  </Link>
                </Box>
              </motion.div>
            </Flex>
          </Box>

          <Flex justifyContent="flex-end" w={{ base: "full", md: "50%" }}>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <Image
                src="/assets/img79.png"
                w={{ base: "", md: "592px" }}
                borderRadius="16px"
                h={{ base: "", md: "unset" }}
              />
            </motion.div>
          </Flex>
        </Flex>{" "}
      </Box>
    </Flex>
  );
};

export default Hero;
