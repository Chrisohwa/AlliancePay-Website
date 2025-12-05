"use client";
import "../styles/custom.css";
import { Box, Flex, useMediaQuery } from "@chakra-ui/react";
import Header from "@/layout/Header";
import Footer from "@/layout/Footer";
import Provider from "../store/provider";
import Accept from "../store/Accept";
import { Toaster } from "@/components/ui/toaster";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");

  return (
    <html lang="en">
      <body>
        <Provider>
          <Flex
            flexDir="column"
            minH="100vh"
            w="full"
            color="#010725"
            pos="relative"
            fontFamily="SF Pro Display"
            bg="linear-gradient(to right, #0F172A, #1E293B, #0F172A)"
          >
            <Header />
            <Flex
              justifyContent="center"
              align="center"
              w="full"
              overflow="hidden"
              px={isMobile ? "18px" : "unset"}
            >
              <Box w={{ base: "full", lg: "1350px" }}>
                <Toaster />
                {children}
              </Box>
            </Flex>
            <Box>
              <Accept />
              <Footer />
            </Box>
          </Flex>
        </Provider>
      </body>
    </html>
  );
}
