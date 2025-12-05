"use client";
import React from "react";
import { bene, oppo } from "@/store/constants";
import { Box, Button, Flex, Grid, Icon, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Link from "next/link";

const Opp = () => {
  return (
    <div>
      <Box mt={{ base: "60px", md: "170px" }}>
        <Flex flexDir="column" align="center" textAlign="center">
          <Box
            fontWeight={700}
            fontSize={{ base: "20px", md: "33px" }}
            lineHeight={{ base: "", md: "40px" }}
            color="#fff"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Partnership Opportuinities
            </motion.div>
          </Box>
          <Box
            color="#CBD5E1"
            mt="16px"
            fontSize={{ base: "15px", md: "18px" }}
            lineHeight={{ base: "160%", md: "28px" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Choose the partnership model that best fits your business goals
              and capabilities.
            </motion.div>
          </Box>
        </Flex>

        <Grid
          mt={{ base: "60px", md: "109px" }}
          gap="32px"
          templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(3, 1fr)" }}
        >
          {oppo.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.2 }}
            >
              <Box
                bg="#1E293BCC"
                border="1px solid #334155"
                borderRadius="16px"
                p="25px"
                backdropFilter="blur(4px)"
              >
                <Flex align="center" justifyContent="space-between">
                  <Flex
                    bg={`linear-gradient(to right, ${item.color1}, ${item.color2})`}
                    borderRadius={{ base: "8px", md: "12px" }}
                    w={{ base: "40px", md: "64px" }}
                    h={{ base: "40px", md: "64px" }}
                    justifyContent="center"
                    align="center"
                  >
                    <Icon color="#fff" as={item.icon} w="25px" h="25px" />
                  </Flex>
                </Flex>

                <Text
                  mt="24px"
                  mb="12px"
                  color="#fff"
                  fontWeight={700}
                  fontSize={{ base: "150x", md: "18px" }}
                  lineHeight={{ base: "", md: "28px" }}
                >
                  {item.title}
                </Text>
                <Text
                  color="#94A3B8"
                  fontSize={{ base: "13px", md: "15px" }}
                  lineHeight={{ base: "160%", md: "26px" }}
                >
                  {item.desc}
                </Text>
              </Box>
            </motion.div>
          ))}
        </Grid>

        <Flex justifyContent="center">
          <Link href="/contact-us?type=Partnership" target="_blank">
            <Button
              mt="100px"
              border="none"
              bg="linear-gradient(to right, #2563EB, #9333EA)"
              h={{ base: "", md: "58px" }}
              w={{ base: "", md: "196px" }}
              color="#fff"
            >
              Let Us Partner
            </Button>
          </Link>
        </Flex>
        <Flex
          mt="66px"
          bg="linear-gradient(to right, #1E293BCC, #334155CC)"
          border="1px solid #475569"
          borderRadius="16px"
          gap={{ base: "24px", md: "48px" }}
          p={{ base: "26px", md: "49px" }}
          backdropFilter="blur(4px)"
          flexDir={{ base: "column", md: "row" }}
        >
          <Box w="full">
            <Text fontWeight={700} fontSize={{ base: "", md: "28px" }}>
              <span
                style={{
                  background: "linear-gradient(to right, #FFFFFF, #BFDBFE)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline-block",
                }}
              >
                Become a Partner
              </span>
            </Text>
            <Text mt="24px" color="#CBD5E1" w={{ base: "", md: "60%" }}>
              Gain access to shared growth opportunities and collaborative
              innovation.
            </Text>
            <Link href="/contact-us?type=Partnership" target="_blank">
              <Button
                my="32px"
                border="none"
                bg="linear-gradient(to right, #2563EB, #9333EA)"
                h={{ base: "", md: "58px" }}
                w={{ base: "", md: "180px" }}
                color="#fff"
              >
                Let's Partner
              </Button>
            </Link>
          </Box>

          <Box w="full">
            <Text
              color="#fff"
              fontWeight={700}
              fontSize={{ base: "", md: "18px" }}
            >
              Partner Benefits
            </Text>
            <Flex mt="24px" flexDir="column" gap="16px">
              {bene.map((item, i) => (
                <Flex
                  key={i}
                  align={{ base: "flex-start", md: "center" }}
                  gap="16px"
                  flexDir={{ base: "column", md: "row" }}
                >
                  <Flex
                    bg="linear-gradient(to right, #3B82F6, #A855F7)"
                    justifyContent="center"
                    borderRadius="8px"
                    align="center"
                    w="40px"
                    h="40px"
                  >
                    <Icon as={item.icon} w="20px" h="20px" color="#fff" />
                  </Flex>
                  <Box>
                    <Text color="#fff" fontWeight={600} fontSize="15px">
                      {item.title}
                    </Text>
                    <Text color="#CBD5E1" fontSize="13px" mt="4px">
                      {item.desc}
                    </Text>
                  </Box>
                </Flex>
              ))}
            </Flex>
          </Box>
        </Flex>
      </Box>
    </div>
  );
};

export default Opp;
