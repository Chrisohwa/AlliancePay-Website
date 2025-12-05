import React from "react";
import Contact from "./components";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AlliancePay Developers | Build with Confidence",
  description:
    "Integrate payments seamlessly with AlliancePay's APIs, SDKs, and developer tools. Build, test, and launch in minutes with our comprehensive documentation and sandbox environment.",
  keywords:
    "AlliancePay, developer tools, API, SDK, payments, fintech, Africa, sandbox, payment integration, REST API, fintech developers",
  openGraph: {
    title: "AlliancePay Developers | Build with Confidence",
    description:
      "Everything you need to build payment integrations — clean APIs, SDKs, and sandbox testing tools from AlliancePay.",
    url: "https://alliancepay.africa/developers",
    siteName: "AlliancePay",
    images: [
      {
        url: "https://dvpqo0ejxdi7v.cloudfront.net/img72opt.webp",
        width: 1200,
        height: 630,
        alt: "AlliancePay Developer Contact",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlliancePay Developers | Build with Confidence",
    description:
      "Integrate payments in minutes using AlliancePay's developer tools, SDKs, and API documentation.",
    images: ["https://dvpqo0ejxdi7v.cloudfront.net/img72opt.webp"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["WebPage", "SoftwareApplication"],
  name: "AlliancePay Developer Portal",
  url: "https://alliancepay.africa/developers",
  description:
    "Access AlliancePay's developer tools, APIs, and SDKs to build seamless global payment integrations across Africa.",
  applicationCategory: "FinTech API Platform",
  operatingSystem: "All",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "Free access to sandbox and developer APIs.",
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
      "https://www.instagram.com/alliancepayhq",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Developer Support",
      email: "support@alliancepay.africa",
      availableLanguage: ["English"],
    },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://alliancepay.africa/developers",
  },
};

const page = () => {
  return (
    <>
      {/* Inject structured data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Contact />
    </>
  );
};

export default page;
