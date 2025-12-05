import React from "react";
import { Box, Flex, Grid, Image, Text } from "@chakra-ui/react";
import { secCert } from "@/store/constants";
import { motion } from "framer-motion";

const Security = () => {
  return (
    <Box
      mt={{ base: "60px", md: "111px" }}
      fontFamily="SF Pro Display"
      pt={{ base: "40px", md: "80px" }}
      pb={{ base: "40px", md: "150px" }}
    >
      <Flex flexDir="column" align="center" textAlign="center">
        <Box
          fontWeight={700}
          fontSize={{ base: "20px", md: "33px" }}
          lineHeight={{ base: "", md: "40px" }}
          color="#fff"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Regulatory Compliance & Certifications
          </motion.div>
        </Box>
        <Box
          color="#CBD5E1"
          mt="16px"
          fontSize={{ base: "15px", md: "18px" }}
          lineHeight={{ base: "160%", md: "28px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Built on a foundation of trust with the highest industry standards
            and regulatory oversight
          </motion.div>
        </Box>
      </Flex>

      <Grid
        mt={{ base: "60px", md: "109px" }}
        gap="32px"
        templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(3, 1fr)" }}
      >
        {secCert.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.2 }}
          >
            <Flex
              flexDir="column"
              align="center"
              textAlign="center"
              bg="#1E293BCC"
              border="1px solid #334155"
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

      <Flex
        mt="64px"
        bg="linear-gradient(to right, #1E293BCC, #334155CC)"
        border="1px solid #475569"
        borderRadius="16px"
        gap={{ base: "24px", md: "48px" }}
        p={{ base: "26px", md: "49px" }}
        backdropFilter="blur(4px)"
        flexDir={{ base: "column", md: "row" }}
      >
        <Box w="full">
          <Flex align="center" gap="12px">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <Flex
                bg="linear-gradient(to right, #6366F1, #A855F7)"
                justifyContent="center"
                borderRadius={{ base: "8px", md: "12px" }}
                align="center"
                w={{ base: "30px", md: "48px" }}
                h={{ base: "30px", md: "48px" }}
              >
                <Image src="/assets/img59.png" w="18px" />
              </Flex>
            </motion.div>

            <Box
              color="#fff"
              fontWeight={700}
              fontSize={{ base: "18px", md: "28px" }}
              lineHeight={{ base: "", md: "33px" }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [-50, 0], opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                Data Privacy Compliance
              </motion.div>
            </Box>
          </Flex>

          <Box
            mt="24px"
            mb="32px"
            color="#CBD5E1"
            fontSize={{ base: "14px", md: "16px" }}
            lineHeight={{ base: "160%", md: "29px" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              AlliancePay adheres to global data protection standards including
              GDPR and NDPR, ensuring your customers' data is always protected
              with the highest privacy standards.
            </motion.div>
          </Box>

          <Flex
            align="center"
            gap="24px"
            w="full"
            flexDir={{ base: "column", md: "row" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <Flex
                bg="#33415580"
                borderRadius="12px"
                p="16px"
                w="full"
                align="center"
                gap="12px"
              >
                <Image src="/assets/img60.png" w="20px" h="20px" />
                <Box>
                  <Text
                    color="#fff"
                    fontSize={{ base: "14px", md: "16px" }}
                    lineHeight={{ base: "", md: "29px" }}
                    fontWeight={600}
                  >
                    GDPR
                  </Text>
                  <Text
                    fontSize={{ base: "12px", md: "14px" }}
                    lineHeight={{ base: "", md: "20px" }}
                    color="#94A3B8"
                  >
                    European Standard
                  </Text>
                </Box>
              </Flex>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <Flex
                bg="#33415580"
                borderRadius="12px"
                w="full"
                p="16px"
                align="center"
                gap="12px"
              >
                <Image src="/assets/img61.png" w="20px" h="20px" />
                <Box>
                  <Text
                    color="#fff"
                    fontSize={{ base: "14px", md: "16px" }}
                    lineHeight={{ base: "", md: "29px" }}
                    fontWeight={600}
                  >
                    NDPR
                  </Text>
                  <Text
                    fontSize={{ base: "12px", md: "14px" }}
                    color="#94A3B8"
                    lineHeight={{ base: "", md: "20px" }}
                  >
                    Nigerian Standard
                  </Text>
                </Box>
              </Flex>
            </motion.div>
          </Flex>
        </Box>
        <Box w="full">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Image
              src="/assets/img62.png"
              w={{ base: "100%", md: "545px" }}
              h={{ base: "100%", md: "320px" }}
            />
          </motion.div>
        </Box>
      </Flex>
    </Box>
  );
};

export default Security;
