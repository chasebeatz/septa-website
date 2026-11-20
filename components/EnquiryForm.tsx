"use client";

import { useEffect, useRef, useState } from "react";

const services = [
  "Agentic AI",
  "Product development",
  "Workflow Automation",
  "Digital Transformation",
  "Observability & Monitoring",
  "Talent Solution",
  "Career enquiry",
];

// Prepares the enquiry as a text file on the visitor's device. Nothing is sent
// to Septa until a delivery endpoint is connected.
export default function EnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState("");

  // Prefill from links such as /contact?service=Career%20enquiry&role=Sales%20Manager
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service");
    const role = params.get("role");
    const select = form.elements.namedItem("service") as HTMLSelectElement;
    const message = form.elements.namedItem("message") as HTMLTextAreaElement;
    if (service && services.includes(service)) select.value = service;
    if (role) message.value = `I am interested in the ${role} role.`;
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const lines = [
      "SEPTA WEBSITE ENQUIRY",
      "",
      ...Array.from(
        new FormData(form),
        ([key, value]) => `${key.toUpperCase()}: ${value}`,
      ),
    ];
    const url = URL.createObjectURL(
      new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "septa-enquiry.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("Your enquiry file is ready. It has not been sent to Septa.");
  }

  return (
    <form id="enquiry-form" ref={formRef} onSubmit={handleSubmit}>
      <h2 style={{ gridColumn: "1/-1", fontSize: "28px", marginTop: 0 }}>
        Share your idea with SEPTA
      </h2>
      <label className="field">
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label className="field">
        Phone number
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label className="field">
        Company name
        <input name="company" autoComplete="organization" />
      </label>
      <label className="field">
        Email address
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label className="field full">
        What service do you need?
        <select name="service">
          {services.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
      </label>
      <label className="field full">
        What are you partnering with us to build?
        <textarea name="message" required />
      </label>
      <p className="form-note field full">
        This static website prepares an enquiry file on your device. It does not
        send your details to Septa. A form delivery service can be connected
        when your receiving address is confirmed.
      </p>
      <button className="btn" type="submit">
        Download my enquiry ↗
      </button>
      <p className="form-message field full" id="form-status" role="status">
        {status}
      </p>
    </form>
  );
}
