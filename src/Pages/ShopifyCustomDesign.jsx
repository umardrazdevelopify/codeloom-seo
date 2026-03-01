import React from "react";
import BannerContactForm from "../Components/BannerContactForm";
import { NavLink } from "react-router-dom";
import Slider from "react-slick";
import Faq from "../Components/Faq";
import LetDiscuss from "../Components/LetDiscuss";
import CategorySlider from "../Components/CategorySlider";
import Seo from "../Components/Seo";

// Import images
import shopifyExperts from "../assets/images/Shopify-experts.png";
import inDepthClientConsultation from "../assets/images/in-depth-client-consultation.png";
import industryTopShopifyPlusDevelopers from "../assets/images/industry-top-shopify-plus-developers.png";
import responsiveShopifyPlusStore from "../assets/images/responsive-shopify-plus-store.png";
import standardOptimizedCoding from "../assets/images/standard-optimized-coding.png";
import quickTimeLaunch from "../assets/images/quick-time-launch.png";
import conversation from "../assets/images/conversation.png";
import planing from "../assets/images/planing.png";
import webDesign1 from "../assets/images/web-design 1.png";
import test from "../assets/images/test.png";
import startup2 from "../assets/images/startup 2.png";
import approved from "../assets/images/approved.png";
import partTime from "../assets/images/part-time.png";
import hours24 from "../assets/images/24-hours.png";
import hired from "../assets/images/hired.png";
import image13 from "../assets/images/image 13.png";
const ShopifyCustomDesign = () => {
  const industriesData = [
    // Add your industry data here
    {
      name: "Fashion",
      imageSrc: image13,
      alt: "fashion",
    },
    {
      name: "Fashion",
      imageSrc: image13,
      alt: "fashion",
    },
    {
      name: "Fashion",
      imageSrc: image13,
      alt: "fashion",
    },
    {
      name: "Fashion",
      imageSrc: image13,
      alt: "fashion",
    },
    {
      name: "Fashion",
      imageSrc: image13,
      alt: "fashion",
    },
    {
      name: "Fashion",
      imageSrc: image13,
      alt: "fashion",
    },
    {
      name: "Fashion",
      imageSrc: image13,
      alt: "fashion",
    },
    {
      name: "Fashion",
      imageSrc: image13,
      alt: "fashion",
    },
    {
      name: "Fashion",
      imageSrc: image13,
      alt: "fashion",
    },
    {
      name: "Fashion",
      imageSrc: image13,
      alt: "fashion",
    },
    {
      name: "Fashion",
      imageSrc: image13,
      alt: "fashion",
    },
    // Add other industries similarly
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    arrows: false,
    autoplay: true, // Enable autoplay
    autoplaySpeed: 2000,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div>
      <Seo title="Shopify Custom Design & Setup | CodeLoom Nexus" description="Custom Shopify Plus store setup and design — CRO-optimized themes, custom features, and responsive designs to boost conversions. Expert Shopify Plus developers." canonicalUrl="https://codeloom-nexus.com/shopify-custom-design" />
      <section
        id="page_banner"
        class="page-main-banner homepage-banner section-spacing"
      >
        <div class="breadcrumb-container">
          <div class="container">
            <ul class="breadcrumb">
              <li>
                <NavLink to="/" class="medium-text">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/shopify-plus-store-development"
                  class="medium-text"
                >
                  Shopify Plus
                </NavLink>
              </li>
              <li>
                <span class="medium-text">
                  Shopify Plus Store Setup with Custom Design
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div class="container">
          <div class="row align-items-center">
            <div class="page-main-banner-colm col-lg-7 col-md-7">
              <div class="page-main-banner-content">
                <div class="page-main-banner-content-list">
                  <h1 class="title">
                    Shopify Plus Store Setup with Custom Design
                  </h1>
                  <div class="large-text content">
                    <p class="text">
                      Are you planning to hire Shopify Plus store setup with
                      custom design company to develop a CRO-optimized store
                      adorned with custom-built features?
                    </p>
                    <p class="text">
                      CodeLoom Nexus, as a dynamic Shopify Plus development
                      services company, immerses ourselves in client
                      consultation to identify the exact nature of the brand,
                      custom feature requirements, specific checkout
                      customization requirements, business goals, navigation
                      setup requirements, and more. We guarantee a Shopify Plus
                      store packed with advanced features that ensure a
                      custom-built user experience and a dollar business.
                    </p>
                  </div>
                </div>
              </div>
              <div class="page-main-banner-company-count d-flex">
                <div class="page-main-banner-company-count-list">
                  <span class="h1 count">200+</span>
                  <span class="text count-label">
                    Projects Empowered
                  </span>
                </div>
                <div class="page-main-banner-company-count-list">
                  <span class="h1 count">38+</span>
                  <span class="text count-label">Global Ventures Served</span>
                </div>
                <div class="page-main-banner-company-count-list">
                  <span class="h1 count">5+</span>
                  <span class="text count-label">Years of Expertise</span>
                </div>
              </div>
              <div class="page-main-banner-certified-icon">
               
                  <img
                    loading="lazy"
                    src={shopifyExperts}
                    alt="we certified icon"
                    width="275px"
                    height="60px"
                  />
                
              </div>
            </div>
            <BannerContactForm />
          </div>
        </div>
      </section>

      <section class="why-you-choose-us-section section-inner-spacing section-spacing">
        <div class="container">
          <div class="section-head-part">
            <h2 class="section-head-title">
              Reasons to Choose CodeLoom Nexus for Shopify Plus Store Setup
              with Premium Theme
            </h2>
            <p class="section-head-content">
              We have delivered exceptional Shopify Plus store setup with custom
              theme services for numerous clients who are well-versed with their
              niche requirements, scope of work, navigation setup, and Shopify
              market insights.{" "}
            </p>
          </div>

          <div class="row row-mb-minus justify-content-center">
            <div class="col-md-4 col-sm-6 col-spacing-bottom">
              <div class="why-you-choose-us-points">
                <div class="icon-main">
                  <img
                    loading="lazy"
                    class="icon"
                    src={inDepthClientConsultation}
                    width="70px"
                    height="70px"
                    alt="In-depth Client Consultation"
                  />
                </div>
                <h3 class="h6 title">In-depth Client Consultation</h3>
                <p class="medium-text text">
                  You can also reach out to us if you only have ideas for store
                  development and expected design layout. Our Shopify Plus
                  experts will suggest the best Shopify themes that mirror your
                  brand identity and boost customer engagement &amp;
                  scalability.
                </p>
              </div>
            </div>
            <div class="col-md-4 col-sm-6 col-spacing-bottom">
              <div class="why-you-choose-us-points">
                <div class="icon-main">
                  <img
                    loading="lazy"
                    class="icon"
                    src={industryTopShopifyPlusDevelopers}
                    width="70px"
                    height="70px"
                    alt="Industry Top Shopify Plus developers"
                  />
                </div>
                <h3 class="h6 title">Industry Top Shopify Plus developers</h3>
                <p class="medium-text text">
                  Our in-house team of Shopify Plus developers brings years of
                  extensive experience and has hands-on experience working with
                  enterprise-level global clients. We are committed to
                  addressing clients' issues and concerns on time.
                </p>
              </div>
            </div>
            <div class="col-md-4 col-sm-6 col-spacing-bottom">
              <div class="why-you-choose-us-points">
                <div class="icon-main">
                  <img
                    loading="lazy"
                    class="icon"
                    src={responsiveShopifyPlusStore}
                    width="70px"
                    height="70px"
                    alt="Fully Responsive Shopify Plus Store"
                  />
                </div>
                <h3 class="h6 title">Fully Responsive Shopify Plus Store</h3>
                <p class="medium-text text">
                  Our Shopify Plus developers specialize in setting up Shopify
                  Plus themes as per target audience behaviour and expectations.
                  We guarantee Shopify Plus websites that is fully responsive to
                  desktop and mobile.
                </p>
              </div>
            </div>
            <div class="col-md-4 col-sm-6 col-spacing-bottom">
              <div class="why-you-choose-us-points">
                <div class="icon-main">
                  <img
                    loading="lazy"
                    class="icon"
                    src={standardOptimizedCoding}
                    width="70px"
                    height="70px"
                    alt="Standard Optimized Coding"
                  />
                </div>
                <h3 class="h6 title">Standard Optimized Coding</h3>
                <p class="medium-text text">
                  Our Shopify Plus experts are trained to follow
                  industry-standard code optimization practices and Shopify
                  guidelines to ensure better readability, consistency, and page
                  loading speed and minimize chances of code break.
                </p>
              </div>
            </div>
            <div class="col-md-4 col-sm-6 col-spacing-bottom">
              <div class="why-you-choose-us-points">
                <div class="icon-main">
                  <img
                    loading="lazy"
                    class="icon"
                    src={quickTimeLaunch}
                    width="70px"
                    height="70px"
                    alt="Quick time to launch"
                  />
                </div>
                <h3 class="h6 title">Quick time to launch</h3>
                <p class="medium-text text">
                  Our dedicated Shopify Plus expert ensures uninterrupted,
                  efficient, and bug-free development to help clients reach the
                  market earlier, capture a wide audience and boost sales by
                  200%.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="workflow_section_two"
        class="workflow-section section-spacing"
      >
        <div class="container">
          <div class="section-head-part">
            <h2 class="section-head-title">
              Our Agile Development Workflow to Serve Your Convenience
            </h2>
            <p class="section-head-content">
              As a leading Shopify Plus store setup with premium theme company,
              our top Shopify Plus experts are committed to following an agile
              and effective development process. It ensures glitch-free,
              conversion-ready development quickly.
            </p>
          </div>

          <div class="workflow-step workflow-small">
            <div class="workflow-step-wrap row-mb-minus">
              <div class="workflow-single col-spacing-bottom">
                <div class="workflow-single-back">
                  <div class="image">
                    <img
                      loading="lazy"
                      class="icon"
                      src={conversation}
                      width="50px"
                      height="50px"
                      alt="Discuss Project Requirements"
                    />
                  </div>
                  <span class="workflow-count">01</span>
                  <h3 class="h6 title">Discuss Project Requirements</h3>
                  <ul class="small-text workflow-content">
                    <li>
                      Our Shopify Plus developers discuss with clients to
                      identify what are the exact project needs.
                    </li>
                  </ul>
                </div>
              </div>

              <div class="workflow-single col-spacing-bottom">
                <div class="workflow-single-back">
                  <div class="image">
                    <img
                      loading="lazy"
                      class="icon"
                      src={planing}
                      width="50px"
                      height="50px"
                      alt="Planning"
                    />
                  </div>
                  <span class="workflow-count">02</span>
                  <h3 class="h6 title">Planning</h3>
                  <ul class="small-text workflow-content">
                    <li>
                      After understanding clients' exact requirements, we
                      prepare strategic planning for an uninterrupted
                      development process. It helps us to provide the final
                      product that quickly exceeds clients' unique requirements.
                    </li>
                  </ul>
                </div>
              </div>

              <div class="workflow-single col-spacing-bottom">
                <div class="workflow-single-back">
                  <div class="image">
                    <img
                      loading="lazy"
                      class="icon"
                      src={webDesign1}
                      width="50px"
                      height="50px"
                      alt="Designing &amp; Development"
                    />
                  </div>
                  <span class="workflow-count">03</span>
                  <h3 class="h6 title">Designing &amp; Development</h3>
                  <ul class="small-text workflow-content">
                    <li>
                      Our Shopify Plus experts utilize ever-growing tools,
                      techniques, and extensive expertise to provide a flawless
                      user experience and Shopify Plus store with maximum
                      scalability.
                    </li>
                  </ul>
                </div>
              </div>

              <div class="workflow-single col-spacing-bottom">
                <div class="workflow-single-back">
                  <div class="image">
                    <img
                      loading="lazy"
                      class="icon"
                      src={test}
                      width="50px"
                      height="50px"
                      alt="QA Testing"
                    />
                  </div>
                  <span class="workflow-count">04</span>
                  <h3 class="h6 title">QA Testing</h3>
                  <ul class="small-text workflow-content">
                    <li>
                      Before releasing a final product for UAT, our QA
                      specialist ensures the quality of the website by
                      performing rigorous quality testing.
                    </li>
                  </ul>
                </div>
              </div>

              <div class="workflow-single col-spacing-bottom">
                <div class="workflow-single-back">
                  <div class="image">
                    <img
                      loading="lazy"
                      class="icon"
                      src={startup2}
                      width="50px"
                      height="50px"
                      alt="UAT &amp; Deploy"
                    />
                  </div>
                  <span class="workflow-count">05</span>
                  <h3 class="h6 title">UAT &amp; Deploy</h3>
                  <ul class="small-text workflow-content">
                    <li>
                      After successful QA testing, we go for UAT to validate
                      end-to-end functionality from the client. After getting
                      approval from the end-user, the Shopify store is ready to
                      deploy.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="big-empire-banner" class="big-empire-banner section-spacing">
        <div class="container">
          <div class="big-empire-banner-main">
            <div
              class="big-empire-banner-left"
              style={{ width: "100%", textAlign: "center" }}
            >
              <h3 class="big-empire-banner-title">
                We are all set to setup your <span>Shopify Plus store!</span>
              </h3>
              <p class="big-empire-banner-sub-desc">
                Let's get started building your million-dollar online business!
              </p>
              <NavLink to="/contact-us">
                <div class="button white-button">Click to Reach Us</div>
              </NavLink>
            </div>
          </div>
        </div>
      </section>
      <CategorySlider />

      <section id="prices-section" class="price-section section-spacing">
        <div class="section-head-part">
          <h2 class="section-head-title">Convenient Hiring Plans</h2>
        </div>
        <div class="container">
          <div class="row row-mb-minus">
            <div class="col-xl-3 col-lg-6 col-md-6 col-sm-6 col-spacing-bottom">
              <div class="price-box">
                <h3 class="h5 price-box-heading">Round-the-Clock</h3>
                <div class="price-content-main">
                  <div class="price-icon">
                    <img
                      loading="lazy"
                      src={approved}
                      width="45px"
                      height="45px"
                      alt="Round the Clock"
                    />
                  </div>
                  <div class="price-time-main">
                    <h4 class="h5 price-time-title">Time Duration</h4>
                    <p class="price-time-desc">1 Month (160 hrs)</p>
                  </div>
                  <div class="price-time-main">
                    <h4 class="h5 price-time-title">Billing</h4>
                    <p class="price-time-desc">Monthly</p>
                  </div>
                  <div class="price-time-main">
                    <h4 class="h5 price-time-title">Communication</h4>
                    
                  </div>
                </div>
              </div>
            </div>
            <div class="col-xl-3 col-lg-6 col-md-6 col-sm-6 col-spacing-bottom">
              <div class="price-box">
                <h3 class="h5 price-box-heading">Part-Time</h3>
                <div class="price-content-main">
                  <div class="price-icon">
                    <img
                      loading="lazy"
                      src={partTime}
                      width="45px"
                      height="45px"
                      alt="Part Time"
                    />
                  </div>
                  <div class="price-time-main">
                    <h4 class="h5 price-time-title">Time Duration</h4>
                    <p class="price-time-desc">4 hrs/Day</p>
                  </div>
                  <div class="price-time-main">
                    <h4 class="h5 price-time-title">Billing</h4>
                    <p class="price-time-desc">Weekly</p>
                  </div>
                  <div class="price-time-main">
                    <h4 class="h5 price-time-title">Communication</h4>
                    
                  </div>
                </div>
              </div>
            </div>
            <div class="col-xl-3 col-lg-6 col-md-6 col-sm-6 col-spacing-bottom">
              <div class="price-box">
                <h3 class="h5 price-box-heading">Hourly</h3>
                <div class="price-content-main">
                  <div class="price-icon">
                    <img
                      loading="lazy"
                      src={hours24}
                      width="45px"
                      height="45px"
                      alt="Hourly"
                    />
                  </div>
                  <div class="price-time-main">
                    <h4 class="h5 price-time-title">Time Duration</h4>
                    <p class="price-time-desc">Hourly</p>
                  </div>
                  <div class="price-time-main">
                    <h4 class="h5 price-time-title">Billing</h4>
                    <p class="price-time-desc">Hourly/Weekly</p>
                  </div>
                  <div class="price-time-main">
                    <h4 class="h5 price-time-title">Communication</h4>
                    
                  </div>
                </div>
              </div>
            </div>
            <div class="col-xl-3 col-lg-6 col-md-6 col-sm-6 col-spacing-bottom">
              <div class="price-box">
                <h3 class="h5 price-box-heading">Project Based</h3>
                <div class="price-content-main">
                  <div class="price-icon">
                    <img
                      loading="lazy"
                      src={hired}
                      width="45px"
                      height="45px"
                      alt="Project Based"
                    />
                  </div>
                  <div class="price-time-main">
                    <h4 class="h5 price-time-title">Time Duration</h4>
                    <p class="price-time-desc">Depend on the Project</p>
                  </div>
                  <div class="price-time-main">
                    <h4 class="h5 price-time-title">Billing</h4>
                    <p class="price-time-desc">Milestone Based</p>
                  </div>
                  <div class="price-time-main">
                    <h4 class="h5 price-time-title">Communication</h4>
                    
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="company_info_number"
        class="company-info-number section-spacing"
      >
        <div class="container">
          <div class="section-head-part">
            <h3 class="title h5">Numbers Speaks Everything</h3>
          </div>
          <div class="row">
            <div class="col-md-3 company-info-list-main">
              <div class="company-info-list">
                <span class="number h1">200 +</span>
                <span class="company-info-label large-text">
                  Projects Empowered
                </span>
              </div>
            </div>
            <div class="col-md-3 company-info-list-main">
              <div class="company-info-list">
                <span class="number h1">38 +</span>
                <span class="company-info-label large-text">
                  Global Ventures Served
                </span>
              </div>
            </div>
            <div class="col-md-3 company-info-list-main">
              <div class="company-info-list">
                <span class="number h1">5 +</span>
                <span class="company-info-label large-text">
                  Years of Expertise
                </span>
              </div>
            </div>
            <div class="col-md-3 company-info-list-main">
              <div class="company-info-list">
                <span class="number h1">70 +</span>
                <span class="company-info-label large-text">
                  Best Tech-sassy Professionals
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Faq />
      <LetDiscuss />
    </div>
  );
};

export default ShopifyCustomDesign;
