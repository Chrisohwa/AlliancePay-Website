import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Head from "next/head";

export const metadata: Metadata = {
  title: "About Alliance Pay | Empowering African Businesses",
  description:
    "Learn how Alliance Pay is revolutionizing financial access across Africa. Discover our mission, values, impact goals, and commitment to empowering businesses with secure, innovative, and inclusive payment solutions.",
  keywords: [
    "Alliance Pay",
    "About Alliance Pay",
    "African payments",
    "business finance Africa",
    "payment solutions Africa",
    "fintech Nigeria",
    "cross-border payments",
    "digital payments Africa",
    "financial inclusion",
  ],
  openGraph: {
    title: "About Alliance Pay | Empowering African Businesses",
    description:
      "Alliance Pay is a trusted partner for secure and convenient payment solutions across Africa. Learn about our mission, values, and impact.",
    url: "https://alliancepay.africa/about",
    siteName: "Alliance Pay",
    images: [
      {
        url: "https://dvpqo0ejxdi7v.cloudfront.net/img74opt.webp",
        width: 1200,
        height: 630,
        alt: "Alliance Pay - Empowering African Businesses",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Alliance Pay | Empowering African Businesses",
    description:
      "We're building Africa's most trusted and innovative payment network — learn how Alliance Pay empowers businesses and individuals.",
    images: ["https://dvpqo0ejxdi7v.cloudfront.net/img74opt.webp"],
  },
};

const page = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["Organization", "WebPage"],
    name: "Alliance Pay",
    url: "https://alliancepay.africa/about",
    logo: "https://dvpqo0ejxdi7v.cloudfront.net/menuimg.webp",
    description:
      "Alliance Pay is a borderless digital payment platform enabling African businesses and individuals to send, receive, and manage money globally with security and innovation.",
    foundingDate: "2020",
    founder: {
      "@type": "Person",
      name: "Alliance Pay Team",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "Customer Support",
        email: "mailto:support@alliancepay.africa",
        availableLanguage: ["English"],
        areaServed: "Africa",
      },
      {
        "@type": "ContactPoint",
        contactType: "Business Partnerships",
        email: "mailto:partners@alliancepay.africa",
        availableLanguage: ["English"],
        areaServed: "Africa",
      },
    ],
    sameAs: [
      "https://twitter.com/alliancepay",
      "https://linkedin.com/company/alliancepay",
      "https://facebook.com/alliancepay",
      "https://instagram.com/alliancepay",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressCountry: "Nigeria",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://alliancepay.africa/about",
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
      <Home />
    </>
  );
};

export default page;
