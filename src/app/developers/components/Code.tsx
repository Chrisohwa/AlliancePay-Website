import React from "react";
import { Box, Button, Flex, Image, Text } from "@chakra-ui/react";
import Link from "next/link";
import { motion } from "framer-motion";

const Code = () => {
  return (
    <Flex
      align="flex-start"
      gap="48px"
      mt={{ base: "50px", md: "94px" }}
      fontFamily="SF Pro Display"
      bg="linear-gradient(to right, #0F172A, #1E3A8A)"
      borderRadius="24px"
      h={{ base: "unset", md: "387px" }}
      p={{ base: "20px", md: "48px" }}
      pr={{ base: "20px", md: "60px" }}
      flexDir={{ base: "column", md: "row" }}
      color="#fff"
    >
      <Box>
        <Box fontSize={{ base: "19px", md: "28px" }} fontWeight={700}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Sample Code: Direct API
          </motion.div>
        </Box>
        <Box
          fontSize={{ base: "14px", md: "16px" }}
          w={{ base: "", md: "85%" }}
          color="#CBD5E1"
          mt="16px"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Get started with our Direct API integration. Simple, powerful, and
            fully customizable.
          </motion.div>
        </Box>

        <Flex
          mt="24px"
          align="center"
          gap="16px"
          w="full"
          flexDir={{ base: "column", md: "row" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <Box w={{ base: "100%", md: "226px" }}>
              <Link
                href="https://alliance-pay.readme.io/reference"
                target="_blank"
              >
                <Button
                  bg="#2563EB"
                  flex="none"
                  h={{ base: "50px", md: "50px" }}
                  w="full"
                >
                  View Full Documentation
                </Button>
              </Link>
            </Box>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <Box w={{ base: "100%", md: "157px" }}>
              <Link
                href="https://alliance-pay.readme.io/docs/introduction"
                target="_blank"
              >
                <Button
                  border="1px solid #475569"
                  flex="none"
                  bg="transparent"
                  h={{ base: "60px", md: "50px" }}
                  w="full"
                >
                  API Docuentation
                </Button>
              </Link>
            </Box>
          </motion.div>
        </Flex>
      </Box>
      <Box>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [-50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Image
            src="/assets/img51.png"
            w={{ base: "", md: "544px" }}
            h={{ base: "", md: "290px" }}
          />
        </motion.div>
      </Box>
    </Flex>
  );
};

export default Code;
