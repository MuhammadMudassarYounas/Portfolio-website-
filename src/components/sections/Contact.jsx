import emailjs from "emailjs-com";
import { useRef, useState } from "react";
import { FiSend } from "react-icons/fi";
import { profile, socials } from "../../data/profile";
import BookCallButton from "../booking/BookCallButton";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import SocialIcon from "../ui/SocialIcon";
import "./Contact.css";

const Contact = () => {
  const form = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  // The field names (name, email, message) must match the EmailJS template.
  const sendEmail = async (event) => {
    event.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      form.current.reset();
      setStatus("success");
    } catch (error) {
      console.error("Contact form failed:", error?.text || error);
      setStatus("error");
    }
  };

  return (
    <Section id="contact" title="Get in touch" lead="Hiring for a Salesforce or full-stack role, or have a project to discuss? Send me a message.">
      <div className="contact">
        <Reveal>
        <ul className="contact__options">
          {socials.map(({ id, label, value, url }) => (
            <li key={id}>
              <a href={url} target="_blank" rel="noreferrer">
                <SocialIcon id={id} />
                <span><strong>{label}</strong><span>{value}</span></span>
              </a>
            </li>
          ))}
        </ul>
        <BookCallButton />
        </Reveal>

        <Reveal index={1}>
        <form ref={form} className="contact__form" onSubmit={sendEmail}>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" type="text" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="field field--wide">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="6" required />
          </div>
          <button className="btn btn--primary" type="submit" disabled={status === "sending"}>
            <FiSend aria-hidden="true" /> {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className="contact__status" role="status" data-state={status}>
            {status === "success" && "Message sent. I'll reply by email."}
            {status === "error" && <>The message didn&apos;t send. Please email me at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</>}
          </p>
        </form>
        </Reveal>
      </div>
    </Section>
  );
};

export default Contact;
