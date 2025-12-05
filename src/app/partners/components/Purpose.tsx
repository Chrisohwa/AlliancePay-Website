"use client";
import React from "react";
import { Box, Flex, Grid, Icon, Text } from "@chakra-ui/react";
import { partner } from "@/store/constants";
import { motion } from "framer-motion";

const Purpose = () => {
  return (
    <Box fontFamily="SF Pro Display" mt={{ base: "60px", md: "111px" }}>
      <Box
        textAlign="center"
        color="#fff"
        fontWeight={700}
        fontSize={{ base: "30px", md: "48px" }}
        mb={{ base: "40px", md: "24px" }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [-50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <span
            style={{
              background: "linear-gradient(to right, #FFFFFF, #E2E8F0)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-block",
            }}
          >
            Our Partner Network
          </span>
        </motion.div>
      </Box>
      <Flex justifyContent="center">
        <Box
          textAlign="center"
          color="#CBD5E1"
          fontSize={{ base: "", md: "18px" }}
          w={{ base: "", md: "45%" }}
          lineHeight={{ base: "", md: "120%" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Building the future of payments through strategic partnerships
            across banking, technology, and innovation.
          </motion.div>
        </Box>
      </Flex>

      <Grid
        mt="64px"
        templateColumns={{ base: "", md: "repeat(2, 1fr)" }}
        gap="32px"
      >
        {partner.slice(0, 2).map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.2 }}
          >
            <Box
              w="full"
              h={{ base: "", md: "192px" }}
              bg="#1E293B80"
              border="1px solid #334155"
              backdropFilter="blur(4px)"
              p="24px"
              borderRadius="16px"
            >
              <Flex align="center" gap="16px">
                <Flex
                  justifyContent="center"
                  align="center"
                  w={{ base: "40px", md: "48px" }}
                  h={{ base: "40px", md: "48px" }}
                  bg={`linear-gradient(to right, ${item.color1}, ${item.color2})`}
                  borderRadius="16px"
                  color="#fff"
                >
                  <Icon as={item.icon} />
                </Flex>

                <Text
                  color="#fff"
                  fontSize={{ base: "18px", md: "20px" }}
                  fontWeight={700}
                >
                  {item.title}
                </Text>
              </Flex>

              <Text
                mt="16px"
                color="#CBD5E1"
                fontSize={{ base: "14px", md: "16px" }}
                lineHeight={{ base: "160%", md: "29px" }}
              >
                {item.desc}
              </Text>
            </Box>
          </motion.div>
        ))}
      </Grid>

      <Flex justifyContent="center" mt="30px">
        {partner.slice(2, 3).map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Box
              w="full"
              h={{ base: "", md: "192px" }}
              bg="#1E293B80"
              border="1px solid #334155"
              backdropFilter="blur(4px)"
              p="24px"
              borderRadius="16px"
            >
              <Flex align="center" gap="16px">
                <Flex
                  justifyContent="center"
                  align="center"
                  w={{ base: "40px", md: "48px" }}
                  h={{ base: "40px", md: "48px" }}
                  bg={`linear-gradient(to right, ${item.color1}, ${item.color2})`}
                  borderRadius="16px"
                  color="#fff"
                >
                  <Icon as={item.icon} />
                </Flex>

                <Text
                  color="#fff"
                  fontSize={{ base: "18px", md: "20px" }}
                  fontWeight={700}
                >
                  {item.title}
                </Text>
              </Flex>

              <Text
                mt="16px"
                color="#CBD5E1"
                fontSize={{ base: "14px", md: "16px" }}
                lineHeight={{ base: "160%", md: "29px" }}
              >
                {item.desc}
              </Text>
            </Box>
          </motion.div>
        ))}{" "}
      </Flex>
    </Box>
  );
};

export default Purpose;
