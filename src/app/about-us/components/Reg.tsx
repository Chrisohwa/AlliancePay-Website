import React from "react";
import { Box, Flex, Grid, Image, Text, useMediaQuery } from "@chakra-ui/react";
import { reg2, regComp } from "@/store/constants";
import { motion } from "framer-motion";

const Reg = () => {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");

  return (
    <>
      <Flex
        flexDir="column"
        align="center"
        className="full_width"
        bg="#1E293B80"
      >
        <Box
          mt={{ base: "80px", md: "127px" }}
          fontFamily="SF Pro Display"
          w={isMobile ? "100%" : "1350px"}
          p={{ base: "40px", md: "80px" }}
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
                Built on a foundation of trust with the highest industry
                standards and regulatory oversight
              </motion.div>
            </Box>
          </Flex>

          <Grid
            mt={{ base: "60px", md: "109px" }}
            gap="32px"
            templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(4, 1fr)" }}
          >
            {regComp.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ x: [-50, 0], opacity: 1 }}
                transition={{ duration: 1, delay: i * 0.2 }}
              >
                <Box
                  bg="#1E293BCC"
                  border="1px solid #334155"
                  borderRadius="16px"
                  p={{ base: "22px", md: "33px" }}
                  h={{ base: "", md: "280px" }}
                  pb={{ base: "31px", md: "51px" }}
                  backdropFilter="blur(4px)"
                >
                  <Flex align="center" justifyContent="space-between">
                    <Flex
                      bg={item.color1}
                      borderRadius={{ base: "8px", md: "12px" }}
                      w={{ base: "40px", md: "56px" }}
                      h={{ base: "40px", md: "56px" }}
                      justifyContent="center"
                      align="center"
                    >
                      <Image
                        src={item.img}
                        w={{ base: "20px", md: "25px" }}
                        h={{ base: "20px", md: "25px" }}
                      />
                    </Flex>
                    <Box bg={item.bg} rounded="full" p="4px 12px">
                      <Text
                        color={item.color2}
                        fontSize="12px"
                        fontWeight={600}
                      >
                        {item.badge}
                      </Text>
                    </Box>
                  </Flex>
                  <Text
                    mt="24px"
                    mb="16px"
                    color="#fff"
                    fontWeight={700}
                    fontSize={{ base: "15px", md: "18px" }}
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
                </Box>
              </motion.div>
            ))}
          </Grid>
        </Box>
      </Flex>

      <Flex
        mt="100px"
        bg="linear-gradient(to right, #1E293B, #334155)"
        borderRadius="16px"
        p="32px"
        flexWrap={{ base: "wrap", md: "nowrap" }}
        gap={{ base: "20px", md: "unset" }}
        justifyContent={{ base: "center", md: "space-evenly" }}
      >
        {reg2.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ x: [-0, 0], opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.2 }}
          >
            <Flex flexDir="column" align="center">
              <Text
                color={item.color}
                fontSize={{ base: "", md: "28px" }}
                lineHeight={{ base: "", md: "32px" }}
                fontWeight={700}
              >
                {item.metric}
              </Text>
              <Text mt="8px" color="#CBD5E1" fontWeight={500} fontSize="15px">
                {item.title}
              </Text>
              <Text fontSize="14px" color="#64748B">
                {item.desc}
              </Text>
            </Flex>
          </motion.div>
        ))}
      </Flex>
    </>
  );
};

export default Reg;
