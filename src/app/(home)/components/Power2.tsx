"use client";
import React from "react";
import { Box, Button, Flex, Text, useMediaQuery } from "@chakra-ui/react";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import Link from "next/link";

const Power2 = () => {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");
  // @ts-ignore
  const [isPhone] = useMediaQuery("(max-width: 654px)");

  return (
    <Flex
      mt={{ base: "100px", md: "160px" }}
      justifyContent="center"
      px="18px"
      className="full_width"
      pos="relative"
      overflow="hidden"
      p={{ base: "20px 18px 50px", md: "28px 18px 72px" }}
      bg={
        isPhone
          ? "linear-gradient(to right, #2563EB 30%, #9333EA)"
          : "linear-gradient(to right, #FFFFFF 1%, #2563EB 30%, #9333EA)"
      }
    >
      <Box
        w={isMobile ? "100%" : "1350px"}
        pos="relative"
        color="#fff"
        fontFamily="SF Pro Display"
        zIndex={1}
      >
        <Flex justifyContent="center">
          <Flex flexDir="column" w={{ base: "100%", md: "80%" }}>
            <Flex flexDir="column" w={{ base: "100%", md: "54%" }}>
              <Box
                color="#EAEBEB"
                fontWeight={700}
                fontSize={{ base: "30px", md: "48px" }}
                lineHeight={{ base: "30px", md: "48px" }}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ x: [-50, 0], opacity: 1 }}
                  transition={{ duration: 1 }}
                >
                  Let's Power Your Business
                </motion.div>
              </Box>
              <Box
                color="#EAEBEB"
                fontWeight={700}
                textAlign="end"
                mr="50px"
                fontSize={{ base: "30px", md: "48px" }}
                lineHeight={{ base: "30px", md: "48px" }}
                style={{
                  background:
                    "linear-gradient(to right, #FFFFFF, #7FD7E8, #D7C2E5)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline-block",
                }}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ x: [50, 0], opacity: 1 }}
                  transition={{ duration: 1 }}
                >
                  Today
                </motion.div>
              </Box>
            </Flex>

            <Flex justifyContent="center">
              <Box
                mt="9px"
                textAlign="center"
                w={{ base: "", md: "55%" }}
                color="#EAEBEB"
                fontSize={{ base: "16px", md: "20px" }}
                lineHeight={{ base: "20px", md: "28px" }}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ x: [50, 0], opacity: 1 }}
                  transition={{ duration: 1 }}
                >
                  Create your account today or speak with our team to find the
                  perfect solution for your business.
                </motion.div>
              </Box>
            </Flex>

            <Flex mt="48px" justifyContent="center" align="center" gap="16px">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [50, 0], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <Link
                  href="https://merchant.alliancepay.cloud/signup"
                  target="_blank"
                >
                  <Button
                    w={{ base: "", md: "215px" }}
                    h={{ base: "50px", md: "68px" }}
                    border="none"
                    bg="linear-gradient(to right, #0E0F4E, #9333EA)"
                  >
                    Sign Up Now
                    <FaArrowRight size="10px" />
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [-50, 0], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <Link href="/contact-us?type=Contact Sales" target="_blank">
                  <Button
                    borderRadius="12px"
                    border="1px solid #F7F0FF"
                    bg="transparent"
                    w={{ base: "", md: "167px" }}
                    h={{ base: "50px", md: "68px" }}
                  >
                    Talk to Sales
                  </Button>
                </Link>
              </motion.div>
            </Flex>
          </Flex>
        </Flex>
      </Box>
    </Flex>
  );
};

export default Power2;
