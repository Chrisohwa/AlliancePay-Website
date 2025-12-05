import React from "react";
import { Box, Button, Flex, Image, Text } from "@chakra-ui/react";
import Link from "next/link";
import { headers } from "@/store/constants";
import { usePathname } from "next/navigation";
import Menu from "./Menu";

const Header = () => {
  const pathname = usePathname();

  return (
    <>
      <Box display={{ base: "block", md: "none" }}>
        <Menu />
      </Box>
      <Flex
        zIndex={666}
        display={{ base: "none", md: "flex" }}
        w="full"
        left="0"
        flexDir="column"
        align="center"
        top="0"
        pos="fixed"
        p={{ base: "18px", md: "64px" }}
      >
        <Box
          w="1350px"
          transition=".3s ease-in-out"
          pos="relative"
          zIndex={999}
          backdropFilter="blur(20px)"
          bg="rgba(255, 255, 255, 0.35)"
          borderRadius="23px"
          p="4px 36px"
        >
          <Flex justifyContent="space-between" align="center">
            <Link href="/">
              <Image
                src={
                  pathname === "/" ? "/assets/logo.png" : "/assets/logo1.png"
                }
                w="184px"
                h="51px"
              />
            </Link>

            <Flex align="center" gap="35px" fontFamily="Bricolage Grotesque">
              {headers.map((item, i) => (
                <Link href={item.route} key={i}>
                  <Text
                    color={pathname.startsWith(item.route) ? "#2f3193" : "#fff"}
                    cursor="pointer"
                    transition=".3s ease-in-out"
                    fontSize="15px"
                    _hover={{ opacity: 0.7 }}
                    fontWeight={700}
                  >
                    {item?.title}
                  </Text>
                </Link>
              ))}
            </Flex>

            <Flex align="center" fontFamily="SF Pro Display" gap="16px">
              <Link href="/https://merchant.alliancepay.cloud/" target="_blank">
                <Button
                  h="40px"
                  w="100px"
                  color="#CBD5E1"
                  bg="transparent"
                  border="1px solid #2E3192"
                >
                  Login
                </Button>
              </Link>

              <Link
                href="/https://merchant.alliancepay.cloud/signup"
                target="_blank"
              >
                <Button
                  h="40px"
                  w="127px"
                  color="#fff"
                  border="none"
                  bg="linear-gradient(to right, #2563EB, #9333EA)"
                >
                  Get Started
                </Button>
              </Link>
            </Flex>
          </Flex>
        </Box>
      </Flex>
    </>
  );
};

export default Header;
