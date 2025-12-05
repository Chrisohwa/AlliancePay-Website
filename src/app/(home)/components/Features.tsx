"use client";
import React from "react";
import { Box, Button, Flex, Icon, Image, Text } from "@chakra-ui/react";
import { features } from "@/store/constants";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import Link from "next/link";

const Features = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const itemRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const [opacities, setOpacities] = React.useState<number[]>(
    Array(features.length).fill(1),
  );

  React.useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((ref, index) => {
      if (!ref) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const ratio = entry.intersectionRatio;
            setOpacities((prev) => {
              const newOpacities = [...prev];

              if (index > 0) {
                if (ratio >= 0.7) {
                  newOpacities[index - 1] = 0;
                } else {
                  newOpacities[index - 1] = 1 - ratio;
                }
              }

              newOpacities[index] = ratio;
              return newOpacities;
            });
          });
        },
        {
          root: containerRef.current,
          threshold: Array.from({ length: 21 }, (_, i) => i / 20),
        },
      );

      observer.observe(ref);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer, index) => {
        if (itemRefs.current[index])
          observer.unobserve(itemRefs.current[index]!);
      });
    };
  }, []);

  return (
    <Flex
      mt={{ base: "100px", md: "" }}
      align="center"
      flexDir={{ base: "column", md: "row" }}
    >
      <Box w={{ base: "100%", md: "40%" }}>
        <Box
          fontSize={{ base: "30px", md: "48px" }}
          fontWeight={600}
          mb="40px"
          mt="20px"
          lineHeight={{ base: "30px", md: "48px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Built with You in Mind
          </motion.div>
        </Box>
        <Box
          fontSize={{ base: "16px", md: "18px" }}
          color="#F5F5F5"
          lineHeight={{ base: "20px", md: "28px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            From small startups to enterprise corporations, we have the right
            payment solution to accelerate your growth across globally.
          </motion.div>
        </Box>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [50, 0], opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <Link href="/solutions" target="_blank">
            <Button
              h={{ base: "50px", md: "68px" }}
              gap="12px"
              mt="32px"
              w={{ base: "", md: "215px" }}
              color="#fff"
              display="flex"
              borderRadius="12px"
              border="none"
              bg="linear-gradient(to right, #2563EB, #9333EA)"
            >
              Explore Solutions
              <FaArrowRight size="1px" />
            </Button>
          </Link>
        </motion.div>
      </Box>

      <Flex
        w={{ base: "", md: "60%" }}
        ref={containerRef}
        align="flex-end"
        flexDir="column"
        mt={{ base: "100px", md: "190px" }}
        gap="60px"
        h="400px"
        overflow="scroll"
        pos="relative"
      >
        {features.map((item, i) => (
          <Box
            key={i}
            ref={(el: any) => (itemRefs.current[i] = el)}
            pos="sticky"
            w={{ base: "", md: "600px" }}
            top="0"
            zIndex={i + 1}
            style={{
              opacity: opacities[i],
              transition: "opacity 0.25s linear",
            }}
            borderRadius="16px"
            boxShadow="0px 10px 15px -3px #0000001A"
            bg="#0B2A50"
          >
            <Image
              src={item.img}
              borderTopRadius="16px"
              h="192px"
              w={{ base: "", md: "600px" }}
            />
            <Box p="24px">
              <Flex
                justifyContent="center"
                align="center"
                bg="#E4EFFB"
                color="#3A86E3"
                w={{ base: "40px", md: "48px" }}
                h={{ base: "40px", md: "48px" }}
              >
                <Icon as={item.icon} w="15px" h="15px" />
              </Flex>

              <Text
                mt="16px"
                mb="12px"
                fontWeight={700}
                color="#E4EFFB"
                fontSize={{ base: "", md: "18px" }}
              >
                {item.title}
              </Text>

              <Text color="#EAEBEB" fontSize={{ base: "", md: "15px" }}>
                {item.desc}
              </Text>
            </Box>
          </Box>
        ))}
      </Flex>
    </Flex>
  );
};

export default Features;
