"use client";
import React from "react";
import {
  Box,
  Button,
  Flex,
  Icon,
  Image,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";
import { connectssss } from "@/store/constants";
import { PiUsersThreeBold } from "react-icons/pi";
import { motion } from "framer-motion";
import Link from "next/link";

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
      fontFamily="SF Pro Display"
    >
      <Image
        src="/assets/img122.jpg"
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
        <Flex align="flex-end" justifyContent="space-between">
          <Flex
            border="1px solid #3B82F64D"
            rounded="full"
            bg="linear-gradient(to right, #3B82F633, #A855F733)"
            p="9px 17px"
            gap="8px"
            align="center"
          >
            <PiUsersThreeBold size="12px" color="#60A5FA" />
            <Text color="#93C5FD" fontSize="14px" fontWeight={500}>
              Reach Out to Us
            </Text>
          </Flex>

          <Box
            p="17px"
            borderRadius="12px"
            w="fit-content"
            bg="#1E293BE5"
            mt="-10px"
            border="1px solid #33415580"
            backdropFilter="blur(4px)"
          >
            <Text color="#34D399" fontWeight={700} fontSize="20px">
              99%
            </Text>
            <Text fontSize="14px" color="#CBD5E1">
              Uptime
            </Text>
          </Box>
        </Flex>

        <Box
          mt="24px"
          fontSize={{ base: "40px", md: "60px" }}
          lineHeight={{ base: "50px", md: "72px" }}
          fontWeight={700}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <span
              style={{
                background:
                  "linear-gradient(to bottom, #FFFFFF, #DBEAFE, #F3E8FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "inline-block",
              }}
            >
              Affordable pricing, <br />
              for every business
            </span>
          </motion.div>
        </Box>

        <Box
          mt={{ base: "15px", md: "24px" }}
          mb={{ base: "20px", md: "32px" }}
          color="#CBD5E1"
          fontSize={{ base: "15px", md: "20px" }}
          lineHeight={{ base: "28px", md: "32px" }}
          w={{ base: "100%", md: "38%" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Our pricing is affordable and value driven, designed to suit your
            business whether you are receiving payments locally or globally.
          </motion.div>
        </Box>

        <Flex
          align="center"
          justifyContent={{ base: "center", md: "flex-start" }}
          gap="24px"
          flexDir={{ base: "column", md: "row" }}
          w={{ base: "", md: "55%" }}
        >
          {connectssss.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.2 }}
            >
              <Flex
                flexDir="column"
                align="center"
                border="1px solid #33415580"
                backdropFilter="blur(4px)"
                borderRadius="12px"
                bg="#1E293B4D"
                textAlign="center"
                p="25px"
              >
                <Flex
                  justifyContent="center"
                  align="center"
                  w={{ base: "", md: "48px" }}
                  bg={item.bg}
                  h={{ base: "", md: "48px" }}
                >
                  <Icon
                    as={item.icon}
                    color={item.color}
                    w={{ base: "", md: "20px" }}
                    h={{ base: "", md: "20px" }}
                  />
                </Flex>
                <Text
                  color="#EAEBEB"
                  mt="16px"
                  mb="8px"
                  fontSize="16px"
                  fontWeight={500}
                >
                  {item.title}
                </Text>
                <Text color="#CEE1F8" fontSize="14px">
                  {item.desc}
                </Text>
              </Flex>
            </motion.div>
          ))}
        </Flex>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Link href="/contact-us" target="_blank">
            <Button
              mt="78px"
              border="none"
              bg="linear-gradient(to right, #2563EB, #9333EA)"
              h={{ base: "", md: "58px" }}
              w={{ base: "", md: "191px" }}
            >
              Contact Us
            </Button>
          </Link>
        </motion.div>
      </Box>
    </Flex>
  );
};

export default Hero;
