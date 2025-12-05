import React from "react";
import { Box, Button, Flex, Icon, Text } from "@chakra-ui/react";
import { FaArrowRight } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { secure } from "@/store/constants";
import { RiBankLine } from "react-icons/ri";
import { motion } from "framer-motion";
import Link from "next/link";

const Ready = () => {
  return (
    <Box mt={{ base: "80px", md: "150px" }}>
      <Flex flexDir="column" align="center">
        <Box
          fontWeight={700}
          fontSize={{ base: "35px", md: "60px" }}
          textAlign="center"
          lineHeight={{ base: "35px", md: "60px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <span
              style={{
                background:
                  "linear-gradient(to right, #FFFFFF, #BFDBFE, #E9D5FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "inline-block",
              }}
            >
              Ready to Secure Your Payments?
            </span>
          </motion.div>
        </Box>

        <Box
          w={{ base: "100%", md: "50%" }}
          mt="32px"
          fontSize={{ base: "16px", md: "20px" }}
          color="#CBD5E1"
          textAlign="center"
          lineHeight={{ base: "28px", md: "32px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Join thousands of businesses who trust AlliancePay with their most
            sensitive transactions. Get started with enterprise-grade security
            in minutes.
          </motion.div>
        </Box>

        <Flex align="center" mt="45px" gap="12px">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Link
              href="https://merchant.alliancepay.cloud/signup"
              target="_blank"
            >
              <Button
                mt="35px"
                flex="1"
                h={{ base: "50px", md: "60px" }}
                gap="12px"
                w={{ base: "100%", md: "225px" }}
                color="#fff"
                display="flex"
                borderRadius="12px"
                border="none"
                bg="linear-gradient(to right, #2563EB, #9333EA)"
              >
                Sign Up
                <FaArrowRight size="1px" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Link href="/contact-us?type=Contact Sales" target="_blank">
              <Button
                mt="35px"
                h={{ base: "50px", md: "60px" }}
                gap="12px"
                w={{ base: "100%", md: "237px" }}
                color="#CBD5E1"
                display="flex"
                borderRadius="12px"
                border="1px solid #606262"
                bg="transparent"
              >
                <FiPhone size="1px" />
                Contact Sales
              </Button>
            </Link>
          </motion.div>
        </Flex>

        <Flex
          justifyContent="center"
          gap="32px"
          flexDir={{ base: "column", md: "row" }}
          mt="64px"
        >
          {secure.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.2 }}
            >
              <Flex
                align="center"
                bg="#1E293B80"
                backdropFilter="blur(4px)"
                w={{ base: "100%", md: "200px" }}
                h={{ base: "", md: "200px" }}
                justifyContent="center"
                textAlign="center"
                borderRadius="12px"
                p="25px"
                border="1px solid #393A3A"
                flexDir="column"
              >
                <Flex
                  justifyContent="center"
                  align="center"
                  bg="linear-gradient(to right, #3B82F6, #A855F7)"
                  w={{ base: "40px", md: "56px" }}
                  h={{ base: "40px", md: "56px" }}
                  borderRadius="12px"
                >
                  <Icon
                    as={item.icon}
                    color="#EAEBEB"
                    w={{ base: "16px", md: "20px" }}
                    h={{ base: "16px", md: "20px" }}
                  />
                </Flex>

                <Text mt="16px" mb="8px" fontWeight={600} color="#EAEBEB">
                  {item.title}
                </Text>
                <Text color="#898B8B" fontSize="14px">
                  {item.desc}
                </Text>
              </Flex>
            </motion.div>
          ))}
        </Flex>
      </Flex>

      <Flex
        mt="60px"
        mb={{ base: "50px", md: "100px" }}
        justifyContent="center"
        gap="8px"
        align="center"
      >
        <RiBankLine color="#FB923C" />
        <Text color="#898B8B" fontWeight={500} fontSize="14px">
          CBN Licensed
        </Text>
      </Flex>
    </Box>
  );
};

export default Ready;
