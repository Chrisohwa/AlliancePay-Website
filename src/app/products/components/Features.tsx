"use client";
import React, { useState } from "react";
import {
  Box,
  Button,
  Flex,
  Image,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";
import { LuSmartphone } from "react-icons/lu";
import { feats } from "@/store/constants";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const Features = () => {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");
  const [showIndex, setShowIndex] = useState(0);

  return (
    <Flex
      justifyContent="center"
      className="full_width"
      px="18px"
      pb={{ base: "", md: "100px" }}
      bg="linear-gradient(to right, #0F172A, #1E3A8A33, #581C8733)"
    >
      <Box
        w={isMobile ? "100%" : "1350px"}
        pos="relative"
        pb={{ base: "50px", md: "80px" }}
        zIndex={1}
      >
        <Image
          src="/assets/img3.png"
          pos="absolute"
          right="0"
          top="-50px"
          w="192px"
          h="192px"
        />
        <Box mt="28px">
          <Flex
            bg="#1E293B4D"
            borderRadius="12px"
            backdropFilter="blur(4px)"
            w={{ base: "40px", md: "64px" }}
            h={{ base: "40px", md: "64px" }}
            color="#34D399"
            justifyContent="center"
            align="center"
          >
            <LuSmartphone />
          </Flex>

          <Flex display={{ base: "none", md: "flex" }} mt="83px" align="center">
            {feats.map((item, i) => (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [50, 0], opacity: 1 }}
                transition={{ duration: 1, delay: i * 0.2 }}
              >
                <Flex
                  flexDir="column"
                  h="303px"
                  color={i === 0 ? "#030912" : "#EAEBEB"}
                  key={i}
                  onMouseOver={() => setShowIndex(i + 1)}
                  onMouseLeave={() => setShowIndex(0)}
                  transition=".3s ease-in-out"
                  w={showIndex === i + 1 ? "351px" : "242px"}
                  bg={item.bg}
                  p="34px 19px"
                >
                  {showIndex !== i + 1 ? (
                    <Box mt="auto">
                      <Flex
                        borderRadius="10px"
                        justifyContent="center"
                        align="center"
                        w={{
                          base: "",
                          md: "43px",
                        }}
                        h={{
                          base: "",
                          md: "43px",
                        }}
                        bg={`linear-gradient(to right, ${item.color1}, ${item.color2})`}
                      >
                        <Image
                          w={{
                            base: "",
                            md: "20px",
                          }}
                          h={{
                            base: "",
                            md: "20px",
                          }}
                          src={item.img}
                        />
                      </Flex>
                      <Text fontSize="12px" mt="10px">
                        {item.title}
                      </Text>
                    </Box>
                  ) : (
                    <Box>
                      <Flex
                        borderRadius="10px"
                        justifyContent="center"
                        align="center"
                        w={{
                          base: "",
                          md: "64px",
                        }}
                        h={{
                          base: "",
                          md: "64px",
                        }}
                        bg={`linear-gradient(to right, ${item.color1}, ${item.color2})`}
                      >
                        <Image w="20px" h="20px" src={item.img} />
                      </Flex>
                      <Text
                        fontWeight={700}
                        mt="10px"
                        fontSize={{ base: "", md: "18px" }}
                      >
                        {item.title}
                      </Text>
                      <Text fontWeight={600} fontSize="15px" mt="5px">
                        {item.desc}
                      </Text>
                    </Box>
                  )}
                </Flex>
              </motion.div>
            ))}
          </Flex>

          <Flex
            display={{ base: "flex", md: "none" }}
            mt="83px"
            overflowX="scroll"
            w="100%"
            gap="16px"
            align="center"
            scrollBehavior="smooth"
            transition="0.5s ease-in-out"
          >
            {feats.map((item, i) => (
              <Flex
                flexDir="column"
                h="303px"
                minW="90%"
                key={i}
                transition=".3s ease-in-out"
                bg={item.bg}
                p="24px 16px"
              >
                <Image w="40px" h="40px" src={item.img} />
                <Text fontWeight={700} mt="16px">
                  {item.title}
                </Text>
                <Text mt="auto" fontWeight={600} fontSize="15px">
                  {item.desc}
                </Text>
              </Flex>
            ))}
          </Flex>
        </Box>

        <Flex
          mt={{ base: "30px", md: "51px" }}
          align="center"
          gap="24px"
          w="100%"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Box
              w={{ base: "100%", md: "215px" }}
              flex={{ base: 1, md: "none" }}
            >
              <Link
                href="/https://merchant.alliancepay.cloud/signup"
                target="_blank"
              >
                <Button
                  h={{ base: "50px", md: "68px" }}
                  gap="12px"
                  w="full"
                  color="#fff"
                  border="none"
                  bg="linear-gradient(to right, #2563EB, #9333EA)"
                >
                  Get Started
                  <FaArrowRight />
                </Button>
              </Link>
            </Box>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Link href="/contact-us" target="_blank">
              <Button
                border="2px solid #898B8B"
                bg="transparent"
                color="#F7F7F7"
                w={{ base: "100%", md: "215px" }}
                h={{ base: "50px", md: "68px" }}
              >
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </Flex>
      </Box>
    </Flex>
  );
};

export default Features;
