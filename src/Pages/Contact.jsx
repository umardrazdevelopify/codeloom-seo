import React, { useRef, useState } from "react";
import { RotatingLines } from "react-loader-spinner";
import { NavLink } from "react-router-dom";
import PhoneInput from 'react-phone-input-2';
import emailjs from '@emailjs/browser';
import Seo from "../Components/Seo";
import 'react-phone-input-2/lib/style.css';

// Import images
import contactPagePhonel from "../assets/images/contact-page-phonel.png";
import contactPageEmail from "../assets/images/contact-page-email.png";
import contactOfficeHours from "../assets/images/contact-office-hours.png";
import contactPageHomeAddress from "../assets/images/contact-page-home-address.png";
import pakistan from "../assets/images/pakistan.png";
import unitedKingdom from "../assets/images/united-kingdom.png";

// EmailJS configuration - Replace these with your actual EmailJS credentials
const EMAILJS_SERVICE_ID = 'service_tnlpoaw'; // Replace with your EmailJS service ID
const EMAILJS_TEMPLATE_ID = 'template_6y4hnn8'; // Replace with your EmailJS template ID
const EMAILJS_PUBLIC_KEY = 'kZCZYqGNDJPalenu0'; // Replace with your EmailJS public key

// Custom styles for phone input to match your form design
const phoneInputStyles = `
  .react-tel-input {
    width: 100%;
  }
  
  .react-tel-input .form-control {
    width: 100%;
    height: 48px;
    padding: 12px 16px 12px 60px;
    border: 1px solid var(--primary-color);
    border-radius: 4px;
    font-size: 14px;
    font-family: "Nunito", sans-serif;
    background: white;
    color: var(--primary-color);
    transition: border-color 0.3s ease;
  }
  
  .react-tel-input .form-control:focus {
    border-color: var(--primary-color);
    outline: none;
  }
  
  .react-tel-input.error-field .form-control {
    border-color: #dc3545;
  }
  
  .react-tel-input .flag-dropdown {
    border: 1px solid var(--primary-color);
    border-right: none;
    border-radius: 4px 0 0 4px;
    background: #f8f9fa;
  }
  
  .react-tel-input .flag-dropdown.open {
    background: #e9ecef;
  }
  
  .react-tel-input .selected-flag {
    padding: 0 8px;
    border-radius: 4px 0 0 4px;
  }
  
  .react-tel-input .selected-flag:hover {
    background-color: #e9ecef;
  }
  
  .react-tel-input .flag-dropdown .country-list {
    max-height: 200px;
    overflow-y: auto;
    border: 1px solid var(--primary-color);
    border-radius: 4px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }
  
  .react-tel-input .country-list .search {
    padding: 8px 12px;
    border-bottom: 1px solid #eee;
    background: #f8f9fa;
  }
  
  .react-tel-input .country-list .search input {
    width: 100%;
    padding: 6px 8px;
    border: 1px solid var(--primary-color);
    border-radius: 3px;
    font-size: 14px;
  }
  
  .react-tel-input .country-list .country {
    padding: 8px 12px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: background-color 0.2s;
  }
  
  .react-tel-input .country-list .country:hover {
    background-color: #f8f9fa;
  }
  
  .react-tel-input .country-list .country.highlight {
    background-color: #e3f2fd;
  }
`;

