import React from "react";
import { connectss } from "@/store/constants";
import { Box, Button, Flex, Icon, Image, Text } from "@chakra-ui/react";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import Link from "next/link";

const Connect = () => {
  return (
    <Flex
      mt={{ base: "100px", md: "300px" }}
      mb={{ base: "100px", md: "177px" }}
      gap={{ base: "20px", md: "unset" }}
      flexDir={{ base: "column-reverse", md: "row" }}
    >
      <Box w="100%">
        <Box
          color="#F5F5F5"
          fontWeight={700}
          fontSize={{ base: "30px", md: "48px" }}
          lineHeight={{ base: "30px", md: "48px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Let's Connect
          </motion.div>
        </Box>
        <Box
          mt="51px"
          color="#D9DCE0"
          fontSize={{ base: "16px", md: "20px" }}
          lineHeight={{ base: "20px", md: "32px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            We're here to help, whether you want to learn more, get support, or
            explore partnerships.
          </motion.div>
        </Box>

        <Flex flexDir="column" mt="27px" gap="35px">
          {connectss.map((item, i) => (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.2 }}
            >
              <Flex key={i} align="center" gap="16px">
                <Flex
                  bg={item.bg}
                  borderRadius="8px"
                  h={{ base: "30px", md: "48px" }}
                  w={{ base: "30px", md: "48px" }}
                  justifyContent="center"
                  align="center"
                >
                  <Icon
                    as={item.icon}
                    color={item.color}
                    h={{ base: "16px", md: "20px" }}
                    w={{ base: "16px", md: "20px" }}
                  />
                </Flex>

                <Box fontSize={{ base: "14px", md: "16px" }}>
                  <Text color="#fff" fontWeight={600}>
                    {item.title}
                  </Text>
                  <Text color="#D9DCE0">{item.desc}</Text>
                </Box>
              </Flex>
            </motion.div>
          ))}
        </Flex>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [-50, 0], opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <Link href="/contact-us" target="_blank">
            <Button
              mt="35px"
              h={{ base: "50px", md: "68px" }}
              gap="12px"
              w={{ base: "80%", md: "351px" }}
              color="#fff"
              display="flex"
              borderRadius="12px"
              border="none"
              bg="linear-gradient(to right, #2563EB, #9333EA)"
            >
              We can't wait to hear from you
              <FaArrowRight size="1px" />
            </Button>
          </Link>
        </motion.div>
      </Box>

      <Box w="100%">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [50, 0], opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <Image
            src="/assets/logo2.png"
            w={{ base: "150px", md: "616px" }}
            h={{ base: "150px", md: "604px" }}
          />
        </motion.div>
      </Box>
    </Flex>
  );
};

export default Connect;
