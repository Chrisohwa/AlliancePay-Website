"use client";
import React from "react";
import { Box, Flex, Icon, Text } from "@chakra-ui/react";
import { features2 } from "@/store/constants";
import { motion } from "framer-motion";

const Tools = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const itemRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const [opacities, setOpacities] = React.useState<number[]>(
    Array(features2.length).fill(1),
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
                if (ratio >= 0.99) {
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
    <Box mt={{ base: "60px", md: "158px" }} fontFamily="SF Pro Display">
      <Box
        color="#f1f1f1"
        w="full"
        fontWeight={700}
        fontSize={{ base: "30px", md: "50px" }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Why Developers Love AlliancePay
        </motion.div>
      </Box>
      <Flex justifyContent="flex-end" w={{ base: "100%", md: "80%" }}>
        <Box
          mt={{ base: "30px", md: "unset" }}
          w={{ base: "100%", md: "70%" }}
          color="#DBEAFE"
          fontSize={{ base: "16px", md: "29px" }}
          lineHeight={{ base: "160%", md: "unset" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Built by developers, for developers. Our comprehensive toolkit makes
            payment integration simple and powerful.
          </motion.div>
        </Box>
      </Flex>

      <Flex
        ref={containerRef}
        flexDir="column"
        mt={{ base: "70px", md: "115px" }}
        gap="60px"
        h={{ base: "250px", md: "250px" }}
        overflow="scroll"
        pos="relative"
      >
        {features2.map((item, i) => (
          <Flex
            align="flex-start"
            gap="16px"
            key={i}
            ref={(el: any) => (itemRefs.current[i] = el)}
            pos="sticky"
            top="0"
            zIndex={i + 1}
            minH={{ base: "200px", md: "200px" }}
            flexDir={{ base: "column", md: "row" }}
            style={{
              opacity: opacities[i],
              transition: "opacity 0.25s linear",
            }}
          >
            <Flex
              bg="#DBEAFE"
              w={{ base: "30px", md: "48px" }}
              h={{ base: "30px", md: "48px" }}
              borderRadius={{ base: "8px", md: "12px" }}
              justifyContent="center"
              align="center"
            >
              <Icon
                w={{ base: "16px", md: "20px" }}
                h={{ base: "16px", md: "20px" }}
                as={item.icon}
                color="#2563EB"
              />
            </Flex>

            <Box color="#EAEBEB">
              <Text mb="8px" fontWeight={600} fontSize={{ md: "24px" }}>
                {item?.title}
              </Text>
              <Text color="#C7CAD0">{item.desc}</Text>
            </Box>
          </Flex>
        ))}
      </Flex>
    </Box>
  );
};

export default Tools;
