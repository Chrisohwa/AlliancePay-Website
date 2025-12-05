"use client";
import React from "react";
import { Box, Button, Flex, Grid, Icon, Image, Text } from "@chakra-ui/react";
import { intOptions } from "@/store/constants";
import { MdCheck } from "react-icons/md";
import Link from "next/link";
import { motion } from "framer-motion";

const Options = () => {
  return (
    <Box mt={{ base: "80px", md: "180px" }} fontFamily="SF Pro Display">
      <Flex flexDir="column" align="center" color="#fff" textAlign="center">
        <Box
          fontWeight={700}
          fontSize={{ base: "20px", md: "33px" }}
          lineHeight={{ base: "", md: "40px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Integration Options
          </motion.div>
        </Box>
        <Box
          mt="16px"
          fontSize={{ base: "15px", md: "18px" }}
          lineHeight={{ base: "160%", md: "28px" }}
          w={{ base: "100%", md: "45%" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Choose the integration method that best fits your project. From full
            API control to no-code solutions.
          </motion.div>
        </Box>
      </Flex>

      <Grid
        mt="64px"
        templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(3, 1fr)" }}
        gap="32px"
      >
        {intOptions.map((item, i) => (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.2 }}
          >
            <Box
              key={i}
              bg="#1E2B4B"
              borderRadius={{ base: "8px", md: "18px" }}
              color="#CBD5E1"
              p="24px"
              pb="40px"
              boxShadow="0px 1px 2px 0px #0000000D"
            >
              <Flex
                bg={item.bg}
                borderRadius={{ base: "8px", md: "12px" }}
                w={{ base: "30px", md: "48px" }}
                h={{ base: "30px", md: "48px" }}
                justifyContent="center"
                align="center"
              >
                <Icon as={item.icon} color={item.color} />
              </Flex>

              <Text
                mt="16px"
                fontSize={{ base: "15px", md: "18px" }}
                color="#fff"
                lineHeight={{ base: "", md: "28px" }}
              >
                {item.title}
              </Text>
              <Text
                fontSize={{ base: "13px", md: "15px" }}
                lineHeight={{ base: "", md: "24px" }}
                mt="8px"
              >
                {item.desc}
              </Text>

              <Image
                src={item.img}
                borderRadius="8px"
                h={{ base: "", md: "128px" }}
                mt="32px"
              />

              <Flex mt="8px" flexDir="column" gap="8px">
                {item.lists.map((list, index) => (
                  <Flex key={index} align="center" gap="6px">
                    <MdCheck color="#22C55E" size="10px" />
                    <Text fontSize="14px">{list}</Text>
                  </Flex>
                ))}
              </Flex>

              <Link href="/products" target="_blank">
                <Button
                  color="#1E2B4B"
                  mt="24px"
                  w="full"
                  bg="#fff"
                  h={{ base: "40px", md: "48px" }}
                >
                  Learn More
                </Button>
              </Link>
            </Box>
          </motion.div>
        ))}
      </Grid>
    </Box>
  );
};

export default Options;
