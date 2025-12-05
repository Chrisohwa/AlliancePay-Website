"use client";
import React from "react";
import { Box, Flex, Icon, Text } from "@chakra-ui/react";
import { values2, values } from "@/store/constants";
import { FiAward } from "react-icons/fi";
import { motion } from "framer-motion";

const Values = () => {
  return (
    <Box
      fontFamily="SF Pro Display"
      mt={{ base: "131px", md: "227px" }}
      id="core"
    >
      <Flex flexDir="column" align="center" textAlign="center">
        <Box
          color="#fff"
          fontWeight={700}
          fontSize={{ base: "30px", md: "48px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Our{" "}
            <span
              style={{
                background: "linear-gradient(to right, #60A5FA, #C084FC)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "inline-block",
              }}
            >
              Core Values
            </span>
          </motion.div>
        </Box>
        <Box
          mt="16px"
          w={{ base: "100%", md: "55%" }}
          color="#CBD5E1"
          fontSize={{ base: "15px", md: "18px" }}
          lineHeight={{ base: "150%", md: "28px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            These core principles guide everything we do, from product
            development to customer service, shaping the way we build the future
            of payments.
          </motion.div>
        </Box>
      </Flex>

      <Flex
        my="64px"
        align="center"
        justifyContent="center"
        gap="32px"
        flexWrap="wrap"
      >
        {values.map((item, i) => (
          <Box key={i} w={{ base: "100%", md: "30%" }}>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.2 }}
            >
              <Box
                h={{ base: "", md: "284px" }}
                bg="#1E293B80"
                border="1px solid #334155"
                backdropFilter="blur(4px)"
                p="33px"
                borderRadius="16px"
              >
                <Flex
                  justifyContent="center"
                  align="center"
                  w="60px"
                  h="60px"
                  bg={item.bg}
                  borderRadius="16px"
                  color="#fff"
                >
                  <Icon as={item.icon} color={item.color} w="20px" h="20px" />
                </Flex>
                <Flex align="center" mt="24px" gap="24px">
                  <Text
                    color="#fff"
                    fontSize={{ base: "18px", md: "22px" }}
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
          </Box>
        ))}
      </Flex>

      <Flex justifyContent="center">
        <Box w={{ base: "100%", md: "95%" }}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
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
                w={{ base: "", md: "60px" }}
                h={{ base: "", md: "60px" }}
                borderRadius="16px"
              >
                <FiAward />
              </Flex>
              <Text
                mt="24px"
                color="#fff"
                fontSize={{ base: "20px", md: "28px" }}
                fontWeight={700}
              >
                Living Our Values Daily
              </Text>
              <Text
                mt="16px"
                color="#CBD5E1"
                w={{ base: "100%", md: "65%" }}
                textAlign="center"
                fontSize={{ base: "14px", md: "16px" }}
                lineHeight={{ base: "160%", md: "29px" }}
              >
                These aren't just words on a wall. Every team member embodies
                these values, from our engineers building secure systems to our
                support team helping customers succeed.
              </Text>

              <Flex align="center" w="full" justifyContent="center" mt="32px">
                <Flex
                  w={{ base: "", md: "65%" }}
                  gap={{ base: "20px", md: "32px" }}
                  flexWrap="wrap"
                  justifyContent={{ base: "center", md: "space-between" }}
                >
                  {values2.map((item, i) => (
                    <Flex key={i} flexDir="column" gap="8px" align="center">
                      <Text
                        color={item.color}
                        fontWeight={700}
                        fontSize={{ base: "20px", md: "28px" }}
                      >
                        {item.title}
                      </Text>
                      <Text
                        color="#94A3B8"
                        fontSize={{ base: "12px", md: "14px" }}
                      >
                        {item.desc}
                      </Text>
                    </Flex>
                  ))}
                </Flex>
              </Flex>
            </Flex>
          </motion.div>
        </Box>
      </Flex>
    </Box>
  );
};

export default Values;
