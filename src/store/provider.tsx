"use client";
import React, { ReactNode } from "react";
import { customTheme } from "@/styles/theme";
import { ChakraProvider } from "@chakra-ui/react";

interface PropsWithChildren {
  children?: ReactNode;
}

const Provider = ({ children }: PropsWithChildren) => {
  // @ts-ignore
  return <ChakraProvider value={customTheme}>{children}</ChakraProvider>;
};

export default Provider;
