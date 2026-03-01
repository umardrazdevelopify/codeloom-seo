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
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 16px;
    background: white;
    transition: border-color 0.3s ease;
  }
  
  .react-tel-input .form-control:focus {
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
    outline: none;
  }
  
  .react-tel-input.error-field .form-control {
    border-color: #dc3545;
  }
  
  .react-tel-input .flag-dropdown {
    border: 1px solid #ddd;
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
    border: 1px solid #ddd;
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
    border: 1px solid #ddd;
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

const BannerContactForm = () => {
  const form = useRef();
  const [formErrors, setFormErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [submissionError, setSubmissionError] = useState('');

  // EmailJS configuration
  // Replace these with your actual EmailJS credentials from your EmailJS account
  const EMAILJS_SERVICE_ID = 'service_tnlpoaw'; // Replace with your EmailJS service ID
  const EMAILJS_TEMPLATE_ID = 'template_6y4hnn8'; // Replace with your EmailJS template ID  
  const EMAILJS_PUBLIC_KEY = 'kZCZYqGNDJPalenu0'; // Replace with your EmailJS public key
  
  // Template variables mapping:
  // {{name}} - User's name from form
  // {{message}} - User's message from form
  // {{title}} - "Free Quote Request" (hardcoded)
  // {{time}} - Current timestamp when form is submitted

  // Initialize EmailJS
  React.useEffect(() => {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }, []);

  // Validate the form
  const validateForm = (formData) => {
    const errors = {};
    formData.forEach((value, key) => {
      if (!value.trim()) {
        errors[key] =
          `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
      }
    });

    // Validate phone number
    if (!phoneNumber) {
      errors["phone"] = "Phone number is required";
    }

    return errors;
  };

  // Send email using EmailJS
  const sendEmail = async (e) => {
    e.preventDefault();

    const formData = new FormData(form.current);
    const errors = validateForm(formData);

    // Set form errors if validation fails
    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      setSubmitting(true); // Show loader

      const ZAPIER_WEBHOOK = 'https://hooks.zapier.com/hooks/catch/25123355/uiba6lc/';

      // Create a simple payload with exactly the fields Zapier expects
      const payload = {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: phoneNumber,
        message: formData.get("message")
      };

      try {
        const webhookResp = await fetch(ZAPIER_WEBHOOK, {
          method: 'POST',
          body: JSON.stringify(payload)
        });

        if (!webhookResp.ok) {
          console.error('Form submission failed:', webhookResp.status);
          setSubmissionError('Failed to submit form. Please try again.');
          return;
        }

        // Optionally send using EmailJS as before (best-effort)
        try {
          const templateParams = {
            name: payload.name,
            email: payload.email,
            phone: payload.phone,
            message: payload.message,
            title: "Free Quote Request",
            time: new Date().toLocaleString(),
            website_url: formData.get("c_url")
          };

          const result = await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            templateParams
          );
          console.log('EmailJS sent successfully:', result);
        } catch (emailErr) {
          // Log email send errors but don't block webhook success
          console.error('Error sending EmailJS:', emailErr);
        }

        // If we reach here webhook was successful
        setSuccessMessage(true);
        form.current.reset();
        setPhoneNumber('');
        setFormErrors({});

      } catch (error) {
        console.error('Error submitting form:', error);
        setSubmissionError('Failed to submit form. Please try again.');
      } finally {
        setSubmitting(false); // Hide loader
      }
    }
  };

  return (
    <>
      <style>{phoneInputStyles}</style>
      <div className="page-main-banner-colm col-lg-5 col-md-5">
        <div className="page-main-banner-contact-form">
          <h2 className="form-title h5">Get A Free Quote</h2>

          <form ref={form} onSubmit={sendEmail} id="contactpopupFrom" noValidate>
            <input
              type="hidden"
              name="c_url"
              value="CodeLoom Nexus.com/ecommerce-solution.php"
            />

            <div className={`form-group ${formErrors.name && "error"}`}>
              <input
                className={`form-field ${formErrors.name && "error-field"}`}
                aria-label="Name"
                type="text"
                id="name_popup"
                name="name"
                placeholder="Name"
              />
              <div style={{ color: "red", fontSize: "14px", paddingTop: "3px" }}>
                {formErrors.name}
              </div>
            </div>

            <div className={`form-group ${formErrors.email && "error"}`}>
              <input
                className={`form-field ${formErrors.email && "error-field"}`}
                aria-label="Email"
                type="email"
                id="email_popup"
                name="email"
                placeholder="Email Address"
                required
              />
              <div style={{ color: "red", fontSize: "14px", paddingTop: "3px" }}>
                {formErrors.email}
              </div>
            </div>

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
              <div style={{ color: "red", fontSize: "14px", paddingTop: "3px" }}>
                {formErrors.phone}
              </div>
            </div>

            <div className={`form-group ${formErrors.message && "error"}`}>
              <textarea
                className={`form-field ${formErrors.message && "error-field"}`}
                aria-label="message"
                id="message_popup"
                name="message"
                placeholder="Write Message"
              ></textarea>
              <div style={{ color: "red", fontSize: "14px", paddingTop: "3px" }}>
                {formErrors.message}
              </div>
            </div>

            {successMessage ? (
              <div className="success-msg" style={{ textAlign: "center" }}>
                Thank you. We will get back to you soon.
              </div>
            ) : (
              <>
                {submissionError && (
                  <div className="error-msg" style={{ color: '#dc3545', marginBottom: '12px', textAlign: 'center' }}>
                    {submissionError}
                  </div>
                )}

                <div className="form-group">
                  <button
                    className="button submit-button"
                    type="submit"
                    aria-label="button"
                    id="get_free_quote_popup"
                    disabled={submitting}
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
              </>
            )}
          </form>
        </div>
      </div>
    </>
  );
};

export default BannerContactForm;
