import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "AlliancePay Solutions | Seamless Payment Infrastructure for Africa & Beyond",
  description:
    "Discover AlliancePay's innovative payment solutions — from APIs and hosted checkouts to custom integrations that empower your business to accept payments securely across Africa and globally.",
  keywords: [
    "AlliancePay",
    "payment solutions Africa",
    "fintech infrastructure",
    "payment gateway",
    "API integration",
    "cross-border payments",
    "checkout SDK",
    "developer tools",
    "global payments",
  ],
  openGraph: {
    title:
      "AlliancePay Solutions | Seamless Payment Infrastructure for Africa & Beyond",
    description:
      "Flexible, developer-friendly, and secure payment solutions for modern businesses. Build on AlliancePay's reliable infrastructure today.",
    url: "https://alliancepay.africa/solutions",
    siteName: "AlliancePay",
    images: [
      {
        url: "https://dvpqo0ejxdi7v.cloudfront.net/img80.png",
        width: 1200,
        height: 630,
        alt: "AlliancePay Payment Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlliancePay Solutions | Seamless Payment Infrastructure",
    description:
      "Explore APIs, hosted checkout, and flexible integrations to grow your business with AlliancePay.",
    images: ["https://dvpqo0ejxdi7v.cloudfront.net/img80.png"],
  },
};

const page = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["WebPage", "Product"],
    name: "AlliancePay Solutions",
    url: "https://alliancepay.africa/solutions",
    description:
      "AlliancePay provides secure, scalable, and easy-to-integrate payment solutions that empower businesses to accept payments across Africa and beyond.",
    image: "https://dvpqo0ejxdi7v.cloudfront.net/img80.png",
    publisher: {
      "@type": "Organization",
      name: "AlliancePay",
      url: "https://alliancepay.africa",
      logo: {
        "@type": "ImageObject",
        url: "https://dvpqo0ejxdi7v.cloudfront.net/menuimg.webp",
      },
    },
    potentialAction: {
      "@type": "Action",
      name: "Get Started",
      target: ["https://merchant.alliancepay.cloud/signup"],
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://alliancepay.africa/solutions",
    },
  };

  return (
    <>
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Home />
    </>
  );
};

export default page;
