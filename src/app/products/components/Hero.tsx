"use client";
import React from "react";
import { Box, Button, Flex, Image, useMediaQuery } from "@chakra-ui/react";
import Link from "next/link";
import { BiWallet } from "react-icons/bi";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const Hero = () => {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");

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
      <Image
        src="https://dvpqo0ejxdi7v.cloudfront.net/img34opt.webp"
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
      <Box
        w={isMobile ? "100%" : "1350px"}
        pos="relative"
        mt={{ base: "100px", md: "200px" }}
        color="#fff"
        zIndex={1}
      >
        <Flex justifyContent="flex-end" mr="60px">
          <Flex
            bg="#1E293B4D"
            backdropFilter="blur(4px)"
            borderRadius="12px"
            w={{ base: "40px", md: "64px" }}
            h={{ base: "40px", md: "64px" }}
            justifyContent="center"
            align="center"
          >
            <BiWallet color="#60A5FA" />
          </Flex>
        </Flex>

        <Box
          fontSize={{ base: "30px", md: "60px" }}
          textAlign={{ base: "start", md: "end" }}
          lineHeight={{ base: "150%", md: "70px" }}
          fontWeight={700}
          w={{ base: "100%", md: "53%" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Accept Online Payments?{" "}
            <span style={{ color: "#67E8F9" }}>Card Payments</span>
          </motion.div>
        </Box>

        <Flex align="flex-end" justifyContent="space-between">
          <Box
            mt={{ base: "40px", md: "62px" }}
            mb={{ base: "50px", md: "82px" }}
            color="#CBD5E1"
            fontSize={{ base: "", md: "20px" }}
            lineHeight={{ base: "180%", md: "32px" }}
            w={{ base: "100%", md: "45%" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              With AlliancePay, you can accept card payments seamlessly, whether
              your customers are next door or across the globe. Our card payment
              solution is designed to be fast, secure, and reliable, empowering
              your business to grow without borders.
            </motion.div>
          </Box>

          <Flex
            bg="#1E293B4D"
            backdropFilter="blur(4px)"
            borderRadius="12px"
            w={{ base: "40px", md: "64px" }}
            h={{ base: "40px", md: "64px" }}
            justifyContent="center"
            align="center"
          >
            <BiWallet color="#C084FC" />
          </Flex>
        </Flex>
        <Flex
          mt={{ base: "30px", md: "unset" }}
          align="center"
          gap="24px"
          w="100%"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Box
              w={{ base: "100%", md: "215px" }}
              flex={{ base: 1, md: "none" }}
            >
              <Link
                href="/https://merchant.alliancepay.cloud/signup"
                target="_blank"
              >
                <Button
                  h={{ base: "50px", md: "68px" }}
                  gap="12px"
                  w="full"
                  color="#fff"
                  border="none"
                  bg="linear-gradient(to right, #2563EB, #9333EA)"
                >
                  Get Started
                  <FaArrowRight />
                </Button>
              </Link>
            </Box>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Link href="/contact-us" target="_blank">
              <Button
                border="2px solid #898B8B"
                bg="transparent"
                color="#F7F7F7"
                w={{ base: "100%", md: "186px" }}
                h={{ base: "50px", md: "68px" }}
              >
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </Flex>
      </Box>
    </Flex>
  );
};

export default Hero;
