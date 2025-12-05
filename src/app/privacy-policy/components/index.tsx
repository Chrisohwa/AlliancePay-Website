"use client";
import React, { useEffect, useState } from "react";
import { Box, Spinner, Text } from "@chakra-ui/react";
import Link from "next/link";

const index = () => {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    fetch("/privacy-policy.md")
      .then((res) => res.text())
      .then((text) => {
        const fixed = text.replace(/(#+)(?=\d)/g, "$1 ");
        setLines(fixed.split("\n"));
      });
  }, []);

  if (!lines.length)
    return (
      <Box p={10} textAlign="center">
        <Spinner />
      </Box>
    );

  return (
    <Box mt={{ base: "80px", md: "160px" }}>
      {lines.map((line, i) => {
        const trimmed = line.trim();

        if (trimmed.startsWith("# ")) {
          return (
            <Text
              key={i}
              fontSize="2xl"
              fontWeight={700}
              color="#fff"
              mt="24px"
              mb="8px"
            >
              {trimmed.replace(/^#\s*/, "")}
            </Text>
          );
        }

        if (trimmed.startsWith("## ")) {
          return (
            <Text
              key={i}
              fontSize="xl"
              fontWeight={700}
              color="#fff"
              mt="16px"
              mb="6px"
            >
              {trimmed.replace(/^##\s*/, "")}
            </Text>
          );
        }

        if (trimmed.startsWith("### ")) {
          return (
            <Text
              key={i}
              fontSize="lg"
              fontWeight={600}
              color="#fff"
              mt="10px"
              mb="4px"
            >
              {trimmed.replace(/^###\s*/, "")}
            </Text>
          );
        }

        if (trimmed.startsWith("**Contact Information:**")) {
          return (
            <Box key={i} mt="24px">
              <Text fontWeight={700} fontSize="lg" color="#fff">
                Contact Information:
              </Text>
            </Box>
          );
        }

        if (trimmed.startsWith("📧")) {
          const email = trimmed.match(/[\w.-]+@[\w.-]+\.\w+/)?.[0];
          return (
            <Text key={i} mt="4px" mb="12px" color="#fff" fontWeight={700}>
              📧{" "}
              <Link href={`mailto:${email}`} color="blue.400">
                {email}
              </Link>
            </Text>
          );
        }

        if (trimmed === "") return <Box key={i} h="8px" />; // line break

        return (
          <Text
            key={i}
            fontSize="md"
            color="#CBD5E1"
            lineHeight="1.8"
            mb="12px"
          >
            {trimmed}
          </Text>
        );
      })}
    </Box>
  );
};

export default index;
