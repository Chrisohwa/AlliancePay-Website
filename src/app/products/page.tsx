import React from "react";
import Index from "./components";
import { Metadata } from "next";
import Head from "next/head";

export const metadata: Metadata = {
  title: "AlliancePay Bank Transfers | Fast, Secure & 24/7 Payments",
  description:
    "Accept instant bank transfers with AlliancePay. Get paid directly from customers' bank accounts — no cards, no delays. Funds settle instantly into your business account.",
  keywords: [
    "AlliancePay bank transfer",
    "instant payments",
    "secure business payments",
    "Nigeria fintech",
    "African payment gateway",
    "bank transfer API",
    "online payments Africa",
    "cross-border payments",
  ],
  openGraph: {
    title: "AlliancePay Bank Transfers | Fast, Secure & 24/7 Payments",
    description:
      "Simplify your payments with AlliancePay Bank Transfers — secure, instant, and always available.",
    url: "https://alliancepay.africa/bank-transfer",
    siteName: "AlliancePay",
    images: [
      {
        url: "https://dvpqo0ejxdi7v.cloudfront.net/img70opt.webp",
        width: 1200,
        height: 630,
        alt: "AlliancePay Bank Transfers - 24/7 Secure Payments",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlliancePay Bank Transfers | Fast, Secure & 24/7 Payments",
    description:
      "Accept instant payments via bank transfer — funds settle directly into your account with no delay.",
    images: ["https://dvpqo0ejxdi7v.cloudfront.net/img70opt.webp"],
  },
};

const page = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["WebPage", "Product"],
    name: "AlliancePay Bank Transfers",
    url: "https://alliancepay.africa/bank-transfer",
    image: "https://dvpqo0ejxdi7v.cloudfront.net/img70opt.webp",
    description:
      "AlliancePay Bank Transfers let you receive instant payments directly from customers’ bank accounts with secure, 24/7 settlement.",
    brand: {
      "@type": "Organization",
      name: "AlliancePay",
      url: "https://alliancepay.africa",
      logo: "https://dvpqo0ejxdi7v.cloudfront.net/menuimg.webp",
    },
    offers: {
      "@type": "Offer",
      url: "https://alliancepay.africa/bank-transfer",
      price: "0",
      priceCurrency: "USD",
      category: "Financial Services",
      availability: "https://schema.org/InStock",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://alliancepay.africa/bank-transfer",
    },
  };

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      <Index />
    </>
  );
};

export default page;
