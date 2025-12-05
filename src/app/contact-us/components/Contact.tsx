"use client";
import React from "react";
import { Box, Flex, Icon, Text } from "@chakra-ui/react";
import { connectsss } from "@/store/constants";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <Box my={{ base: "80px", md: "144px" }}>
      <Flex
        align="flex-start"
        justifyContent={{ base: "center", md: "space-between" }}
        gap={{ base: "30px", md: "unset" }}
        flexWrap={{ base: "wrap", md: "nowrap" }}
      >
        {connectsss.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.2 }}
          >
            <Flex align="center" flexDir="column" w="full" textAlign="center">
              <Flex
                justifyContent="center"
                align="center"
                borderRadius="10px"
                w={{ base: "40px", md: "53px" }}
                h={{ base: "40px", md: "53px" }}
                bg={`linear-gradient(to right, ${item.bg}, ${item.color})`}
              >
                <Icon
                  w={{ base: "16px", md: "20px" }}
                  h={{ base: "16px", md: "20px" }}
                  color="#EAEBEB"
                  as={item.icon}
                />
              </Flex>

              <Text
                mt="16px"
                mb="8px"
                color="#EAEBEB"
                fontWeight={700}
                fontSize={{ base: "", md: "16px" }}
              >
                {item.title}
              </Text>
              <Text color="#94A3B8" fontSize={{ base: "", md: "20px" }}>
                {item.desc}
              </Text>
            </Flex>
          </motion.div>
        ))}
      </Flex>
    </Box>
  );
};

export default Contact;
