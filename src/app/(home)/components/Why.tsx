import React from "react";
import { Box, Flex, Grid, Icon, Text } from "@chakra-ui/react";
import { choose } from "@/store/constants";
import { motion } from "framer-motion";

const Why = () => {
  return (
    <Box my={{ base: "100px", md: "230px" }}>
      <Flex flexDir="column" textAlign="center" align="center">
        <Box
          color="#EAEBEB"
          fontWeight={700}
          fontSize={{ base: "30px", md: "48px" }}
          lineHeight={{ base: "33px", md: "48px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Why Businesses Choose AlliancePay
          </motion.div>
        </Box>
        <Box
          color="#EAEBEB"
          mt="19px"
          w={{ base: "100%", md: "55%" }}
          fontSize={{ base: "16px", md: "20px" }}
          lineHeight={{ base: "20px", md: "32px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            AlliancePay makes online payments effortless so you can focus on
            what matters most; your business.
          </motion.div>
        </Box>
      </Flex>

      <Grid
        mt="75px"
        templateColumns={{ base: "", md: "repeat(3, 1fr)" }}
        alignContent="center"
        gap="32px"
      >
        {choose.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.2 }}
          >
            <Flex flexDir="column" align="center">
              <Flex
                justifyContent="center"
                align="center"
                w={{ base: "40px", md: "80px" }}
                bg={item.bg}
                rounded="full"
                h={{ base: "40px", md: "80px" }}
              >
                <Icon
                  as={item.icon}
                  color={item.color}
                  w={{ base: "20px", md: "30px" }}
                  h={{ base: "20px", md: "30px" }}
                />
              </Flex>
              <Text
                mt="24px"
                mb={{ base: "10px", md: "16px" }}
                color="#EAEBEB"
                fontWeight={700}
                fontSize={{ base: "18px", md: "24px" }}
              >
                {item?.title}
              </Text>
              <Text
                color="#F1F1F1"
                textAlign="center"
                fontSize={{ base: "15px", md: "18px" }}
              >
                {item?.desc}
              </Text>
            </Flex>{" "}
          </motion.div>
        ))}
      </Grid>
    </Box>
  );
};

export default Why;
