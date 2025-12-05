import React from "react";
import { motion } from "framer-motion";
import { Box, Button, Flex, Grid, Icon, Image, Text } from "@chakra-ui/react";
import { power } from "@/store/constants";
import { FaArrowRight } from "react-icons/fa";
import Link from "next/link";

const Power = () => {
  return (
    <Box mt={{ base: "100px", md: "175px" }}>
      <Flex flexDir="column" align="center">
        <Box
          fontSize={{ base: "30px", md: "48px" }}
          lineHeight={{ base: "30px", md: "48px" }}
          color="#fff"
          textAlign="center"
          fontWeight={700}
          mb="24px"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Powering Every Way to Get Paid
          </motion.div>
        </Box>

        <Box
          fontSize={{ base: "16px", md: "20px" }}
          lineHeight={{ base: "20px", md: "28px" }}
          color="#E4EFFB"
          w={{ base: "100%", md: "40%" }}
          textAlign="center"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            From cards to bank transfers and beyond, AlliancePay helps you
            accept payments your way.
          </motion.div>
        </Box>
      </Flex>

      <Grid
        templateColumns={{ base: "", md: "repeat(3, 1fr)" }}
        alignContent="center"
        gap="32px"
        mt="53px"
      >
        {power.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.2 }}
          >
            <Box
              borderRadius="16px"
              boxShadow="0px 10px 15px -3px #0000001A"
              bg="#0B2A50"
            >
              <Image src={item.img} borderTopRadius="16px" h="192px" w="full" />
              <Box p="24px">
                <Flex
                  justifyContent="center"
                  align="center"
                  bg="#E4EFFB"
                  borderRadius="8px"
                  color="#3A86E3"
                  w={{ base: "40px", md: "48px" }}
                  h={{ base: "40px", md: "48px" }}
                >
                  <Icon as={item.icon} w="15px" h="15px" />
                </Flex>

                <Text
                  mt="16px"
                  mb="12px"
                  fontWeight={700}
                  color="#E4EFFB"
                  fontSize={{ base: "", md: "18px" }}
                >
                  {item.title}
                </Text>

                <Text color="#EAEBEB" fontSize={{ base: "", md: "15px" }}>
                  {item.desc}
                </Text>
              </Box>
            </Box>
          </motion.div>
        ))}
      </Grid>

      <Flex justifyContent="center" mt="40px" w="full">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [-50, 0], opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <Link href="/products" target="_blank">
            <Button
              h={{ base: "50px", md: "68px" }}
              gap="12px"
              w={{ base: "", md: "215px" }}
              color="#fff"
              display="flex"
              borderRadius="12px"
              border="none"
              bg="linear-gradient(to right, #2563EB, #9333EA)"
            >
              Learn More
              <FaArrowRight size="1px" />
            </Button>
          </Link>
        </motion.div>
      </Flex>
    </Box>
  );
};

export default Power;
