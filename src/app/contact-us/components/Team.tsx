"use client";
import React, { useState } from "react";
import { Box, Button, Flex, Grid, Image, Text } from "@chakra-ui/react";
import { teams } from "@/store/constants";
import { motion } from "framer-motion";
import Link from "next/link";

const Team = () => {
  const [showIndex, setShowIndex] = useState(0);
  return (
    <Box textAlign="center">
      <Box
        color="#FFFFFF"
        fontWeight={700}
        fontSize={{ base: "30px", md: "48px" }}
        lineHeight={{ base: "33px", md: "36px" }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [-50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Meet Our Team
        </motion.div>
      </Box>
      <Box
        mt="16px"
        color="#F4F5F6"
        fontSize={{ base: "", md: "18px" }}
        lineHeight={{ base: "", md: "28px" }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          The people behind AlliancePay's success
        </motion.div>
      </Box>

      <Grid
        mt="83px"
        alignContent="center"
        templateColumns={{ base: "", md: "repeat(5, 1fr)" }}
        columnGap="30px"
        rowGap={{ base: "30px", md: "70px" }}
      >
        {teams.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.2 }}
          >
            <Flex
              onMouseOver={() => setShowIndex(i + 1)}
              onMouseLeave={() => setShowIndex(0)}
              flexDir="column"
              align="center"
              borderRadius="16px"
              p={showIndex === i + 1 ? "20px" : "25px"}
              bg="#1E293B80"
              border="1px solid #334155"
              backdropFilter="blur(4px)"
            >
              {showIndex === i + 1 ? (
                <Text color="#FFFFFF" fontSize="15px">
                  {item.desc}
                </Text>
              ) : (
                <>
                  <Image src={item.img} w="168px" h="161px" />
                  <Text mt="32px" color="#FFFFFF">
                    {item.title}
                  </Text>
                  <Text mt="3px" color="#FFCC00">
                    {item.jd}
                  </Text>
                </>
              )}
            </Flex>
          </motion.div>
        ))}
      </Grid>

      <Flex flexDir="column" align="center">
        <Box
          mt="42px"
          mb="16px"
          color="#EAEBEB"
          fontWeight={700}
          fontSize={{ base: "17px", md: "24px" }}
          lineHeight={{ base: "25px", md: "32px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            We cannot wait to hear from you
          </motion.div>
        </Box>
        <Box
          color="#F4F5F6"
          fontSize={{ base: "15px", md: "18px" }}
          lineHeight={{ base: "20px", md: "28px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Get in touch with us today and let's discuss how we can help your
            business grow.
          </motion.div>
        </Box>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [-50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Link href="/contact-us" target="_blank">
            <Button
              mt="45px"
              border="none"
              h={{ base: "", md: "58px" }}
              w={{ base: "", md: "193px" }}
              bg="linear-gradient(to right, #2563EB, #9333EA)"
            >
              Contact Us
            </Button>
          </Link>
        </motion.div>
      </Flex>
    </Box>
  );
};

export default Team;
