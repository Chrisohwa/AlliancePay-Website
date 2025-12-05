import React from "react";
import { clients } from "@/store/constants";
import { Box, Button, Flex, Image } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Link from "next/link";

const Trust = () => {
  return (
    <Box mb={{ base: "100px", md: "230px" }}>
      <Flex flexDir="column" align="center" textAlign="center">
        <Box
          color="#FFFFFF"
          fontWeight={700}
          fontSize={{ base: "30px", md: "48px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Trusted by Forward-Thinking Partners
          </motion.div>
        </Box>
        <Box mt="11px" color="#AFB1B1" fontSize={{ base: "16px", md: "20px" }}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Join our growing ecosystem of partners and help shape the future of
            payments.
          </motion.div>
        </Box>

        <Box flex="1">
          <Link href="/partners" target="_blank">
            <Button
              mt="55px"
              h={{ base: "50px", md: "68px" }}
              w={{ base: "150px", md: "215px" }}
              border="none"
              bg="linear-gradient(to right, #2563EB, #9333EA)"
            >
              Partner With Us
            </Button>
          </Link>
        </Box>
      </Flex>

      <Flex
        flexWrap="wrap"
        mt="122px"
        align="center"
        gap="24px"
        justifyContent="center"
      >
        {clients.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.2 }}
          >
            <Flex justifyContent="center" align="center" p="13px 25px">
              <Image
                src={item}
                objectFit="contain"
                w={{ base: "80px", md: "133px" }}
                h={{ base: "80px", md: "133px" }}
              />
            </Flex>
          </motion.div>
        ))}
      </Flex>
    </Box>
  );
};

export default Trust;
