import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Script from "next/script"; // ✅ use this in App Router

export const metadata: Metadata = {
  title: "Alliance Pay | Secure Global Payments for Africa and Beyond",
  description:
    "Alliance Pay is a borderless digital payment platform empowering businesses and individuals to send, receive, and manage money securely across Africa and globally.",
  keywords: [
    "Alliance Pay",
    "payment gateway Africa",
    "global payments platform",
    "cross-border payments",
    "digital wallet Africa",
    "send money internationally",
    "online payment solution",
  ],
  openGraph: {
    title: "Alliance Pay | Secure Global Payments for Africa and Beyond",
    description:
      "Empowering seamless global payments across Africa and beyond. Send, receive, and manage money effortlessly with Alliance Pay.",
    url: "https://alliancepay.io",
    siteName: "Alliance Pay",
    images: [
      {
        url: "https://dvpqo0ejxdi7v.cloudfront.net/menuimg.webp",
        width: 1200,
        height: 630,
        alt: "Alliance Pay - Global Payment Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alliance Pay | Seamless Global Payments",
    description:
      "Simplify your cross-border payments with Alliance Pay — trusted by individuals and businesses across Africa.",
    images: ["https://dvpqo0ejxdi7v.cloudfront.net/menuimg.webp"],
    creator: "@alliancepay",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["WebSite", "Organization"],
  name: "Alliance Pay",
  url: "https://alliancepay.io",
  description:
    "Alliance Pay enables businesses and individuals to send, receive, and manage money securely across Africa and globally.",
  logo: {
    "@type": "ImageObject",
    url: "https://dvpqo0ejxdi7v.cloudfront.net/menuimg.webp",
  },
  sameAs: [
    "https://twitter.com/alliancepay",
    "https://linkedin.com/company/alliancepay",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "Customer Support",
      email: "support@alliancepay.io",
      availableLanguage: "English",
    },
  ],
};

const page = () => {
  return (
    <>
      <Script
        id="structured-data"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Home />
    </>
  );
};

export default page;
