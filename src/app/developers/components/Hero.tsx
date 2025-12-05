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
import { FaCode } from "react-icons/fa";
import { MdOutlinePlayCircle } from "react-icons/md";
import { RiToolsFill } from "react-icons/ri";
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
        src="https://dvpqo0ejxdi7v.cloudfront.net/img71opt.webp"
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
      <Flex
        align="flex-start"
        w={isMobile ? "100%" : "1350px"}
        pos="relative"
        justifyContent="space-between"
        flexDir={{ base: "column", md: "row" }}
        gap={{ base: "50px", md: "unset" }}
        mt={{ base: "170px", md: "250px" }}
        color="#fff"
        zIndex={1}
      >
        <Box w={{ base: "100%", md: "60%" }}>
          <Flex
            bg="#3B82F633"
            rounded="full"
            align="center"
            gap="5px"
            p="8px 16px"
            color="#60A5FA"
            fontSize="14px"
            w="fit-content"
            fontWeight={500}
          >
            <RiToolsFill />
            <Text>Developer Tools</Text>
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
                  background: "linear-gradient(to right, #60A5FA, #C084FC)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline-block",
                }}
              >
                Confidence
              </span>
            </motion.div>
          </Box>
          <Box
            mt="9px"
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
              Build amazing payment experiences effortlessly with AlliancePay
              APIs; simple, powerful and built for developers. <br />
              <br />
              Integrate our RESTful API directly into your platform for complete
              control and a seamless payment experience. Whether you are
              building from scratch or expanding existing products, our tools
              make integration smooth and efficient.
            </motion.div>
          </Box>

          <Flex align="center" gap="16px" mt="32px">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <Box w={{ base: "100%", md: "215px" }}>
                <Link
                  href="https://alliance-pay.readme.io/reference"
                  target="_blank"
                >
                  <Button
                    h={{ base: "50px", md: "68px" }}
                    gap="12px"
                    w="full"
                    color="#fff"
                    display="flex"
                    border="none"
                    bg="#2563EB"
                  >
                    <FaCode size="1px" />
                    SAPI Reference
                  </Button>
                </Link>
              </Box>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <Box w={{ base: "100%", md: "215px" }}>
                <Link
                  href="https://alliance-pay.readme.io/docs/introduction"
                  target="_blank"
                >
                  <Button
                    border="2px solid #475569"
                    bg="transparent"
                    gap="12px"
                    w="full"
                    h={{ base: "50px", md: "68px" }}
                  >
                    <MdOutlinePlayCircle />
                    API Documentation
                  </Button>
                </Link>
              </Box>
            </motion.div>
          </Flex>
        </Box>

        <Flex justifyContent="flex-end" w={{ base: "full", md: "40%" }}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Image
              src="/assets/img107.png"
              w={{ base: "", md: "552px" }}
              borderRadius="16px"
              h={{ base: "", md: "unset" }}
            />
          </motion.div>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default Hero;
