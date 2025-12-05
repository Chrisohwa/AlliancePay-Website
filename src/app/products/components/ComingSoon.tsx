"use client";
import React from "react";
import { Box, Button, Flex, Image } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

const ComingSoon = () => {
  return (
    <Box
      mt={{ base: "130px", md: "300px" }}
      mb={{ base: "150px", md: "200px" }}
      color="#fff"
    >
      <Flex justifyContent="center">
        <Box w={{ base: "100%", md: "95%" }}>
          <Flex
            flexDir="column"
            align="center"
            bg="linear-gradient(to right, #1E293BCC, #334155CC)"
            borderRadius="16px"
            p="33px"
            textAlign="center"
            border="1px solid #475569"
            backdropFilter="blur(4px)"
          >
            <Flex
              color="#fff"
              bg="linear-gradient(to right, #2563EB, #9333EA)"
              justifyContent="center"
              align="center"
              w={{ base: "40px", md: "60px" }}
              h={{ base: "40px", md: "60px" }}
              borderRadius="16px"
            >
              <Image src="/assets/img106.png" w="25px" h="32px" />
            </Flex>
            <Box
              mt="24px"
              color="#fff"
              fontSize={{ base: "20px", md: "28px" }}
              fontWeight={700}
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [-50, 0], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                More Payment Options (Coming Soon)
              </motion.div>
            </Box>
            <Box
              mt="16px"
              color="#CBD5E1"
              textAlign="center"
              fontSize={{ base: "15px", md: "16px" }}
              lineHeight={{ base: "160%", md: "29px" }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [50, 0], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                We are always innovating to give your customers more ways to
                pay. <br />
                Soon, you will be able to accept payments through even more
                channels to make checkout faster, easier, and more convenient.
              </motion.div>
            </Box>

            <Flex
              align="center"
              gap="24px"
              mt="60px"
              w="100%"
              justifyContent="center"
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [-50, 0], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <Box
                  w={{ base: "100%", md: "215px" }}
                  flex={{ base: 1, md: "none" }}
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
                whileInView={{ x: [50, 0], opacity: 1 }}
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
          </Flex>
        </Box>
      </Flex>
    </Box>
  );
};

export default ComingSoon;
