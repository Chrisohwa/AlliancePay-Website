"use client";
import React from "react";
import { Box, Button, Flex, Text, useMediaQuery } from "@chakra-ui/react";
import { FaArrowRight } from "react-icons/fa";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

const Accept = () => {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");
  // @ts-ignore
  const [isPhone] = useMediaQuery("(max-width: 654px)");
  const pathname = usePathname();

  return (
    <Flex
      mt={{
        base: pathname === "/solutions" || pathname === "/" ? "" : "80px",
        md: pathname === "/solutions" || pathname === "/" ? "" : "160px",
      }}
      justifyContent="center"
      px="18px"
      className="full_width"
      pos="relative"
      overflow="hidden"
      p={{ base: "30px 18px", md: "80px 18px" }}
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
                  whileInView={{ x: [50, 0], opacity: 1 }}
                  transition={{ duration: 1 }}
                >
                  Accept Payments Globally
                </motion.div>
              </Box>
            </Flex>

            <Flex justifyContent="center">
              <Box
                mt="28px"
                textAlign="center"
                w={{ base: "100%", md: "45%" }}
                color="#EAEBEB"
                fontSize={{ base: "16px", md: "20px" }}
                lineHeight={{ base: "20px", md: "28px" }}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ x: [-50, 0], opacity: 1 }}
                  transition={{ duration: 1 }}
                >
                  Join businesses already using AlliancePay to grow their
                  revenue.
                </motion.div>
              </Box>
            </Flex>

            <Flex mt="20px" justifyContent="center" align="center" gap="16px">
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
                    w={{ base: "", md: "250px" }}
                    h={{ base: "50px", md: "62px" }}
                    border="none"
                    bg="#141568"
                  >
                    Create account
                    <FaArrowRight size="10px" />
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [-50, 0], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <Link href="/contact-us" target="_blank">
                  <Button
                    border="1px solid #F7F0FF"
                    bg="transparent"
                    w={{ base: "", md: "209px" }}
                    h={{ base: "50px", md: "62px" }}
                  >
                    Contact Our Team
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

export default Accept;
