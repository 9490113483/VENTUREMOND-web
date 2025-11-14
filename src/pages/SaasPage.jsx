import React from "react";
import SaaSHero from "../components/Saas/SaaSHero";
import  AboutSaaS from "../components/Saas/AboutSaaS";
import FeaturedProduct from "../components/Saas/FeaturedProduct";
import ProductSuite from "../components/Saas/ProductSuite";
import SaaSBuildProcess from "../components/Saas/SaaSBuildProcess";
import SaaSWhy from "../components/Saas/SaaSWhy";

function SaasPage() {
  return (
    <div className="saas-page">
      <SaaSHero />
      <AboutSaaS />
      <FeaturedProduct />
      <ProductSuite />
      <SaaSBuildProcess />
      <SaaSWhy />
    </div>
  );
}

export default SaasPage;
