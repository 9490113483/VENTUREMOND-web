import React from "react";
import ContactHero from "../components/Contact/ContactHero";
import ContactForm from "../components/Contact/ContactForm";
import ContactInfo from "../components/Contact/ContactInfo";


function ContactPage() {
  return (
    <div className="contact-page">
      <ContactHero />
      <ContactForm/>
      <ContactInfo/>
    </div>
  );
}

export default ContactPage;
