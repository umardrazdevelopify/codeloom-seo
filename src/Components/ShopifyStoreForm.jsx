import React, { useRef, useState } from "react";
import { RotatingLines } from "react-loader-spinner";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import emailjs from '@emailjs/browser';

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

const ShopifyStoreForm = ({ removePageMainBanner = false }) => {
  const form = useRef();
  const [formErrors, setFormErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  // EmailJS configuration - Replace these with your actual EmailJS credentials
  const EMAILJS_SERVICE_ID = 'service_tnlpoaw'; // Replace with your EmailJS service ID
  const EMAILJS_TEMPLATE_ID = 'template_cugw5iu'; // Replace with your EmailJS template ID
  const EMAILJS_PUBLIC_KEY = 'kZCZYqGNDJPalenu0'; // Replace with your EmailJS public key

  const validateForm = (formData) => {
    const errors = {};

    formData.forEach((value, key) => {
      if (!value.trim()) {
        errors[key] = "This field is required";
      }
    });

    // Validate phone number
    if (!phoneNumber) {
      errors["phone"] = "Phone number is required";
    }

    return errors;
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    const formData = new FormData(form.current);
    const errors = validateForm(formData);

    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      setSubmitting(true);

      try {
        // Prepare template parameters for EmailJS
        const templateParams = {
          name: formData.get('name'),
          email: formData.get('email'),
          phone: phoneNumber,
          business_name: formData.get('business_name'),
          product_niche: formData.get('product_niche'),
          experience_level: formData.get('experience_level'),
          has_online_store: formData.get('has_online_store'),
          start_timeline: formData.get('start_timeline'),
          needs_marketing_services: formData.get('needs_marketing_services'),
          additional_comments: formData.get('additional_comments'),
          c_url: formData.get('c_url'),
          submitted_at: new Date().toLocaleString(),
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
      <style>{phoneInputStyles}</style>
      <section
        id="contact_form"
        className={`contact-form-section ${!removePageMainBanner ? 'page-main-banner ' : ''}section-inner-spacing homepage-banner`}
      >
        <div className="container">
          <div className="section-head-part">
            <h2 className="section-head-title">Let's Work Together!</h2>
            <p className="section-head-content">
              We're here to help turn your ideas into a fully realized online
              store. Just fill out the form below to tell us a bit about your
              project, and we'll follow up with insights and guidance to set you
              on the path to success.
            </p>
          </div>

          <div className="contact-form">
            <form ref={form} onSubmit={sendEmail} id="contact-form">
              <div className="form-inner">
                <div className="row">
                  {/* Name Field */}
                  <div className="col-md-6">
                    <div className="form-group">
                      <input type="hidden" name="c_url" value="index.html" />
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

                  {/* Email Field */}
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

                  {/* Phone Number Field */}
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

                  {/* Business Name Field */}
                  <div className="col-md-6">
                    <div className="form-group">
                      <input
                        className={`form-field ${formErrors.business_name && "error-field"}`}
                        aria-label="Business Name"
                        type="text"
                        name="business_name"
                        placeholder="Business Name"
                      />
                      <div
                        style={{
                          color: "red",
                          fontSize: "14px",
                          paddingTop: "3px",
                        }}
                      >
                        {formErrors.business_name &&
                          "Business Name is required"}
                      </div>
                    </div>
                  </div>

                  {/* Product Niche Field */}
                  <div className="col-md-6">
                    <div className="form-group">
                      <input
                        className={`form-field ${formErrors.product_niche && "error-field"}`}
                        aria-label="Preferred Product Niche"
                        type="text"
                        name="product_niche"
                        placeholder="Preferred Product Niche"
                      />
                      <div
                        style={{
                          color: "red",
                          fontSize: "14px",
                          paddingTop: "3px",
                        }}
                      >
                        {formErrors.product_niche &&
                          "Product Niche is required"}
                      </div>
                    </div>
                  </div>

                  {/* Experience Level Field */}
                  <div className="col-md-6">
                    <div className="form-group">
                      <select
                        className={`form-field ${formErrors.experience_level && "error-field"}`}
                        name="experience_level"
                        aria-label="Experience Level"
                      >
                        <option value="">Select Experience Level</option>
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                      <div
                        style={{
                          color: "red",
                          fontSize: "14px",
                          paddingTop: "3px",
                        }}
                      >
                        {formErrors.experience_level &&
                          "Experience Level is required"}
                      </div>
                    </div>
                  </div>

                  {/* Current Online Store Field */}
                  <div className="col-md-6">
                    <div className="form-group">
                      <select
                        className={`form-field ${formErrors.has_online_store && "error-field"}`}
                        name="has_online_store"
                        aria-label="Has Online Store"
                      >
                        <option value="">Do you have an online store?</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                      <div
                        style={{
                          color: "red",
                          fontSize: "14px",
                          paddingTop: "3px",
                        }}
                      >
                        {formErrors.has_online_store &&
                          "Current Online Store status is required"}
                      </div>
                    </div>
                  </div>

                  {/* Start Timeline Field */}
                  <div className="col-md-6">
                    <div className="form-group">
                      <input
                        className={`form-field ${formErrors.start_timeline && "error-field"}`}
                        aria-label="Start Timeline"
                        type="text"
                        name="start_timeline"
                        placeholder="Start Timeline"
                      />
                      <div
                        style={{
                          color: "red",
                          fontSize: "14px",
                          paddingTop: "3px",
                        }}
                      >
                        {formErrors.start_timeline &&
                          "Start Timeline is required"}
                      </div>
                    </div>
                  </div>

                  {/* Marketing Services Field */}
                  <div className="col-md-6">
                    <div className="form-group">
                      <select
                        className={`form-field ${formErrors.needs_marketing_services && "error-field"}`}
                        name="needs_marketing_services"
                        aria-label="Needs Marketing Services"
                      >
                        <option value="">
                          Do you need marketing services?
                        </option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                      <div
                        style={{
                          color: "red",
                          fontSize: "14px",
                          paddingTop: "3px",
                        }}
                      >
                        {formErrors.needs_marketing_services &&
                          "Marketing Services status is required"}
                      </div>
                    </div>
                  </div>

                  {/* Additional Comments Field */}
                  <div className="col-md-12">
                    <div className="form-group">
                      <textarea
                        className={`form-field ${formErrors.additional_comments && "error-field"}`}
                        aria-label="Additional Comments"
                        name="additional_comments"
                        placeholder="Message"
                        id="message_contact"
                      ></textarea>
                      <div
                        style={{
                          color: "red",
                          fontSize: "14px",
                          paddingTop: "3px",
                        }}
                      >
                        {formErrors.additional_comments &&
                          "Additional comments are required"}
                      </div>
                    </div>
                  </div>

                  {/* Success Message or Submit Button */}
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
                              height="16"
                              width="16"
                              color="white"
                              strokeWidth="4"
                              animationDuration="0.75"
                              ariaLabel="rotating-lines-loading"
                            />
                          ) : (
                            "Submit"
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
      </section>
    </>
  );
};

export default ShopifyStoreForm;