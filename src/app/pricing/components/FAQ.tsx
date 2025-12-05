"use client";
import React from "react";
import {
  Accordion,
  Box,
  Flex,
  Text,
  useAccordionItemContext,
} from "@chakra-ui/react";
import { IoIosArrowDown } from "react-icons/io";

const CustomTrigger = ({ children }: { children: React.ReactNode }) => {
  const { expanded } = useAccordionItemContext();

  return (
    <Accordion.ItemTrigger
      cursor="pointer"
      border="1px solid #B3F2D8"
      borderBottom={expanded ? "none" : "1px solid #B3F2D8"}
      p={{ base: "20px", md: "30px 54px" }}
      borderTopRadius={{ base: "20px", md: "30px" }}
      borderBottomRadius={expanded ? "0" : { base: "20px", md: "30px" }}
      bg="#E6FBF2"
      display="flex"
      alignItems="center"
      transition="all 0.3s ease"
    >
      {children}
    </Accordion.ItemTrigger>
  );
};

const FAQ = ({ mapping }: any) => {
  return (
    <Accordion.Root multiple={false} collapsible defaultValue={[]}>
      {mapping.map((item: any, index: any) => (
        <Accordion.Item key={index} value={`item-${index}`} border="none">
          <Box mb="24px">
            <CustomTrigger>
              <Text
                fontWeight={600}
                fontFamily="ClashDisplay"
                fontSize={{ base: "14px", lg: "20px" }}
                lineHeight={{ base: "150%", md: "" }}
                flex="1"
              >
                {item.ques}
              </Text>
              <Accordion.ItemIndicator mr={{ base: "20px", md: "32px" }}>
                <Flex
                  bg="#013941"
                  rounded="full"
                  w={{ base: "30px", md: "55px" }}
                  h={{ base: "30px", md: "55px" }}
                  justifyContent="center"
                  align="center"
                  transition="transform 0.3s ease"
                >
                  <IoIosArrowDown color="#FFFFFF" />
                </Flex>
              </Accordion.ItemIndicator>
            </CustomTrigger>

            <Accordion.ItemContent>
              <Accordion.ItemBody
                bg="#E6FBF2"
                fontSize={{ base: "14px", lg: "17px" }}
                lineHeight={{ base: "150%", lg: "140%" }}
                p={{ base: "20px", md: "30px 54px" }}
                borderBottomRadius={{ base: "20px", md: "40px" }}
                transition="all 0.3s ease"
                border="1px solid #B3F2D8"
                borderTop="none"
              >
                {item.answer}
              </Accordion.ItemBody>
            </Accordion.ItemContent>
          </Box>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
};

export default FAQ;
