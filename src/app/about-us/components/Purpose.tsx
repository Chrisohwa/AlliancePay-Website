"use client";
import React from "react";
import { Box, Flex, Icon, Text } from "@chakra-ui/react";
import { impact, purpose } from "@/store/constants";
import { LuCompass, LuScanEye } from "react-icons/lu";
import { motion } from "framer-motion";

const Purpose = () => {
  return (
    <Box fontFamily="SF Pro Display" mt="41px">
      <Box
        textAlign="center"
        color="#fff"
        fontWeight={700}
        fontSize={{ base: "30px", md: "48px" }}
        mb={{ base: "40px", md: "64px" }}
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
            Purpose
          </span>
        </motion.div>
      </Box>

      <Flex justifyContent="center">
        <Flex
          justifyContent="center"
          align="center"
          gap="48px"
          flexDir={{ base: "column", md: "row" }}
          w={{ base: "100%", md: "85%" }}
        >
          {purpose.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.2 }}
              style={{ width: "100%" }}
            >
              <Box
                w="full"
                bg="#1E293B80"
                border="1px solid #334155"
                backdropFilter="blur(4px)"
                p="33px"
                borderRadius="16px"
              >
                <Flex align="center" gap="24px">
                  <Flex
                    justifyContent="center"
                    align="center"
                    w={{ base: "40px", md: "60px" }}
                    h={{ base: "40px", md: "60px" }}
                    bg={`linear-gradient(to right, ${item.color1}, ${item.color2})`}
                    borderRadius="16px"
                    color="#fff"
                  >
                    {i === 1 ? (
                      <LuScanEye size="25px" />
                    ) : (
                      <LuCompass size="25px" />
                    )}
                  </Flex>
                  <Text
                    color="#fff"
                    fontSize={{ base: "18px", md: "28px" }}
                    fontWeight={700}
                  >
                    Our {item.title}
                  </Text>
                </Flex>

                <Text
                  mt="32px"
                  color="#CBD5E1"
                  fontSize={{ base: "14px", md: "16px" }}
                  lineHeight={{ base: "160%", md: "29px" }}
                >
                  {item.desc}
                </Text>
              </Box>
            </motion.div>
          ))}
        </Flex>
      </Flex>
    </Box>
  );
};

export default Purpose;
