"use client";
import React from "react";
import { Box, Button, Flex, Icon, Image, Text } from "@chakra-ui/react";
import { features3 } from "@/store/constants";
import Link from "next/link";

const Features = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const itemRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const [opacities, setOpacities] = React.useState<number[]>(
    Array(features3.length).fill(1),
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
    <Box pt={{ base: "90px", md: "170px" }}>
      <Flex flexDir="column" align="center" textAlign="center">
        <Text
          fontSize={{ base: "35px", md: "60px" }}
          mb="24px"
          lineHeight={{ base: "35px", md: "60px" }}
          fontWeight={700}
          style={{
            background: "linear-gradient(to right, #FFFFFF, #C084FC)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
          }}
        >
          Join Us{" "}
          <span
            style={{
              background: "linear-gradient(to right, #60A5FA, #C084FC)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-block",
            }}
          >
            Today
          </span>
        </Text>
        <Text
          color="#CBD5E1"
          w={{ base: "100%", md: "60%" }}
          fontSize={{ base: "16px", md: "24px" }}
          lineHeight={{ base: "25px", md: "32px" }}
        >
          Whether you're a business looking for payment solutions, a developer
          wanting to build the future, or a partner ready to collaborate, we'd
          love to hear from you.
        </Text>
      </Flex>

      <Box
        mt={{ base: "80px", md: "150px" }}
        ref={containerRef}
        overflow="scroll"
        pos="relative"
        h={{ base: "700px", md: "500px" }}
      >
        {features3.map((item, i) => (
          <Flex
            zIndex={i + 1}
            style={{
              opacity: opacities[i],
              transition: "opacity 0.25s linear",
            }}
            flexDir={{ base: "column", md: "row" }}
            key={i}
            mb="100px"
            top="0"
            pos="sticky"
            ref={(el: any) => (itemRefs.current[i] = el)}
            align="flex-start"
            justifyContent="space-between"
          >
            <Box
              bg="#1E293B80"
              w={{ base: "", md: "387px" }}
              borderRadius="16px"
              p="33px 30px"
            >
              <Flex
                justifyContent="center"
                align="center"
                bg={item.bg}
                borderRadius="16px"
                w={{ base: "40px", md: "60px" }}
                h={{ base: "40px", md: "60px" }}
              >
                <Icon
                  as={item.icon}
                  color={item.color}
                  w={{ base: "16px", md: "25px" }}
                  h={{ base: "16px", md: "25px" }}
                />
              </Flex>
              <Text
                mt="40px"
                mb="38px"
                color="#fff"
                fontWeight={700}
                fontSize={{ base: "", md: "20px" }}
                lineHeight={{ base: "", md: "28px" }}
              >
                For {item.title}
              </Text>
              <Text
                w={{ base: "", md: "70%" }}
                color="#CBD5E1"
                fontSize={{ base: "", md: "16px" }}
                lineHeight={{ base: "", md: "24px" }}
              >
                {item.desc}
              </Text>

              <Link href={item.route} target="_blank">
                <Button
                  mt="24px"
                  bg={item.btnColor}
                  color="#EAEBEB"
                  w={{ base: "", md: "211px" }}
                  h={{ base: "", md: "48px" }}
                >
                  {item.btn}
                </Button>
              </Link>
            </Box>
            <Box w={{ base: "", md: "613px" }}>
              <Image
                src={item.img}
                borderRadius="15px"
                h={{ base: "", md: "427px" }}
                w={{ base: "", md: "613px" }}
              />
            </Box>
          </Flex>
        ))}
      </Box>
    </Box>
  );
};

export default Features;
