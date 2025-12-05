import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Head from "next/head";

export const metadata: Metadata = {
  title: "AlliancePay Partners | Connect, Collaborate, Conquer",
  description:
    "Join the AlliancePay partner ecosystem — connect, collaborate, and build the future of payments in Africa through strategic alliances.",
  keywords:
    "AlliancePay, partners, fintech, Africa, collaboration, ecosystem, payments, API, fintech partners",
  openGraph: {
    title: "AlliancePay Partners | Connect, Collaborate, Conquer",
    description:
      "Join our thriving ecosystem of partners shaping the future of payments in Africa.",
    url: "https://alliancepay.africa/partners",
    siteName: "AlliancePay",
    images: [
      {
        url: "https://dvpqo0ejxdi7v.cloudfront.net/img74opt.webp",
        width: 1200,
        height: 630,
        alt: "AlliancePay Partner Network",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlliancePay Partners | Connect, Collaborate, Conquer",
    description:
      "Join our ecosystem of innovators and shape the future of payments in Africa.",
    images: ["https://dvpqo0ejxdi7v.cloudfront.net/img74opt.webp"],
  },
};

const page = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["WebPage", "Organization"],
    name: "AlliancePay Partner Program",
    url: "https://alliancepay.africa/partners",
    description:
      "AlliancePay's Partner Ecosystem empowers fintechs, developers, and businesses to connect, collaborate, and expand digital payment access across Africa.",
    image: "https://dvpqo0ejxdi7v.cloudfront.net/img74opt.webp",
    brand: {
      "@type": "Brand",
      name: "AlliancePay",
      url: "https://alliancepay.africa",
      logo: "https://dvpqo0ejxdi7v.cloudfront.net/menuimg.webp",
    },
    publisher: {
      "@type": "Organization",
      name: "AlliancePay",
      url: "https://alliancepay.africa",
      logo: {
        "@type": "ImageObject",
        url: "https://dvpqo0ejxdi7v.cloudfront.net/menuimg.webp",
      },
      sameAs: [
        "https://twitter.com/alliancepay",
        "https://linkedin.com/company/alliancepay",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Business Inquiries",
        email: "mailto:partners@alliancepay.africa",
        areaServed: {
          "@type": "Place",
          name: "Africa",
        },
        availableLanguage: "English",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://alliancepay.africa/partners",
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
