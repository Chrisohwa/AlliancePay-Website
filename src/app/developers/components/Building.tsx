"use client";
import React from "react";
import {
  Box,
  Button,
  Flex,
  Grid,
  Icon,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";
import { build } from "@/store/constants";
import Link from "next/link";
import { LuUser } from "react-icons/lu";
import { FaArrowRight } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { motion } from "framer-motion";

const Building = () => {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");
  return (
    <Flex
      justifyContent="center"
      px="18px"
      className="full_width"
      fontFamily="SF Pro Display"
      mt={{ base: "80px", md: "150px" }}
      py={{ base: "60px", md: "96px" }}
      bg="linear-gradient(to bottom right, #064E3B, #1E3A8A, #581C87)"
    >
      <Box w={isMobile ? "100%" : "1350px"}>
        <Flex flexDir="column" align="center" textAlign="center">
          <Box
            color="#fff"
            fontWeight={700}
            fontSize={{ base: "30px", md: "60px" }}
            lineHeight={{ base: "", md: "60px" }}
            style={{
              background:
                "linear-gradient(to right, #FFFFFF, #D1FAE5, #DBEAFE)",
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
              Start building today
            </motion.div>
          </Box>
          <Box
            mt="24px"
            color="#CBD5E1"
            display={{ base: "none", md: "flex" }}
            fontSize={{ base: "15px", md: "18px" }}
            lineHeight={{ base: "160%", md: "28px" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Get your API keys and start accepting payments. Our
              <br /> comprehensive documentation and support team will guide you
              every step
              <br /> of the way.
            </motion.div>
          </Box>
          <Box
            mt="24px"
            color="#CBD5E1"
            display={{ base: "flex", md: "none" }}
            fontSize={{ base: "15px", md: "18px" }}
            lineHeight={{ base: "160%", md: "28px" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Get your API keys and start accepting payments. Our comprehensive
              documentation and support team will guide you every step of the
              way.
            </motion.div>
          </Box>
        </Flex>

        <Grid
          mt={{ base: "40px", md: "64px" }}
          templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(3, 1fr)" }}
          gap="32px"
        >
          {build.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.2 }}
            >
              <Flex
                flexDir="column"
                align="center"
                p={{ base: "20px", md: "33px" }}
                borderRadius="16px"
                border="1px solid #33415580"
                bg="#1E293B4D"
                backdropFilter="blur(4px)"
              >
                <Flex
                  bg={`linear-gradient(to right, ${item.color1}, ${item.color2})`}
                  borderRadius={{ base: "8px", md: "12px" }}
                  w={{ base: "40px", md: "60px" }}
                  h={{ base: "40px", md: "60px" }}
                  justifyContent="center"
                  align="center"
                >
                  <Icon as={item.icon} color="#EAEBEB" />
                </Flex>
                <Text
                  mt="24px"
                  mb="16px"
                  color="#fff"
                  fontWeight={600}
                  fontSize={{ base: "15px", md: "18px" }}
                  lineHeight={{ base: "", md: "28px" }}
                >
                  {item.title}
                </Text>
                <Text
                  mb="24px"
                  color="#94A3B8"
                  fontSize={{ base: "13px", md: "15px" }}
                  lineHeight={{ base: "160%", md: "24px" }}
                >
                  {item.desc}
                </Text>
              </Flex>
            </motion.div>
          ))}
        </Grid>

        <Flex flexDir="column" align="center" mt={{ base: "30px", md: "64px" }}>
          <Flex
            align="center"
            flexWrap={{ base: "wrap", md: "nowrap" }}
            justifyContent="center"
            gap="16px"
            w="full"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <Box w={{ base: "100%", md: "182px" }}>
                <Link
                  href="https://merchant.alliancepay.cloud/signup"
                  target="_blank"
                >
                  <Button
                    color="#0F172A"
                    bg="#fff"
                    h={{ base: "40px", md: "58px" }}
                    w="full"
                    gap="8px"
                  >
                    Sign Up
                    <FaArrowRight />
                  </Button>
                </Link>
              </Box>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <Box w={{ base: "100%", md: "201px" }}>
                <Link href="/contact-us?type=Contact Sales" target="_blank">
                  <Button
                    color="#fff"
                    bg="transparent"
                    border="1px solid #475569"
                    gap="8px"
                    w="full"
                    h={{ base: "40px", md: "58px" }}
                  >
                    <LuUser />
                    Contact Sales
                  </Button>{" "}
                </Link>
              </Box>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <Box>
                <Link
                  href="https://alliance-pay.readme.io/docs/introduction"
                  target="_blank"
                >
                  <Button
                    color="#fff"
                    bg="transparent"
                    gap="8px"
                    w="full"
                    border="none"
                    h={{ base: "40px", md: "58px" }}
                  >
                    <IoEyeOutline />
                    View API Documentation
                  </Button>{" "}
                </Link>
              </Box>
            </motion.div>
          </Flex>
        </Flex>
      </Box>
    </Flex>
  );
};

export default Building;
