"use client";
import React from "react";
import { Box, Flex, Icon, Image, Text, useMediaQuery } from "@chakra-ui/react";
import { opts } from "@/store/constants";
import { motion } from "framer-motion";

const Integration = () => {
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
      py={{ base: "50px", md: "100px" }}
    >
      <Box w={isMobile ? "100%" : "1350px"} pos="relative">
        <Box textAlign="center">
          <Box
            color="#fff"
            fontWeight={700}
            fontSize={{ base: "30px", md: "48px" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Connection Options
            </motion.div>
          </Box>
          <Box
            mt="22px"
            color="#94A3B8"
            fontSize={{ base: "16px", md: "18px" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Choose the integration method that best fits your development
              workflow
            </motion.div>
          </Box>
        </Box>

        <Flex
          align="flex-start"
          gap="45px"
          mt="64px"
          flexDir={{ base: "column", md: "row" }}
        >
          <Flex flexDir="column" gap="24px" w="full">
            {opts.map((item, i) => (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [50, 0], opacity: 1 }}
                transition={{ duration: 1, delay: i * 0.2 }}
              >
                <Flex
                  bg="#1E293B80"
                  border="1px solid #33415580"
                  backdropFilter="blur(4px)"
                  borderRadius="16px"
                  transition="all 0.3s ease-in-out"
                  _hover={{
                    transform: "scale(1.05)",
                    border: "1px solid #3B82F680",
                    boxShadow: "0px 20px 25px -5px #3B82F633",
                  }}
                  align="flex-start"
                  key={i}
                  gap="16px"
                  flexDir={{ base: "column", md: "row" }}
                  p={{ base: "16px", md: "25px" }}
                >
                  <Box w={{ base: "", md: "20%" }}>
                    <Flex
                      w={{ base: "40px", md: "48px" }}
                      h={{ base: "40px", md: "48px" }}
                      borderRadius="12px"
                      justifyContent="center"
                      align="center"
                      bg={`linear-gradient(to right, ${item.color1}, ${item.color2})`}
                    >
                      <Icon as={item.icon} color="#fff" w="16px" h="16px" />
                    </Flex>
                  </Box>

                  <Box w={{ base: "", md: "80%" }}>
                    <Text
                      fontWeight={600}
                      fontSize={{ base: "", md: "18px" }}
                      color="#fff"
                    >
                      {item.title}
                    </Text>
                    <Text
                      mt="8px"
                      mb="16px"
                      color="#94A3B8"
                      fontSize={{ base: "", md: "15px" }}
                    >
                      {item.desc}
                    </Text>
                  </Box>
                </Flex>
              </motion.div>
            ))}
          </Flex>
          <Box w="full">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <Image src="/assets/img80.png" />
            </motion.div>
          </Box>
        </Flex>
      </Box>
    </Flex>
  );
};

export default Integration;
