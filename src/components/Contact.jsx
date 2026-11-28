import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import SectionHeader from "./SectionHeader";
import { contact, profile } from "../siteData";

const empty = { name: "", email: "", subject: "", message: "" };
const emailjsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || "";
const emailjsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || "";
const emailjsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || "";

function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function Contact() {
  const formRef = useRef(null);
  const sendingRef = useRef(false);
  const [fields, setFields] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [notice, setNotice] = useState("");

  const set = (key) => (event) => {
    setFields((current) => ({ ...current, [key]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (sendingRef.current) return;

    const next = {};
    if (!fields.name.trim()) next.name = "Name is required.";
    if (!fields.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = "Enter a valid email address.";
    if (!fields.subject.trim()) next.subject = "Subject is required.";
    if (!fields.message.trim()) next.message = "Message is required.";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("idle");
      setNotice("");
      return;
    }

    const missingConfig = [
      !emailjsServiceId && "VITE_EMAILJS_SERVICE_ID",
      !emailjsTemplateId && "VITE_EMAILJS_TEMPLATE_ID",
      !emailjsPublicKey && "VITE_EMAILJS_PUBLIC_KEY",
    ].filter(Boolean);
    if (missingConfig.length) {
      setStatus("error");
      setNotice(
        `EmailJS cannot send yet. ${missingConfig.join(", ")} ${
          missingConfig.length === 1 ? "is" : "are"
        } empty in .env.local. Add the values from your EmailJS dashboard, save the file, and restart the dev server.`
      );
      return;
    }

    sendingRef.current = true;
    setStatus("sending");
    setNotice("");
    try {
      await emailjs.sendForm(emailjsServiceId, emailjsTemplateId, formRef.current, {
        publicKey: emailjsPublicKey,
      });
      setFields(empty);
      setErrors({});
      setStatus("success");
      setNotice("Message sent. Rohan will reply to the email address you entered.");
    } catch (error) {
      const detail = typeof error?.text === "string" ? error.text.trim() : "";
      setStatus("error");
      setNotice(
        detail
          ? `EmailJS rejected the message: ${detail}`
          : "EmailJS did not confirm delivery. Try again, or use the email address on the left."
      );
    } finally {
      sendingRef.current = false;
    }
  };

  return (
    <section className="band" id="contact" aria-labelledby="contact-heading">
      <div className="wrap stack">
        <SectionHeader command="ssh" file="connect@rohan-sys" index="06" label="CONTACT" meta="DIRECT SEND" />
        <div className="contact-grid panel reveal">
          <div className="contact-copy">
            <h2 id="contact-heading">{contact.heading}</h2>
            <p>{contact.text}</p>
            <dl>
              <div>
                <dt>EMAIL:</dt>
                <dd>
                  <a href={profile.emailHref} target="_blank" rel="noopener noreferrer">
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>PHONE:</dt>
                <dd>
                  <a href={profile.phoneHref}>{profile.phone}</a>
                </dd>
              </div>
              <div>
                <dt>LOCATION:</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt>GITHUB:</dt>
                <dd>
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    {profile.github.replace("https://", "")}
                  </a>
                </dd>
              </div>
              <div>
                <dt>LINKEDIN:</dt>
                <dd>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    {profile.linkedin.replace("https://www.", "")}
                  </a>
                </dd>
              </div>
              <div>
                <dt>AVAILABILITY:</dt>
                <dd className="tok-ai">OPEN TO ROLES</dd>
              </div>
            </dl>
          </div>

          <form
            className="dispatch"
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            aria-busy={status === "sending"}
          >
            <div className="viz-bar">
              <span>DISPATCH_DAEMON: ./send_message.sh</span>
              <span>sends from this page</span>
            </div>
            <div className="field-row">
              <Field id="fullname" label="--param fullname" error={errors.name}>
                <div className="prompt-input">
                  <span aria-hidden="true">&gt;</span>
                  <input
                    id="fullname"
                    name="from_name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={fields.name}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "fullname-error" : undefined}
                    onChange={set("name")}
                  />
                </div>
              </Field>
              <Field id="email" label="--param email" error={errors.email}>
                <div className="prompt-input">
                  <span aria-hidden="true">&gt;</span>
                  <input
                    id="email"
                    name="reply_to"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={fields.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    onChange={set("email")}
                  />
                </div>
              </Field>
            </div>
            <Field id="subject" label="--param subject" error={errors.subject}>
              <div className="prompt-input">
                <span aria-hidden="true">&gt;</span>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What should the subject line say?"
                  value={fields.subject}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  onChange={set("subject")}
                />
              </div>
            </Field>
            <Field id="payload" label="--param payload_message" error={errors.message}>
              <div className="prompt-input is-area">
                <span aria-hidden="true">&gt;</span>
                <textarea
                  id="payload"
                  name="message"
                  rows={4}
                  placeholder="Write the message you want to send."
                  value={fields.message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "payload-error" : undefined}
                  onChange={set("message")}
                />
              </div>
            </Field>
            <button className="btn btn-primary btn-block" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "$ sending..." : "$ send message"}
            </button>
            <p className="form-hint">This page sends the message to Rohan. It is not saved on the site.</p>
            {notice ? (
              <p className={status === "error" ? "form-notice is-error" : "form-notice"} role={status === "error" ? "alert" : "status"}>
                {notice}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
