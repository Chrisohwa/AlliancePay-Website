"use client";
import React from "react";
import { Box, Flex, Grid, Image, Text } from "@chakra-ui/react";
import { LuSmartphone } from "react-icons/lu";
import { secCert1 } from "@/store/constants";
import { motion } from "framer-motion";

const Reg = () => {
  return (
    <Box pb="80px" pos="relative">
      <Image
        src="/assets/img3.png"
        pos="absolute"
        right="0"
        top="-50px"
        w="192px"
        h="192px"
      />
      <Box mt="28px">
        <Flex
          bg="#1E293B4D"
          backdropFilter="blur(4px)"
          borderRadius="12px"
          w={{ base: "30px", md: "64px" }}
          h={{ base: "30px", md: "64px" }}
          color="#34D399"
          justifyContent="center"
          align="center"
        >
          <LuSmartphone />
        </Flex>
      </Box>

      <Box
        fontSize={{ base: "25px", md: "36px" }}
        color="#fff"
        textAlign="center"
        fontWeight={700}
        mb="27px"
        lineHeight={{ base: "", md: "40px" }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Regulated and Certified
        </motion.div>
      </Box>

      <Grid
        gap="27px"
        templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(4, 1fr)" }}
      >
        {secCert1.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.2 }}
          >
            <Flex
              flexDir="column"
              align="center"
              textAlign="center"
              border="1px solid #606262"
              borderRadius="16px"
              p="33px"
              backdropFilter="blur(4px)"
            >
              <Flex align="center" justifyContent="space-between">
                <Flex
                  bg={`linear-gradient(to right, ${item.color1}, ${item.color2})`}
                  borderRadius={{ base: "8px", md: "12px" }}
                  w={{ base: "40px", md: "70px" }}
                  h={{ base: "40px", md: "70px" }}
                  justifyContent="center"
                  align="center"
                >
                  <Image
                    src={item.img}
                    w={{ base: "", md: "31px" }}
                    h={{ base: "", md: "31px" }}
                  />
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
            </Flex>
          </motion.div>
        ))}
      </Grid>

      <Box
        fontSize={{ base: "15px", md: "18px" }}
        color="#fff"
        textAlign="center"
        fontWeight={700}
        mt="27px"
        mb="4px"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          ISO 27001 + PCI DSS Level 1 Certified
        </motion.div>
      </Box>
      <Box
        fontSize={{ base: "15px", md: "20px" }}
        color="#2563EB"
        textAlign="center"
        fontWeight={700}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [-50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Trusted. Compliant. Reliable.
        </motion.div>
      </Box>
    </Box>
  );
};

export default Reg;
