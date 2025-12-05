"use client";
import React from "react";
import {
  Accordion,
  Box,
  Button,
  Flex,
  Text,
  useAccordionItemContext,
} from "@chakra-ui/react";
import { ques } from "@/store/constants";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { MdOutlineHeadsetMic } from "react-icons/md";
import { LuBook } from "react-icons/lu";
import { motion } from "framer-motion";
import Link from "next/link";

const CustomTrigger = ({
  children,
}: {
  children: (expanded: boolean) => React.ReactNode;
}) => {
  const { expanded } = useAccordionItemContext();

  return (
    <Accordion.ItemTrigger
      cursor="pointer"
      border="1px solid #EAEBEB"
      borderBottom={expanded ? "none" : "1px solid #EAEBEB"}
      p={{ base: "16px", md: "24px" }}
      borderTopRadius={{ base: "8px", md: "12px" }}
      borderBottomRadius={expanded ? "0" : { base: "8px", md: "12px" }}
      bg="#061528"
      display="flex"
      alignItems="center"
      transition="all 0.3s ease"
    >
      {children(expanded)}
    </Accordion.ItemTrigger>
  );
};

const Common = () => {
  return (
    <Box
      mt={{ base: "90px", md: "170px" }}
      bg="linear-gradient(to right, #1E293BCC, #334155CC)"
      borderRadius="16px"
      pt={{ base: "30px", md: "43px" }}
      px="18px"
      pb={{ base: "50px", md: "92px" }}
    >
      <Box textAlign="center">
        <Box
          color="#FEFEFE"
          fontWeight={700}
          fontSize={{ base: "20px", md: "30px" }}
          lineHeight={{ base: "28px", md: "36px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Common Questions
          </motion.div>
        </Box>
        <Box mt="16px" color="#EAEBEB" fontSize={{ base: "15px", md: "18px" }}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Everything you need to know about our pricing and fees
          </motion.div>
        </Box>
      </Box>

      <Flex flexDir="column" align="center">
        <Box mt="64px" w={{ base: "100%", md: "900px" }}>
          <Accordion.Root multiple={false} collapsible defaultValue={[]}>
            {ques.map((item: any, index: any) => (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [50, 0], opacity: 1 }}
                transition={{ duration: 1, delay: index * 0.2 }}
              >
                <Accordion.Item
                  key={index}
                  value={`item-${index}`}
                  border="none"
                >
                  <Box mb="24px">
                    <CustomTrigger>
                      {(expanded) => (
                        <Flex
                          w="full"
                          align="center"
                          pb={expanded ? "24px" : "0"}
                          borderBottom={expanded ? "1px solid #EAEBEB" : "none"}
                        >
                          <Text
                            fontWeight={600}
                            color="#EBFEFB"
                            fontSize={{ base: "14px", lg: "18px" }}
                            lineHeight={{ base: "150%", md: "28px" }}
                            flex="1"
                            transition="all 0.3s ease"
                          >
                            {item.ques}
                          </Text>

                          <Accordion.ItemIndicator
                            mr={{ base: "20px", md: "32px" }}
                            style={{
                              transform: expanded
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                              transition: "transform 0.3s ease",
                            }}
                          >
                            {expanded ? (
                              <IoIosArrowUp color="#EBFEFB" />
                            ) : (
                              <IoIosArrowDown color="#EBFEFB" />
                            )}
                          </Accordion.ItemIndicator>
                        </Flex>
                      )}
                    </CustomTrigger>

                    <Accordion.ItemContent>
                      <Accordion.ItemBody
                        bg="#061528"
                        color="#EAEBEB"
                        fontSize={{ base: "14px", lg: "16px" }}
                        lineHeight={{ base: "150%", lg: "26px" }}
                        p={{ base: "16px", md: "0 24px 24px" }}
                        borderBottomRadius={{ base: "8px", md: "12px" }}
                        transition="all 0.3s ease"
                        border="1px solid #EAEBEB"
                        borderTop="none"
                      >
                        <Box>
                          <Text>{item.answer}</Text>
                          <Link
                            href="/contact-us?type=Contact Sales"
                            target="_blank"
                          >
                            <Button
                              mt="16px"
                              bg="#1755A1"
                              h="41px"
                              w="172px"
                              color="#E4EFFB"
                            >
                              <MdOutlineHeadsetMic />
                              Contact Sales
                            </Button>
                          </Link>
                        </Box>
                      </Accordion.ItemBody>
                    </Accordion.ItemContent>
                  </Box>
                </Accordion.Item>
              </motion.div>
            ))}
          </Accordion.Root>
        </Box>

        <Flex
          flexDir="column"
          align="center"
          w={{ base: "100%", md: "762px" }}
          mt={{ base: "70px", md: "150px" }}
          bg="linear-gradient(to right, #2563EB, #9333EA)"
          borderRadius="16px"
          p={{ base: "20px", md: "32px" }}
          textAlign="center"
        >
          <Box
            color="#EAEBEB"
            fontWeight={700}
            fontSize={{ base: "16px", md: "24px" }}
            lineHeight={{ base: "28px", md: "32px" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Still have questions?
            </motion.div>
          </Box>
          <Box
            mt="16px"
            color="#E4EFFB"
            fontSize={{ base: "", md: "18px" }}
            lineHeight={{ base: "", md: "28px" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Our team is here to help you understand our pricing and find the
              best solution for your business
            </motion.div>
          </Box>

          <Flex
            mt="24px"
            align="center"
            gap="16px"
            flexDir={{ base: "column", md: "row" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <Link href="/contact-us?type=Contact Sales" target="_blank">
                <Button
                  bg="#EAEBEB"
                  w={{ base: "", md: "172px" }}
                  color="#1755A1"
                  h={{ base: "", md: "51px" }}
                >
                  <MdOutlineHeadsetMic />
                  Contact Sales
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
                  bg="transparent"
                  w={{ base: "", md: "223px" }}
                  h={{ base: "", md: "51px" }}
                  color="#fff"
                  border="1px solid #FFFFFF4D"
                >
                  <LuBook />
                  View Documentation
                </Button>
              </Link>
            </motion.div>
          </Flex>
        </Flex>
      </Flex>
    </Box>
  );
};

export default Common;
