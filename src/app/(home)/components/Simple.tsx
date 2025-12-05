import React from "react";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import Link from "next/link";

const Simple = () => {
  return (
    <Flex
      flexDir="column"
      align="center"
      bg="linear-gradient(to right, #1E293B, #334155)"
      borderRadius="16px"
      p={{ base: "30px 20px", md: "65px" }}
      textAlign="center"
      color="#EAEBEB"
    >
      <Box
        fontWeight={700}
        fontSize={{ base: "25px", md: "48px" }}
        lineHeight={{ base: "30px", md: "48px" }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [-50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Simple APIs Developers Love
        </motion.div>
      </Box>
      <Box
        mt="24px"
        fontSize={{ base: "16px", md: "20px" }}
        lineHeight={{ base: "20px", md: "32px" }}
        w={{ base: "100%", md: "70%" }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Integrate payments into your platform effortlessly using our RESTful
          APIs and developer-friendly documentation.
        </motion.div>
      </Box>

      <Flex
        mt="48px"
        align="center"
        flexDir={{ base: "column", md: "row" }}
        gap="16px"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [-50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Link href="https://alliance-pay.readme.io/reference" target="_blank">
            <Button
              h={{ base: "50px", md: "68px" }}
              gap="12px"
              w={{ base: "", md: "297px" }}
              color="#fff"
              display="flex"
              borderRadius="12px"
              border="none"
              bg="linear-gradient(to right, #2563EB, #9333EA)"
            >
              View API Documentations
              <FaArrowRight size="1px" />
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Link
            href="https://alliance-pay.readme.io/docs/introduction"
            target="_blank"
          >
            <Button
              h={{ base: "50px", md: "68px" }}
              w={{ base: "", md: "232px" }}
              color="#E4EFFB"
              bg="transparent"
              border="none"
            >
              Read Documentation
            </Button>
          </Link>
        </motion.div>
      </Flex>
    </Flex>
  );
};

export default Simple;