const Contact = () => {
  const form = useRef();
  const [formErrors, setFormErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  // Function to send form data using EmailJS
  const sendEmail = async (e) => {
    e.preventDefault();

    const formData = new FormData(form.current);
    const errors = {};

    // Validate form fields
    formData.forEach((value, key) => {
      if (!value.trim()) {
        errors[key] = "This field is required";
      }
    });

    // Validate phone number
    if (!phoneNumber) {
      errors["phone"] = "Phone number is required";
    }

    setFormErrors(errors);

    // If no errors, proceed to send data
    if (Object.keys(errors).length === 0) {
      setSubmitting(true);

      try {
        // Prepare template parameters for EmailJS
        const templateParams = {
          name: formData.get('name'),
          email: formData.get('email'),
          phone: phoneNumber,
          message: formData.get('message'),
          c_url: formData.get('c_url'),
          submitted_at: new Date().toLocaleString(),
          subject: `New Contact Form Submission from ${formData.get('name')}`,
        };

        // Send email using EmailJS
        const result = await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          templateParams,
          EMAILJS_PUBLIC_KEY
        );

        if (result.text === 'OK') {
          console.log("Email sent successfully:", result);
          setSuccessMessage(true);
          // Reset form after successful submission
          form.current.reset();
          setPhoneNumber('');
        } else {
          throw new Error('Failed to send email');
        }
      } catch (error) {
        console.error("Error sending email:", error);
        alert("Failed to send email. Please try again later.");
      } finally {
        setSubmitting(false);
      }
    }
  };

  return (
    <>
      <Seo 
        title="Contact Us | CodeLoom Nexus – Get in Touch"
        description="Get in touch with CodeLoom Nexus. We're here to help with your Shopify development, web development, and eCommerce needs. Contact us today for a consultation."
        canonicalUrl="https://codeloom-nexus.com/contact-us"
      />
      <style>{phoneInputStyles}</style>
      <div>
        <div className="contact-page-main">
          <div className="contact-page-main-banner homepage-banner section-spacing">
            <div className="breadcrumb-container">
              <div className="container">
                <ul className="breadcrumb">
                  <li>
                    <NavLink to="/" className="medium-text">
                      Home
                    </NavLink>
                  </li>
                  <li>
                    <span className="medium-text">Contact Us</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="container">
              <div className="row align-items-center">
                <div className="page-main-banner-colm col-md-12">
                  <div className="page-main-banner-content">
                    <div className="page-main-banner-content-list">
                      <h1 className="title">Contact Us</h1>
                      <div className="content">
                        <p className="text">
                          Reach us to get the benefits of our top-notch Shopify
                          development solutions. Let us know your detailed
                          requirements to bring revolutionary Shopify development
                          solutions to your doorstep.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="section-inner-spacing">
            <div className="container">
              <div className="row row-mb-minus">
                <div className="col-lg-5 col-md-12 col-spacing-bottom contact-info-main">
                  <div className="contact-information">
                    <h2 className="title h4">Contact Info</h2>
                    <div className="contact-inner-info">
                      <h3 className="h6 title">
                        <img
                          loading="lazy"
                          className="icon"
                          src={contactPagePhonel}
                          alt="contact"
                          width="50px"
                          height="50px"
                        />
                        Call On
                      </h3>
                      <div className="contact-info-link d-flex align-items-center">
                        <a href="tel:+923035955519">+923035955519</a>
                      </div>
                    </div>

                    <div className="contact-inner-info">
                      <h3 className="h6 title">
                        <img
                          loading="lazy"
                          className="icon"
                          src={contactPageEmail}
                          alt="email"
                          width="50px"
                          height="50px"
                        />
                        Email On
                      </h3>
                      <div className="contact-info-link">
                        <a href="mailto:contact@codeloom-nexus.com">
                          contact@codeloom-nexus.com
                        </a>
                      </div>
                    </div>

                    <div className="contact-inner-info">
                      <h3 className="h6 title">
                        <img
                          loading="lazy"
                          className="icon"
                          src={contactOfficeHours}
                          alt="hours"
                          width="50px"
                          height="50px"
                        />
                        Open Hours
                      </h3>
                      <div className="contact-info-link">
                        <p>Mon to Fri – 9:30am to 6:45pm</p>
                      </div>
                    </div>

                    <div className="contact-inner-info">
                      <h3 className="h6 title">
                        <img
                          loading="lazy"
                          className="icon"
                          src={contactPageHomeAddress}
                          alt="address"
                          width="50px"
                          height="50px"
                        />
                        Address
                      </h3>
                      <div className="contact-info-link">
                        <div className="country-address">
                          <div className="h18 country-name">
                            <img
                              loading="lazy"
                              className="flag"
                              src={pakistan}
                              width="16px"
                              height="16px"
                              alt="pakistan flag"
                            />
                            Pakistan
                          </div>
                          <p className="address">
                            Muslim Town, Lahore
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-7 col-md-12 col-spacing-bottom">
                  <div className="contact-page-form-back">
                    <div className="contact-form-heading">
                      <h4 className="title">Your Information</h4>
                    </div>
                    <div className="contact-page-form">
                      <form ref={form} onSubmit={sendEmail} id="contact-form">
                        <div className="form-inner">
                          <div className="row">
                            <div className="col-md-6">
                              <div className="form-group">
                                <input
                                  type="hidden"
                                  name="c_url"
                                  value="index.html"
                                />
                                <input
                                  className={`form-field ${formErrors.name && "error-field"}`}
                                  aria-label="Name"
                                  type="text"
                                  id="name_popup"
                                  name="name"
                                  placeholder="Name"
                                />
                                <div
                                  style={{
                                    color: "red",
                                    fontSize: "14px",
                                    paddingTop: "3px",
                                  }}
                                >
                                  {formErrors.name && "Name is required"}
                                </div>
                              </div>
                            </div>

                            <div className="col-md-6">
                              <div className="form-group">
                                <input
                                  className={`form-field ${formErrors.email && "error-field"}`}
                                  aria-label="Email"
                                  type="email"
                                  id="email_popup"
                                  name="email"
                                  placeholder="Email Address"
                                />
                                <div
                                  style={{
                                    color: "red",
                                    fontSize: "14px",
                                    paddingTop: "3px",
                                  }}
                                >
                                  {formErrors.email && "Email is required"}
                                </div>
                              </div>
                            </div>

                            {/* Phone Number Field - Updated with EmailJS integration */}
                            <div className="col-md-6">
                              <div className={`form-group ${formErrors.phone && "error"}`}>
                                <PhoneInput
                                  country={'pk'}
                                  value={phoneNumber}
                                  onChange={(phone) => setPhoneNumber(phone)}
                                  className={`${formErrors.phone && "error-field"}`}
                                  placeholder="Phone Number"
                                  inputProps={{
                                    id: "phone_popup",
                                    name: "phone",
                                    required: true,
                                    'aria-label': "Phone Number"
                                  }}
                                  enableSearch={true}
                                  searchPlaceholder="Search country..."
                                  searchNotFound="No country found"
                                  preferredCountries={['pk', 'us', 'ca', 'gb', 'au', 'de', 'fr', 'in']}
                                  onlyCountries={['pk', 'us', 'ca', 'gb', 'au', 'de', 'fr', 'in', 'bd', 'lk', 'np', 'my', 'sg', 'th', 'vn', 'ph', 'id', 'jp', 'kr', 'cn']}
                                  countryCodeEditable={false}
                                  autoFormat={true}
                                  disableSearchIcon={true}
                                  searchStyle={{
                                    width: '100%',
                                    padding: '8px 12px',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px',
                                    fontSize: '14px'
                                  }}
                                />
                                <div
                                  style={{
                                    color: "red",
                                    fontSize: "14px",
                                    paddingTop: "3px",
                                  }}
                                >
                                  {formErrors.phone}
                                </div>
                              </div>
                            </div>

                            <div className="col-md-6">
                              {/* Empty column for layout balance */}
                            </div>

                            <div className="col-md-12">
                              <div className="form-group">
                                <textarea
                                  className={`form-field ${formErrors.message && "error-field"}`}
                                  aria-label="message"
                                  name="message"
                                  placeholder="Write Message"
                                  id="message_contact"
                                ></textarea>
                                <div
                                  style={{
                                    color: "red",
                                    fontSize: "14px",
                                    paddingTop: "3px",
                                  }}
                                >
                                  {formErrors.message && "Message is required"}
                                </div>
                              </div>
                            </div>

                            {successMessage ? (
                              <div
                                className="success-msg"
                                style={{ textAlign: "center" }}
                              >
                                Thank you. We will get back to you soon.
                              </div>
                            ) : (
                              <div className="col-md-12 form-button">
                                <div className="form-group">
                                  <button
                                    className="button submit-button"
                                    type="submit"
                                    aria-label="button"
                                    id="get_free_quote_popup"
                                  >
                                    {submitting ? (
                                      <RotatingLines
                                        visible={true}
                                        height="30"
                                        width="30"
                                        strokeColor="#fff"
                                        strokeWidth="5"
                                        animationDuration="0.75"
                                      />
                                    ) : (
                                      "Send Message"
                                    )}
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;