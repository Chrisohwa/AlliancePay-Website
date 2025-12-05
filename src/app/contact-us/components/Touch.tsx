"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Flex,
  Grid,
  GridItem,
  Input,
  Text,
  Textarea,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { useCustomToast } from "@/utils/notifications";

const Layout = ({
  label,
  name,
  value,
  placeholder,
  textarea,
  onChange,
  type,
  column,
}: any) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ x: [column === "left" ? 50 : -50, 0], opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Box>
        <Text
          textAlign="start"
          mb="8px"
          color="#CEE1F8"
          fontWeight={500}
          fontSize="14px"
        >
          {label}
          <sup>*</sup>
        </Text>
        {textarea ? (
          <Textarea
            h="126px"
            bg="#061528"
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              onChange?.(name, e.target.value)
            }
            border="1px solid #D8D9D9"
            color="#CEE1F8"
            borderRadius="8px"
            _placeholder={{ color: "#F9F9F9" }}
            value={value}
            placeholder="Tell us about your inquiry..."
          />
        ) : (
          <Input
            h="46px"
            _placeholder={{ color: "#F9F9F9" }}
            color="#F9F9F9"
            value={value}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              onChange?.(name, e.target.value)
            }
            placeholder={placeholder}
            type={type}
            bg="#061528"
            border="1px solid #D8D9D9"
            borderRadius="8px"
          />
        )}
      </Box>
    </motion.div>
  );
};

const Touch = () => {
  const [tab, setTab] = useState("General Contact");
  const searchParams = useSearchParams();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [values, setValues] = useState({
    name: "",
    companyName: "",
    email: "",
    phoneNumber: "",
    message: "",
    subject: "Alliance Pay General Contact inquiry",
  });
  const { successToast , errorToast} = useCustomToast();

  const handleChange = (key: any, value: any) => {
    setValues((prevValues) => ({
      ...prevValues,
      [key]: value,
    }));
  };


  useEffect(() => {
    setValues((prevValues) => ({
      ...prevValues,
      subject: `Alliance Pay ${tab} inquiry`,
    }));
  }, [tab]);


  useEffect(() => {
    try {
      const type = searchParams?.get("type");
      if (type) {
        setTab(type);
        // scroll to this component when the url contains the type param
        setTimeout(() => {
          containerRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 50);
      }
    } catch (e) {
      // ignore
    }
  }, [searchParams]);

  const handleTabClick = (item: string) => {
    // try {
    //   const url = `${pathname}?type=${encodeURIComponent(item)}`;
    //   router.push(url);
    // } catch (e) {
    //   // fallback: still set tab
    // }
    setTab(item);
  };
  const baseURL = process.env.NEXT_PUBLIC_ACCOUNT_BASE_URL as string;
  const accountApiKey = process.env.NEXT_PUBLIC_ACCOUNTS_API_KEY;

  interface FormValues {
    fullName: string;
    companyName: string;
    email: string;
    phoneNumber: string;
    message: string;
    tab:string;
  }

  const handleSubmit = async (): Promise<void> => {
    setIsLoading(true);

    try {
      const res = await axios.post<{ data: any; message: string }>(
        baseURL,
        values,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json, text/plain, */*",
            apiKey: accountApiKey,
          },
        }
      );

      console.log("Response:", res.data);
      successToast("Message sent successfully!");
      setValues({
        name: "",
        companyName: "",
        email: "",
        phoneNumber: "",
        message: "",
        subject: `Alliance Pay ${tab} inquiry`,
      });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        errorToast(error.response?.data?.message || "Failed to send message")
      } else {
        errorToast("An unexpected error occurred");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      ref={containerRef}
      mt={{ base: "80px", md: "170px" }}
      bg="linear-gradient(to right, #1E293BCC, #334155CC)"
      borderRadius="16px"
      px="18px"
      pt={{ base: "25px", md: "43px" }}
      pb={{ base: "16px", md: "20px" }}
    >
      <Box borderBottom="1px solid #E5E7EB" textAlign="center">
        <Box
          color="#FEFEFE"
          fontWeight={700}
          fontSize={{ base: "", md: "30px" }}
          lineHeight={{ base: "", md: "36px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Get In Touch
          </motion.div>
        </Box>
        <Box mt="16px" color="#EAEBEB" fontSize={{ base: "", md: "18px" }}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Choose the form that best fits your injury
          </motion.div>
        </Box>

        <Flex justifyContent="center" gap="" mt="48px">
          {["General Contact", "Contact Sales", "Partnership"].map(
            (item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ x: [50, 0], opacity: 1 }}
                transition={{ duration: 1, delay: i * 0.2 }}
              >
                <Text
                  color={tab === item ? "#EAEBEB" : "#606262"}
                  borderBottom={tab === item ? "1px solid #EAEBEB" : ""}
                  fontSize={{ base: "13px", md: "14px" }}
                  p="12px 24px 14px"
                  fontWeight={500}
                  _hover={{ color: "#EAEBEB" }}
                  cursor="pointer"
                  onClick={() => handleTabClick(item)}
                >
                  {item}
                </Text>
              </motion.div>
            )
          )}
        </Flex>
      </Box>

      <Box textAlign="center" mt="32px">
        <Box
          color="#EAEBEB"
          fontWeight={700}
          fontSize={{ base: "", md: "24px" }}
          lineHeight={{ base: "", md: "32px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {tab}
          </motion.div>
        </Box>
        <Box
          mt="8px"
          color="#DCDDE0"
          fontSize={{ base: "", md: "16px" }}
          lineHeight={{ base: "", md: "24px" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Have questions or need support? We're here to help.
          </motion.div>
        </Box>

        <Flex flexDir="column" align="center">
          <Grid
            w={{ base: "100%", md: "832px" }}
            mt="21px"
            templateColumns={{ base: "", md: "repeat(2, 1fr)" }}
            alignContent="center"
            gap="24px"
          >
            <Layout
              label="Full Name"
              column="left"
              value={values.name}
              name="name"
              onChange={handleChange}
              placeholder="Enter your full name"
            />
            <Layout
              label="Company Name"
              column="right"
              value={values.companyName}
              name="companyName"
              onChange={handleChange}
              placeholder="Enter your company name"
            />
            <Layout
              label="Work Email"
              column="left"
              value={values.email}
              name="email"
              type="email"
              onChange={handleChange}
              placeholder="Enter your work email"
            />
            <Layout
              label="Phone Number"
              value={values.phoneNumber}
              column="right"
              name="phoneNumber"
              type="number"
              onChange={handleChange}
              placeholder="Enter your phone number"
            />
            <GridItem colSpan={{ base: 1, md: 2 }}>
              <Layout
                column="left"
                label="Mesage"
                value={values.message}
                textarea
                name="message"
                onChange={handleChange}
              />
            </GridItem>
          </Grid>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Button
              mt="30px"
              border="none"
              h={{ base: "", md: "58px" }}
              w={{ base: "", md: "193px" }}
              bg="linear-gradient(to right, #2563EB, #9333EA)"
              onClick={() => handleSubmit()}
              loading={isLoading}
              loadingText="Sending..."
              spinnerPlacement="end"
            >
              {tab.includes("Sales")
                ? "Contact Sales"
                : tab.includes("Part")
                  ? "Partner with us"
                  : "Contact Us"}
            </Button>
          </motion.div>
        </Flex>
      </Box>
    </Box>
  );
};

export default Touch;
