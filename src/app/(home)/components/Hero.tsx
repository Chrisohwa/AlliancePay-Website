"use client";
import React from "react";
import { Box, Button, Flex, Icon, Text, useMediaQuery } from "@chakra-ui/react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { BiWallet } from "react-icons/bi";
import { motion } from "framer-motion";
import { RxLightningBolt } from "react-icons/rx";
import { RiShieldCheckLine, RiSmartphoneLine } from "react-icons/ri";

const Hero = () => {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");

  const mapping = [
    {
      title: "Easy",
      icon: RxLightningBolt,
      bg: "#CEE1F8",
      color: "#1C6AC7",
    },
    {
      title: "Secured",
      icon: RiShieldCheckLine,
      bg: "#DCFCE7",
      color: "#16A34A",
    },
    {
      title: "Responsive",
      icon: RiSmartphoneLine,
      bg: "#D1ADF9",
      color: "#9938FA",
    },
  ];
  return (
    <Flex
      justifyContent="center"
      px="18px"
      className="full_width"
      pos="relative"
      overflow="hidden"
      minH="100vh"
      pb="30px"
    >
      <video
        src="https://dvpqo0ejxdi7v.cloudfront.net/hero_vidopt.mp4"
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
        fontFamily="SF Pro Display"
        zIndex={1}
      >
        <Flex justifyContent="flex-end" mr="30px">
          <Flex
            bg="#1E293B4D"
            backdropFilter="blur(4px)"
            borderRadius="12px"
            w={{ base: "", md: "64px" }}
            h={{ base: "", md: "64px" }}
            justifyContent="center"
            align="center"
          >
            <BiWallet color="#60A5FA" />
          </Flex>
        </Flex>

        <Box
          fontSize={{ base: "35px", md: "72px" }}
          lineHeight="120%"
          fontWeight={700}
          w={{ base: "100%", md: "50%" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Accept payments{" "}
            <span
              style={{
                background:
                  "linear-gradient(to right, #60A5FA, #C084FC, #34D399)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "inline-block",
              }}
            >
              Globally
            </span>
          </motion.div>
        </Box>

        <Box
          my={{ base: "30px", md: "43px" }}
          color="#CBD5E1"
          fontSize={{ base: "17px", md: "24px" }}
          lineHeight="32px"
          w={{ base: "100%", md: "35.8rem" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Imagine a world where accepting payments works exactly as it should;
            fast, simple, secure and made for you. That's AlliancePay
          </motion.div>
        </Box>

        <Flex
          align="flex-start"
          justifyContent="space-between"
          flexDir={{ base: "column", md: "row" }}
        >
          <Flex
            align="center"
            gap="24px"
            w={{ base: "full", md: "fit-content" }}
          >
            <Box w={{ base: "100%", md: "215px" }}>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [-50, 0], opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                <Link
                  href="https://merchant.alliancepay.cloud/signup"
                  target="_blank"
                >
                  <Button
                    h={{ base: "50px", md: "68px" }}
                    gap="12px"
                    w="full"
                    color="#fff"
                    display="flex"
                    borderRadius="12px"
                    border="none"
                    bg="linear-gradient(to right, #2563EB, #9333EA)"
                  >
                    Get Started
                    <FaArrowRight size="1px" />
                  </Button>
                </Link>
              </motion.div>
            </Box>

            <Box w={{ base: "100%", md: "215px" }}>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [-50, 0], opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                <Link href="/contact-us?type=Contact Sales" target="_blank">
                  <Button
                    borderRadius="12px"
                    border="2px solid #475569"
                    bg="transparent"
                    w="full"
                    h={{ base: "50px", md: "68px" }}
                  >
                    Talk to Sales
                  </Button>
                </Link>
              </motion.div>
            </Box>
          </Flex>

          <Flex
            flexDir="column"
            align="flex-end"
            mt={{ base: "50px", md: "unset" }}
            gap="18px"
          >
            <Flex
              bg="#1E293B4D"
              backdropFilter="blur(4px)"
              borderRadius="12px"
              w={{ base: "", md: "64px" }}
              h={{ base: "", md: "64px" }}
              justifyContent="center"
              align="center"
            >
              <BiWallet color="#C084FC" />
            </Flex>
          </Flex>
        </Flex>

        <Flex mt={{ base: "50px", md: "43px" }}>
          {mapping.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.3 }}
            >
              <Flex align="center" gap="12px" px={{ base: "10px", md: "20px" }}>
                <Flex
                  bg={item.bg}
                  rounded="full"
                  w={{ base: "30px", md: "48px" }}
                  h={{ base: "30px", md: "48px" }}
                  justifyContent="center"
                  align="center"
                  color="#fff"
                >
                  <Icon as={item.icon} color={item.color} />
                </Flex>

                <Text
                  color="#EAEBEB"
                  fontSize={{ base: "14px", md: "16px" }}
                  fontWeight={500}
                >
                  {item?.title}
                </Text>
              </Flex>
            </motion.div>
          ))}
        </Flex>
      </Box>
    </Flex>
  );
};

export default Hero;
