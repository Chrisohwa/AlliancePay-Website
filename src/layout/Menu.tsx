import React, { useState } from "react";
import { Box, Flex, Image, Text } from "@chakra-ui/react";
import Link from "next/link";
import { headers } from "@/store/constants";
import { usePathname, useRouter } from "next/navigation";
import { MdMenu } from "react-icons/md";

const Menu = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileShow, setMobileShow] = useState(false);

  return (
    <Flex
      zIndex={666}
      w="full"
      left="0"
      flexDir="column"
      align="center"
      top="0"
      pos="fixed"
      p="18px"
    >
      <Box
        w="100%"
        transition=".3s ease-in-out"
        pos="relative"
        zIndex={999}
        backdropFilter="blur(20px)"
        bg="rgba(255, 255, 255, 0.35)"
        borderRadius="23px"
        p={mobileShow ? "10px" : "10px 20px"}
      >
        <Flex justifyContent="space-between" align="center">
          <Link href="/">
            <Image src="/assets/logo.png" w="155px" h="40px" />
          </Link>

          <MdMenu
            color="#fff"
            size="20px"
            onClick={() => setMobileShow(!mobileShow)}
          />
        </Flex>

        <Flex
          display={mobileShow ? "flex" : "none"}
          overflowY="scroll"
          mt="50px"
          pb="30px"
          gap="19px"
        >
          <Flex flexDir="column" gap="24px">
            {headers.map((header, i) => (
              <Box key={i}>
                <Text
                  color={pathname.startsWith(header.route) ? "#fff" : "#001A32"}
                  cursor="pointer"
                  transition=".3s ease-in-out"
                  _hover={{ opacity: 0.3 }}
                  fontWeight={700}
                  onClick={() => (
                    router.push(header.route),
                    setMobileShow(false)
                  )}
                >
                  {header.title}
                </Text>
              </Box>
            ))}
          </Flex>
        </Flex>
      </Box>
    </Flex>
  );
};

export default Menu;
