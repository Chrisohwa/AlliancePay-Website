"use client";
import React from "react";
import { Box, Button, Flex, Icon, Text, useMediaQuery } from "@chakra-ui/react";
import { int, trans } from "@/store/constants";
import { MdCheck, MdOutlineHeadsetMic } from "react-icons/md";
import { RiGiftLine, RiUserAddLine } from "react-icons/ri";
import { motion } from "framer-motion";
import Link from "next/link";

const Simple = () => {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");
  return (
    <Flex
      justifyContent="center"
      px="18px"
      className="full_width"
      pt={{ base: "40px", md: "74px" }}
      bg="linear-gradient(to right, #0F172A, #1E293B, #0F172A)"
    >
      <Box w={isMobile ? "100%" : "1350px"}>
        <Box mb={{ base: "60px", md: "112px" }} textAlign="center">
          <Box
            fontSize={{ base: "30px", md: "48px" }}
            lineHeight={{ base: "33px", md: "48px" }}
            fontWeight={700}
            style={{
              background: "linear-gradient(to right, #FFFFFF, #CBD5E1)",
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
              Simple, transparent{" "}
              <span
                style={{
                  background: "linear-gradient(to right, #60A5FA, #C084FC)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline-block",
                }}
              >
                pricing structure
              </span>
            </motion.div>
          </Box>
          <Box
            mt="24px"
            color="#94A3B8"
            fontSize={{ base: "16px", md: "20px" }}
            lineHeight={{ base: "28px", md: "28px" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              No setup fees, no monthly charges. Pay only when you receive
              payments.
            </motion.div>
          </Box>
        </Box>

        <Flex
          justifyContent="center"
          flexDir={{ base: "column", md: "row" }}
          align="center"
          gap="32px"
        >
          {trans.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.2 }}
            >
              <Box
                w={{ base: "100%", md: "500px" }}
                border="1px solid #33415580"
                bg="#1E293B80"
                p="33px"
                backdropFilter="blur(4px)"
                borderRadius="16px"
              >
                <Flex
                  justifyContent="center"
                  align="center"
                  borderRadius="16px"
                  w={{ base: "30px", md: "48px" }}
                  bg={`linear-gradient(to right, ${item.color1}, ${item.color2})`}
                  h={{ base: "30px", md: "48px" }}
                >
                  <Icon
                    as={item.icon}
                    color="#EAEBEB"
                    w={{ base: "16px", md: "20px" }}
                    h={{ base: "16px", md: "20px" }}
                  />
                </Flex>

                <Text
                  mt="24px"
                  mb="16px"
                  color="#EAEBEB"
                  fontWeight={700}
                  fontSize={{ base: "20px", md: "30px" }}
                  lineHeight={{ base: "28px", md: "36px" }}
                >
                  {item.title}
                </Text>

                <Text
                  color="#CEE1F8"
                  fontSize={{ base: "14px", md: "16px" }}
                  lineHeight={{ base: "20px", md: "24px" }}
                >
                  {item.desc}
                </Text>

                <Flex color="#EAEBEB" align="flex-start" mt="32px" mb="16px">
                  <Text
                    fontSize={{ base: "30px", md: "48px" }}
                    lineHeight={{ base: "30px", md: "48px" }}
                    fontWeight={700}
                  >
                    {item?.price}
                  </Text>
                  <Text>per transaction</Text>
                </Flex>
                <Box
                  bg={item.color}
                  border={`1px solid ${item.bc}`}
                  borderRadius="8px"
                  p="17px"
                >
                  <Flex align="center" gap="8px" color={item.color3}>
                    <Icon as={item.icon2} w="16px" h="16px" />
                    <Text
                      fontWeight={600}
                      fontSize={{ base: "14px", md: "16px" }}
                    >
                      {item.title2}
                    </Text>
                  </Flex>
                  <Text mt="8px" color={item.color4} fontSize="14px">
                    {item.desc2}
                  </Text>
                </Box>

                <Flex flexDir="column" gap="16px" mt="32px">
                  {item?.sub?.map((sub, index) => (
                    <Flex key={index} align="center" gap="12px">
                      <MdCheck color="#09E2BA" />
                      <Text color="#E4EFFB">{sub}</Text>
                    </Flex>
                  ))}
                </Flex>

                <Link
                  href={
                    i === 0
                      ? "https://merchant.alliancepay.cloud/signup"
                      : "/contact-us?type=Contact Sales"
                  }
                  target="_blank"
                >
                  <Button
                    mt="112px"
                    w="full"
                    h={{ base: "", md: "57px" }}
                    bg={
                      i === 0
                        ? "linear-gradient(to right, #2563EB, #0891B2)"
                        : "transparent"
                    }
                    color="#EAEBEB"
                    border={i === 0 ? "none" : "1px solid #606262"}
                  >
                    {i === 0 ? <RiUserAddLine /> : <MdOutlineHeadsetMic />}
                    {i === 0 ? "Get Started" : "Contact Sales"}
                  </Button>
                </Link>
              </Box>
            </motion.div>
          ))}
        </Flex>

        <Flex justifyContent="center">
          <Box
            mt="64px"
            bg="#1E293B4D"
            borderRadius="12px"
            w="fit-content"
            p="33px"
            backdropBlur="blur(4px)"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <Flex align="center" gap="8px" justifyContent="center">
                <RiGiftLine color="#09E2BA" />
                <Text
                  color="#EAEBEB"
                  fontWeight={700}
                  fontSize={{ base: "", md: "24px" }}
                  lineHeight={{ base: "", md: "32px" }}
                >
                  100% Free Integration
                </Text>
              </Flex>
            </motion.div>
            <Box
              mt="16px"
              color="#E4EFFB"
              fontSize={{ base: "", md: "18px" }}
              lineHeight={{ base: "", md: "28px" }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [50, 0], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                It's completely free to integrate AlliancePay! No setup fees, no
                monthly charges, no hidden costs.
              </motion.div>
            </Box>

            <Flex
              mt="24px"
              gap="32px"
              flexWrap={{ base: "wrap", md: "nowrap" }}
              justifyContent="center"
            >
              {int.map((item, i) => (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ x: [50, 0], opacity: 1 }}
                  transition={{ duration: 1, delay: i * 0.2 }}
                >
                  <Flex key={i} align="center" gap="8px" fontSize="14px">
                    <Icon color={item.color} as={item.icon} w="20px" h="20px" />
                    <Text color="#CEE1F8"> {item.title}</Text>
                  </Flex>
                </motion.div>
              ))}
            </Flex>
          </Box>
        </Flex>
      </Box>
    </Flex>
  );
};

export default Simple;
