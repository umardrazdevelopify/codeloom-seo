import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import cnWhiteLogo from "../assets/logo/nav-logo.png";


// Import images
import navigationBackIcon from "../assets/images/navigation-back-icon-arrow.png";
const Navbar = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState(null);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCalendlyOpen, setCalendlyOpen] = useState(false);

  const handleMenuClick = (menuName) => {
    // Toggle the active state for the clicked menu
    setActiveMenu((prevActiveMenu) =>
      prevActiveMenu === menuName ? null : menuName,
    );
  };

  const handleLinkClick = (path) => {
    navigate(path);
    // Scroll to the top of the page
    window.scrollTo(0, 0);
  };

  const openCalendly = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setCalendlyOpen(true);
  };

  const closeCalendly = () => {
    setCalendlyOpen(false);
  };

  // Close on Escape key
  useEffect(() => {
    const onKey = (ev) => {
      if (ev.key === "Escape") setCalendlyOpen(false);
    };
    if (isCalendlyOpen) {
      document.addEventListener("keydown", onKey);
    }
    return () => document.removeEventListener("keydown", onKey);
  }, [isCalendlyOpen]);

  // Lock body scroll while calendly modal is open and preserve scroll position
  useEffect(() => {
    if (isCalendlyOpen) {
      const scrollY = window.scrollY || window.pageYOffset;
      // Lock scrolling by fixing body and preserving scroll position
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.dataset.scrollY = String(scrollY);
    } else {
      // Restore
      const stored = document.body.dataset.scrollY;
      if (stored) {
        const scrollY = parseInt(stored, 10) || 0;
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        delete document.body.dataset.scrollY;
        window.scrollTo(0, scrollY);
      } else {
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
      }
    }

    // Cleanup on unmount
    return () => {
      const stored = document.body.dataset.scrollY;
      if (stored) {
        const scrollY = parseInt(stored, 10) || 0;
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        delete document.body.dataset.scrollY;
        window.scrollTo(0, scrollY);
      } else {
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
      }
    };
  }, [isCalendlyOpen]);

  return (
    <>
      <header className="header">


        <div className="header-main">
          <div className="container py-3">
            <div className="header-inner d-flex align-items-center justify-content-between justify-content-md-center">
              <span className="">
                <NavLink
                  to="/"
                  onClick={() => {
                    handleLinkClick("/");
                    setMobileMenuOpen();
                  }}
                >
                  <img
                    src={cnWhiteLogo}
                    alt="logo"
                    width="180"
                    style={{ width: "100px", maxWidth: "60%" }}
                    height="30"
                    className="company-logo"
                    loading="lazy"
                  />
                </NavLink>
              </span>
              <div className="header-navigation">
                <div className="navigation-overlay"></div>
                <div
                  className={`header-navigation-inner ${isMobileMenuOpen ? "active-sidebar-navigation" : ""}`}
                >
                  <div className="mobile-sidbar-head mobile-show-icon">
                    <div
                      className="navigation-close-icon"
                      onClick={() => setMobileMenuOpen(false)}
                    ></div>
                  </div>
                  <ul className="navigation-list parent-navigation d-flex">
                    <li
                      onClick={() => {
                        handleLinkClick("/");
                        setMobileMenuOpen();
                      }}
                    >
                      <NavLink to="/" className="navigation-link">
                        Home
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        onClick={() => {
                          handleLinkClick("/services");
                          setMobileMenuOpen();
                        }}
                        to="/services"
                        className="navigation-link"
                      >
                        Services
                      </NavLink>
                      <span
                        className="navigation-dropdown-icon-part"
                        onClick={() => handleMenuClick("services")}
                      ></span>
                      <div
                        className={`dropdown-menu mega-menu ${activeMenu === "services" ? "active-menu" : ""}`}
                      >
                        <div className="mobile-sidbar-head mobile-show-icon">
                          <div
                            className="navigation-back"
                            onClick={() => setActiveMenu()}
                          >
                            <img
                              loading="lazy"
                              className="navigation-back-icon"
                              src={navigationBackIcon}
                              alt="menu back arrow"
                              width="20"
                              height="20"
                            />
                          </div>
                          <span className="previous-navigation-name">
                            Services
                          </span>
                          <div
                            className="navigation-close-icon"
                            onClick={() => setActiveMenu()}
                          ></div>
                        </div>
                        <div className="megamenu-container mobile-navigation-scroll">
                          <div className="row justify-content-center">
                            {/* Column 1: Shopify Services */}
                            <div className="col-xl-4">
                              <ul className="navigation-list child-menu">
                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/shopify-store-setup");
                                      setMobileMenuOpen();
                                    }}
                                    to="/shopify-store-setup"
                                    className="navigation-link"
                                  >
                                    Shopify Store Development
                                  </NavLink>
                                </li>

                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/shopify-marketplace");
                                      setMobileMenuOpen();
                                    }}
                                    to="/shopify-marketplace"
                                    className="navigation-link"
                                  >
                                    Shopify Marketplace
                                  </NavLink>
                                </li>

                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/shopify-integration");
                                      setMobileMenuOpen();
                                    }}
                                    to="/shopify-integration"
                                    className="navigation-link"
                                  >
                                    Shopify Integrations
                                  </NavLink>
                                </li>

                                <li>
                                  <NavLink
                                    to="/shopify-app-development"
                                    className="navigation-link"
                                  >
                                    Shopify App Development
                                  </NavLink>
                                </li>

                                <li>
                                  <NavLink
                                    to="/shopify-mobile-app-development"
                                    className="navigation-link"
                                  >
                                    Shopify Mobile App Development
                                  </NavLink>
                                </li>

                                <li>
                                  <p className="navigation-link">
                                    Digital Marketing
                                  </p>
                                </li>
                              </ul>
                            </div>

                            {/* Column 2: Web Development Services */}
                            <div className="col-xl-4">
                              <ul className="navigation-list child-menu">
                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/framer-development");
                                      setMobileMenuOpen();
                                    }}
                                    to="/framer-development"
                                    className="navigation-link"
                                  >
                                    Framer Development
                                  </NavLink>
                                </li>

                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/webflow-development");
                                      setMobileMenuOpen();
                                    }}
                                    to="/webflow-development"
                                    className="navigation-link"
                                  >
                                    Webflow Development
                                  </NavLink>
                                </li>

                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/react-development");
                                      setMobileMenuOpen();
                                    }}
                                    to="/react-development"
                                    className="navigation-link"
                                  >
                                    React Development
                                  </NavLink>
                                </li>

                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/nextjs-development");
                                      setMobileMenuOpen();
                                    }}
                                    to="/nextjs-development"
                                    className="navigation-link"
                                  >
                                    Next.js Development
                                  </NavLink>
                                </li>

                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/wordpress-development");
                                      setMobileMenuOpen();
                                    }}
                                    to="/wordpress-development"
                                    className="navigation-link"
                                  >
                                    WordPress Development
                                  </NavLink>
                                </li>

                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/custom-web-development");
                                      setMobileMenuOpen();
                                    }}
                                    to="/custom-web-development"
                                    className="navigation-link"
                                  >
                                    Custom Web Development
                                  </NavLink>
                                </li>
                              </ul>
                            </div>

                            {/* Column 3: Graphic Design Services */}
                            <div className="col-xl-4 lastchild">
                              <ul className="navigation-list child-menu">
                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/logo-design");
                                      setMobileMenuOpen();
                                    }}
                                    to="/logo-design"
                                    className="navigation-link"
                                  >
                                    Logo Design
                                  </NavLink>
                                </li>

                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/brand-identity-design");
                                      setMobileMenuOpen();
                                    }}
                                    to="/brand-identity-design"
                                    className="navigation-link"
                                  >
                                    Brand Identity Design
                                  </NavLink>
                                </li>

                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/ui-ux-design");
                                      setMobileMenuOpen();
                                    }}
                                    to="/ui-ux-design"
                                    className="navigation-link"
                                  >
                                    UI/UX Design
                                  </NavLink>
                                </li>

                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/web-design");
                                      setMobileMenuOpen();
                                    }}
                                    to="/web-design"
                                    className="navigation-link"
                                  >
                                    Web Design
                                  </NavLink>
                                </li>

                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick("/social-media-marketing");
                                      setMobileMenuOpen();
                                    }}
                                    to="/social-media-marketing"
                                    className="navigation-link"
                                  >
                                    Social Media Marketing
                                  </NavLink>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                    {/* <li>
                      <NavLink to="#" className="navigation-link">
                        Categories
                      </NavLink>
                      <span
                        className="navigation-dropdown-icon-part"
                        onClick={() => handleMenuClick("categories")}
                      ></span>
                      <div
                        className={`dropdown-menu mega-menu ${activeMenu === "categories" ? "active-menu" : ""}`}
                      >
                        <div className="mobile-sidbar-head mobile-show-icon">
                          <div
                            className="navigation-back"
                            onClick={() => setActiveMenu()}
                          >
                            <img
                              loading="lazy"
                              className="navigation-back-icon"
                              src={navigationBackIcon}
                              alt="menu back arrow"
                              width="20"
                              height="20"
                            />
                          </div>
                          <span className="previous-navigation-name">
                            Categories
                          </span>
                          <div
                            className="navigation-close-icon"
                            onClick={() => setActiveMenu()}
                          ></div>
                        </div>
                        <div className="megamenu-container mobile-navigation-scroll">
                          <div className="row justify-content-center">
                            <div className="col-xl-4">
                              <ul className="navigation-list child-menu">
                                <li>
                                  <NavLink
                                    onClick={() => {
                                      handleLinkClick(
                                        "/jewelry-e-commerce-website-development",
                                      );
                                      setMobileMenuOpen();
                                    }}
                                    to="/jewelry-e-commerce-website-development"
                                    className="navigation-link"
                                  >
                                    Jewlery Website Development
                                  </NavLink>
                                  <span className="navigation-dropdown-icon-part mobile-show-icon"></span>
                                  <div className="dropdown-menu">
                                    <div className="mobile-sidbar-head mobile-show-icon">
                                      <div className="navigation-back">
                                        <img
                                          loading="lazy"
                                          className="navigation-back-icon"
                                          src={navigationBackIcon}
                                          alt="menu back arrow"
                                          width="20"
                                          height="20"
                                        />
                                      </div>
                                      <span className="previous-navigation-name">
                                        Shopify Store Development
                                      </span>
                                      <div
                                        className="navigation-close-icon"
                                        onClick={() => setMobileMenuOpen(false)}
                                      ></div>
                                    </div>
                                  </div>
                                </li>

                                <li>
                                  <NavLink
                                    to="/fashion-apparel-store-development"
                                    className="navigation-link"
                                  >
                                    Fashion & Apparel
                                  </NavLink>
                                  <span className="navigation-dropdown-icon-part mobile-show-icon"></span>
                                  <div className="dropdown-menu">
                                    <div className="mobile-sidbar-head mobile-show-icon">
                                      <div className="navigation-back">
                                        <img
                                          loading="lazy"
                                          className="navigation-back-icon"
                                          src={navigationBackIcon}
                                          alt="menu back arrow"
                                          width="20"
                                          height="20"
                                        />
                                      </div>
                                      <span className="previous-navigation-name">
                                        Shopify Marketplace
                                      </span>
                                      <div className="navigation-close-icon"></div>
                                    </div>
                                  </div>
                                </li>

                                <li>
                                  <NavLink
                                    to="/fragrance-perfume-website-development"
                                    className="navigation-link"
                                  >
                                    Fragrance & Perfume
                                  </NavLink>
                                  <span className="navigation-dropdown-icon-part mobile-show-icon"></span>
                                  <div className="dropdown-menu">
                                    <div className="mobile-sidbar-head mobile-show-icon">
                                      <div className="navigation-back">
                                        <img
                                          loading="lazy"
                                          className="navigation-back-icon"
                                          src={navigationBackIcon}
                                          alt="menu back arrow"
                                          width="20"
                                          height="20"
                                        />
                                      </div>
                                      <span className="previous-navigation-name">
                                        Shopify Integrations
                                      </span>
                                      <div className="navigation-close-icon"></div>
                                    </div>
                                  </div>
                                </li>
                              </ul>
                            </div>

                            <div className="col-xl-4">
                              <ul className="navigation-list child-menu">
                                <li>
                                  <NavLink
                                    to="/electronics-website-development-company"
                                    className="navigation-link"
                                  >
                                    Electronics Store
                                  </NavLink>
                                  <span className="navigation-dropdown-icon-part mobile-show-icon"></span>
                                  <div className="dropdown-menu">
                                    <div className="mobile-sidbar-head mobile-show-icon">
                                      <div className="navigation-back">
                                        <img
                                          loading="lazy"
                                          className="navigation-back-icon"
                                          src={navigationBackIcon}
                                          alt="menu back arrow"
                                          width="20"
                                          height="20"
                                        />
                                      </div>
                                      <span className="previous-navigation-name">
                                        Shopify App Development
                                      </span>
                                      <div className="navigation-close-icon"></div>
                                    </div>
                                  </div>
                                </li>

                                <li>
                                  <NavLink
                                    to="/furniture-home-decor-website-development"
                                    className="navigation-link"
                                  >
                                    Furniture & Home Decor
                                  </NavLink>
                                  <span className="navigation-dropdown-icon-part mobile-show-icon"></span>
                                  <div className="dropdown-menu">
                                    <div className="mobile-sidbar-head mobile-show-icon">
                                      <div className="navigation-back">
                                        <img
                                          loading="lazy"
                                          className="navigation-back-icon"
                                          src={navigationBackIcon}
                                          alt="menu back arrow"
                                          width="20"
                                          height="20"
                                        />
                                      </div>
                                      <span className="previous-navigation-name">
                                        Shopify Mobile App Development
                                      </span>
                                      <div className="navigation-close-icon"></div>
                                    </div>
                                  </div>
                                </li>
                                <li>
                                  <NavLink
                                    to="/health-and-wellness-website-development"
                                    className="navigation-link"
                                  >
                                    Health & Fitness
                                  </NavLink>
                                  <span className="navigation-dropdown-icon-part mobile-show-icon"></span>
                                  <div className="dropdown-menu">
                                    <div className="mobile-sidbar-head mobile-show-icon">
                                      <div className="navigation-back">
                                        <img
                                          loading="lazy"
                                          className="navigation-back-icon"
                                          src={navigationBackIcon}
                                          alt="menu back arrow"
                                          width="20"
                                          height="20"
                                        />
                                      </div>
                                      <span className="previous-navigation-name">
                                        Shopify Mobile App Development
                                      </span>
                                      <div className="navigation-close-icon"></div>
                                    </div>
                                  </div>
                                </li>
                              </ul>
                            </div>

                            <div className="col-xl-4">
                              <ul className="navigation-list child-menu">
                                <li>
                                  <Link
                                    to="/beauty-wellness-store-development"
                                    className="navigation-link"
                                  >
                                    Beauty & Wellness
                                  </Link>
                                  <span className="navigation-dropdown-icon-part mobile-show-icon"></span>
                                  <div className="dropdown-menu">
                                    <div className="mobile-sidbar-head mobile-show-icon">
                                      <div className="navigation-back">
                                        <img
                                          loading="lazy"
                                          className="navigation-back-icon"
                                          src={navigationBackIcon}
                                          alt="menu back arrow"
                                          width="20"
                                          height="20"
                                        />
                                      </div>
                                      <span className="previous-navigation-name">
                                        Digital Marketing
                                      </span>
                                      <div className="navigation-close-icon"></div>
                                    </div>
                                  </div>
                                </li>

                                <li>
                                  <Link
                                    to="/food-and-beverage-website-development"
                                    className="navigation-link"
                                  >
                                    Food & Beverage
                                  </Link>
                                  <span className="navigation-dropdown-icon-part mobile-show-icon"></span>
                                  <div className="dropdown-menu">
                                    <div className="mobile-sidbar-head mobile-show-icon">
                                      <div className="navigation-back">
                                        <img
                                          loading="lazy"
                                          className="navigation-back-icon"
                                          src={navigationBackIcon}
                                          alt="menu back arrow"
                                          width="20"
                                          height="20"
                                        />
                                      </div>
                                      <span className="previous-navigation-name">
                                        Digital Marketing
                                      </span>
                                      <div className="navigation-close-icon"></div>
                                    </div>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li> */}
                    <li>
                      <NavLink
                        onClick={() => {
                          handleLinkClick("/shopify-plus-store-development");
                          setMobileMenuOpen();
                        }}
                        to="/shopify-plus-store-development"
                        className="navigation-link"
                      >
                        Shopify Plus
                      </NavLink>
                      <span
                        className="navigation-dropdown-icon-part"
                        onClick={() => handleMenuClick("shopifyplus")}
                      ></span>
                      <div
                        className={`dropdown-menu ${activeMenu === "shopifyplus" ? "active-menu" : ""}`}
                      >
                        <div className="mobile-sidbar-head mobile-show-icon">
                          <div
                            className="navigation-back"
                            onClick={() => setActiveMenu()}
                          >
                            <img
                              loading="lazy"
                              className="navigation-back-icon"
                              src={navigationBackIcon}
                              alt="menu back arrow"
                              width="20"
                              height="20"
                            />
                          </div>
                          <span className="previous-navigation-name">
                            Shopify Plus
                          </span>
                          <div
                            className="navigation-close-icon"
                            onClick={() => setActiveMenu()}
                          ></div>
                        </div>
                        <ul className="navigation-list child-menu mobile-navigation-scroll">
                          <li>
                            <NavLink
                              onClick={() => {
                                handleLinkClick(
                                  "/shopify-plus-store-setup-with-custom-theme",
                                );
                                setMobileMenuOpen();
                              }}
                              to="/shopify-plus-store-setup-with-custom-theme"
                              className="navigation-link"
                            >
                              Shopify Plus Store Setup With Custom Theme
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              onClick={() => {
                                handleLinkClick(
                                  "/shopify-plus-store-setup-with-custom-design",
                                );
                                setMobileMenuOpen();
                              }}
                              to="/shopify-plus-store-setup-with-custom-design"
                              className="navigation-link"
                            >
                              Shopify Plus Store Setup with Custom Design
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              onClick={() => {
                                handleLinkClick(
                                  "/shopify-plus-support-and-maintenance",
                                );
                                setMobileMenuOpen();
                              }}
                              to="/shopify-plus-support-and-maintenance"
                              className="navigation-link"
                            >
                              Shopify Plus Support and Maintenance
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              onClick={() => {
                                handleLinkClick("/shopify-plus-customizations");
                                setMobileMenuOpen();
                              }}
                              to="/shopify-plus-customizations"
                              className="navigation-link"
                            >
                              Shopify Plus Customizations
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              onClick={() => {
                                handleLinkClick(
                                  "/shopify-plus-checkout-customizations",
                                );
                                setMobileMenuOpen();
                              }}
                              to="/shopify-plus-checkout-customizations"
                              className="navigation-link"
                            >
                              Shopify Plus Checkout Customizations
                            </NavLink>
                          </li>
                        </ul>
                      </div>
                    </li>
                    <li>
                      <NavLink
                        onClick={() => {
                          handleLinkClick("/shopify-migration");
                          setMobileMenuOpen();
                        }}
                        to="/shopify-migration"
                        className="navigation-link"
                      >
                        Migration
                      </NavLink>
                      <span
                        className="navigation-dropdown-icon-part"
                        onClick={() => handleMenuClick("migrations")}
                      ></span>
                      <div
                        className={`dropdown-menu ${activeMenu === "migrations" ? "active-menu" : ""}`}
                      >
                        <div className="mobile-sidbar-head mobile-show-icon">
                          <div
                            className="navigation-back"
                            onClick={() => setActiveMenu()}
                          >
                            <img
                              loading="lazy"
                              className="navigation-back-icon"
                              src={navigationBackIcon}
                              alt="menu back arrow"
                              width="20"
                              height="20"
                            />
                          </div>
                          <span className="previous-navigation-name">
                            Shopify Migrations
                          </span>
                          <div
                            className="navigation-close-icon"
                            onClick={() => setActiveMenu()}
                          ></div>
                        </div>
                        <ul className="navigation-list child-menu mobile-navigation-scroll">
                          <li
                            onClick={() => {
                              handleLinkClick("/magento-to-shopify");
                              setMobileMenuOpen();
                            }}
                          >
                            <NavLink
                              to="/magento-to-shopify"
                              className="navigation-link"
                            >
                              Magento to Shopify Migration
                            </NavLink>
                          </li>
                          <li
                            onClick={() => {
                              handleLinkClick("/opencart-to-shopify");
                              setMobileMenuOpen();
                            }}
                          >
                            <NavLink
                              to="/opencart-to-shopify"
                              className="navigation-link"
                            >
                              OpenCart to Shopify Migration
                            </NavLink>
                          </li>
                          <li
                            onClick={() => {
                              handleLinkClick("/woocommerce-to-shopify");
                              setMobileMenuOpen();
                            }}
                          >
                            <NavLink
                              to="/woocommerce-to-shopify"
                              className="navigation-link"
                            >
                              WooCommerce to Shopify Migration
                            </NavLink>
                          </li>
                          <li
                            onClick={() => {
                              handleLinkClick("/wix-to-shopify");
                              setMobileMenuOpen();
                            }}
                          >
                            <NavLink
                              hrtoef="/wix-to-shopify"
                              className="navigation-link"
                            >
                              Wix to Shopify Migration
                            </NavLink>
                          </li>
                        </ul>
                      </div>
                    </li>
                    <li>
                      <NavLink
                        onClick={() => {
                          handleLinkClick("/hire-us");
                          setMobileMenuOpen();
                        }}
                        to="/hire-us"
                        className="navigation-link"
                      >
                        Hire Us
                      </NavLink>
                      <span
                        className="navigation-dropdown-icon-part"
                        onClick={() => handleMenuClick("hireus")}
                      ></span>
                      <div
                        className={`dropdown-menu ${activeMenu === "hireus" ? "active-menu" : ""}`}
                      >
                        <div className="mobile-sidbar-head mobile-show-icon">
                          <div
                            className="navigation-back"
                            onClick={() => setActiveMenu()}
                          >
                            <img
                              loading="lazy"
                              className="navigation-back-icon"
                              src={navigationBackIcon}
                              alt="menu back arrow"
                              width="20"
                              height="20"
                            />
                          </div>
                          <span className="previous-navigation-name">
                            Hire Us
                          </span>
                          <div
                            className="navigation-close-icon"
                            onClick={() => setActiveMenu()}
                          ></div>
                        </div>
                        <ul className="navigation-list child-menu mobile-navigation-scroll">
                          <li
                            onClick={() => {
                              handleLinkClick("/hire-shopify-plus-developers");
                              setMobileMenuOpen();
                            }}
                          >
                            <NavLink
                              to="/hire-shopify-plus-developers"
                              className="navigation-link"
                            >
                              Hire Shopify Plus Developer
                            </NavLink>
                          </li>
                          <li
                            onClick={() => {
                              handleLinkClick("/hire-shopify-developer");
                              setMobileMenuOpen();
                            }}
                          >
                            <NavLink
                              to="/hire-shopify-developer"
                              className="navigation-link"
                            >
                              Hire Shopify Developer
                            </NavLink>
                          </li>
                          <li
                            onClick={() => {
                              handleLinkClick("/hire-shopify-app-developer");
                              setMobileMenuOpen();
                            }}
                          >
                            <NavLink
                              to="/hire-shopify-app-developer"
                              className="navigation-link"
                            >
                              Hire Shopify App Developer
                            </NavLink>
                          </li>
                          <li
                            onClick={() => {
                              handleLinkClick(
                                "/hire-shopify-mobile-app-developers",
                              );
                              setMobileMenuOpen();
                            }}
                          >
                            <NavLink
                              to="/hire-shopify-mobile-app-developers"
                              className="navigation-link"
                            >
                              Hire Shopify Mobile App Developers
                            </NavLink>
                          </li>
                          <li
                            onClick={() => {
                              handleLinkClick(
                                "/hire-headless-commerce-developer",
                              );
                              setMobileMenuOpen();
                            }}
                          >
                            <NavLink
                              to="/hire-headless-commerce-developer"
                              className="navigation-link"
                            >
                              Hire Shopify Headless Commerce Developer
                            </NavLink>
                          </li>
                          <li
                            onClick={() => {
                              handleLinkClick(
                                "/hire-dedicated-shopify-designer",
                              );
                              setMobileMenuOpen();
                            }}
                          >
                            <NavLink
                              to="/hire-dedicated-shopify-designer"
                              className="navigation-link"
                            >
                              Hire Shopify Designer
                            </NavLink>
                          </li>
                          <li
                            onClick={() => {
                              handleLinkClick("/hire-shopify-seo-expert");
                              setMobileMenuOpen();
                            }}
                          >
                            <NavLink
                              to="/hire-shopify-seo-expert"
                              className="navigation-link"
                            >
                              Hire Shopify SEO Expert
                            </NavLink>
                          </li>
                          <li
                            onClick={() => {
                              handleLinkClick("/hire-shopify-consultant");
                              setMobileMenuOpen();
                            }}
                          >
                            <NavLink
                              to="/hire-shopify-consultant"
                              className="navigation-link"
                            >
                              Hire Shopify Consultant
                            </NavLink>
                          </li>
                        </ul>
                      </div>
                    </li>
                    {/* <li onClick={() => { handleLinkClick('/casestudies'); setMobileMenuOpen() }}>
                                            <NavLink to="/casestudies" className="navigation-link">Case Study</NavLink>
                                        </li> */}
                    <li
                      onClick={() => {
                        handleLinkClick("/portfolio");
                        setMobileMenuOpen();
                      }}
                    >
                      <NavLink to="/portfolio" className="navigation-link">
                        Portfolio
                      </NavLink>
                    </li>
                    {/* <li><a href="blog/index.png" className="navigation-link" target="_blank">Blogs</a>
                            </li> */}
                    {/* <li onClick={() => { handleLinkClick('/contact-us'); setMobileMenuOpen() }}><NavLink to="/contact-us" className="navigation-link">Contact</NavLink></li> */}
                    <li>
                      <a
                        href="#book-a-call"
                        onClick={openCalendly}
                        style={{
                          borderRadius: "25px",
                          display: "flex",
                          alignItems: "center",
                          cursor: "pointer",
                        }}
                        className="button submit-button shopifydeal"
                        aria-label="Book a Call"
                        id="get_free_quote_popup"
                      >
                        Schedule a Call Now!
                      </a>
                    </li>
                  </ul>
                </div>
                <div
                  className="navigation-hamburger-icon desktop-none"
                  onClick={() => setMobileMenuOpen(true)}
                >
                  <svg
                    className="hamburger-icon"
                    width="54"
                    height="42"
                    viewBox="0 0 54 42"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M54 3C54 3.79565 53.6839 4.55871 53.1213 5.12132C52.5587 5.68393 51.7956 6 51 6H3C2.20435 6 1.44129 5.68393 0.87868 5.12132C0.31607 4.55871 0 3.79565 0 3C0 2.20435 0.31607 1.44129 0.87868 0.87868C1.44129 0.31607 2.20435 0 3 0H51C51.7956 0 52.5587 0.31607 53.1213 0.87868C53.6839 1.44129 54 2.20435 54 3ZM54 21C54 21.7956 53.6839 22.5587 53.1213 23.1213C52.5587 23.6839 51.7956 24 51 24H3C2.20435 24 1.44129 23.6839 0.87868 23.1213C0.31607 22.5587 0 21.7956 0 21C0 20.2044 0.31607 19.4413 0.87868 18.8787C1.44129 18.3161 2.20435 18 3 18H51C51.7956 18 52.5587 18.3161 53.1213 18.8787C53.6839 19.4413 54 20.2044 54 21ZM51 42C51.7956 42 52.5587 41.6839 53.1213 41.1213C53.6839 40.5587 54 39.7956 54 39C54 38.2044 53.6839 37.4413 53.1213 36.8787C52.5587 36.3161 51.7956 36 51 36H3C2.20435 36 1.44129 36.3161 0.87868 36.8787C0.31607 37.4413 0 38.2044 0 39C0 39.7956 0.31607 40.5587 0.87868 41.1213C1.44129 41.6839 2.20435 42 3 42H51Z"
                      fill="black"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      {isCalendlyOpen && (
        <div
          className="calendly-modal-overlay"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.35)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            zIndex: 10000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
          onClick={closeCalendly}
          aria-hidden={false}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Book a Call"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "980px",
              background: "#fff",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "flex-end", padding: "8px" }}>
              <button
                onClick={closeCalendly}
                aria-label="Close calendly dialog"
                style={{
                  background: "transparent",
                  border: "none",
                  fontSize: "20px",
                  cursor: "pointer",
                  padding: "6px 12px",
                }}
              >
                ×
              </button>
            </div>
            <div style={{ width: "100%", height: "calc(80vh)", minHeight: "560px" }}>
              <iframe
                title="Calendly scheduling"
                src="https://calendly.com/codeloom-nexus/30min?embed_domain=localhost&embed_type=Inline"
                width="100%"
                height="100%"
                frameBorder="0"
                style={{ border: 0 }}
                allowTransparency
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
