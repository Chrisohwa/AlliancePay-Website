import React from "react";
import {
  Box,
  Flex,
  Grid,
  GridItem,
  Image,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";
import { FaInstagram } from "react-icons/fa";
import { RiLinkedinLine } from "react-icons/ri";
import { extras, footer } from "@/store/constants";
import Link from "next/link";
import { motion } from "framer-motion";

const Footer = () => {
  const today = new Date();
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");

  const socials = [
    {
      route: "https://www.instagram.com/alliancepay_?igsh=cHZ3MjFhdG55eG8w",
      icon: FaInstagram,
    },
    {
      route: "https://www.linkedin.com/company/alliancepay/",
      icon: RiLinkedinLine,
    },
  ];

  return (
    <Flex
      justifyContent="center"
      px="18px"
      bg="#0F172A"
      color="#fff"
      className="full_width"
      py={{ base: "50px", md: "60px" }}
    >
      <Box w={isMobile ? "100%" : "1350px"}>
        <Grid templateColumns={{ base: "", md: "repeat(6, 1fr)" }} gap="43px">
          <GridItem colSpan={2}>
            <Image src="/assets/logo1.png" w="144px" h="40px" />
            <Box mt="14px" mb="25px" color="#9CA3AF">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [5 - 0, 0], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                Easier. Supportive. Secure. Respon..
              </motion.div>
            </Box>
            <Box color="#9CA3AF">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [-50, 0], opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                LinkedIn. Instagram. Facebook. Threads
              </motion.div>
            </Box>
          </GridItem>

          {footer.map((item, i) => (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.2 }}
            >
              <Box key={i} fontSize={{ base: "15px", md: "16px" }}>
                <Text fontWeight={600} mb="16px">
                  {item?.title}
                </Text>

                <Flex flexDir="column" gap="14px">
                  {item?.sub?.map((sub, index) => (
                    <Link
                      key={index}
                      href={sub.route}
                      target={
                        (i === 3 && index === 2) ||
                        (i === 2 && index === 1) ||
                        i === 1
                          ? "_blank"
                          : ""
                      }
                    >
                      <Text color="#94A3B8">{sub.title}</Text>
                    </Link>
                  ))}
                </Flex>
              </Box>
            </motion.div>
          ))}
        </Grid>

        <Box my="48px" h="1px" w="full" bg="#1E293B" />

        <Flex
          align="center"
          flexDir={{ base: "column", md: "row" }}
          gap={{ base: "20px", md: "unset" }}
          justifyContent="space-between"
          color="#94A3B8"
        >
          <Box fontSize="14px">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              © {today.getFullYear()} AlliancePay. All rights reserved.
            </motion.div>
          </Box>
          <Flex align="center" gap="24px">
            {extras.map((item, i) => (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [50, 0], opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                <Link key={i} href={item.route}>
                  <Text fontSize="14px">{item.title}</Text>
                </Link>
              </motion.div>
            ))}
          </Flex>
        </Flex>
      </Box>
    </Flex>
  );
};

export default Footer;
