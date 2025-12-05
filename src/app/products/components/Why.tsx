"use client";
import React from "react";
import { Box, Button, Flex, Image } from "@chakra-ui/react";
import { FaArrowRight } from "react-icons/fa";
import Link from "next/link";
import { motion } from "framer-motion";

const Why = () => {
  return (
    <Box mt={{ base: "130px", md: "250px" }} color="#fff">
      <Box
        color="#f1f1f1"
        fontWeight={700}
        fontSize={{ base: "36px", md: "64px" }}
        lineHeight={{ base: "50px", md: "103px" }}
        w={{ base: "100%", md: "50%" }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [-50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Why Choose AlliancePay Bank Transfer?
        </motion.div>
      </Box>

      <Flex
        mt={{ base: "40px", md: "unset" }}
        align="center"
        gap={{ base: "20px", md: "unset" }}
        flexDir={{ base: "column", md: "row" }}
      >
        <Box w={{ base: "100%", md: "35%" }}>
          <Box
            fontSize={{ base: "16px", md: "20px" }}
            color="#EAEBEB"
            lineHeight="150%"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <span style={{ fontWeight: 700, color: "#fff" }}>
                Same-Day Settlement
                <br />{" "}
              </span>
              Receive funds on the same day transactions are completed. <br />{" "}
              <br />
              <span style={{ fontWeight: 700, color: "#fff" }}>
                {" "}
                Customer Convenience{" "}
              </span>
              <br />
              A smooth checkout experience for both new and returning users.
              <br />
              <br />
              <span style={{ fontWeight: 700, color: "#fff" }}>
                Reliability{" "}
              </span>
              <br />
              Instant payment confirmations for you and your customers.
            </motion.div>
          </Box>

          <Flex
            mt={{ base: "30px", md: "77px" }}
            align="center"
            gap="24px"
            w="100%"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ x: [-50, 0], opacity: 1 }}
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
              whileInView={{ x: [5 - 0, 0], opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <Link href="/contact-us" target="_blank">
                <Button
                  border="2px solid #898B8B"
                  bg="transparent"
                  color="#F7F7F7"
                  w={{ base: "100%", md: "186px" }}
                  h={{ base: "50px", md: "68px" }}
                >
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </Flex>
        </Box>

        <Flex justifyContent="flex-end" w={{ base: "100%", md: "65%" }}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Image
              src="/assets/img105.png"
              w={{ base: "100%", md: "652px" }}
              h={{ base: "100%", md: "609px" }}
            />
          </motion.div>
        </Flex>
      </Flex>
    </Box>
  );
};

export default Why;
