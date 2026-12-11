import { useState, useRef } from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  Send,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronDown,
} from "lucide-react";

import { COMPANY, SERVICE_OPTIONS } from "../data/content";

import { FlipButton, Reveal, SectionHeading } from "./ui";

// ======================================================
// STONEMAN FOOD AND BEVERAGES
// GOOGLE APPS SCRIPT API CONFIGURATION
// ======================================================

// Replace this URL with your deployed Apps Script URL.

const GAS_URL =
  "https://script.google.com/macros/s/AKfycbwNQfPMFOrLrr1LFEEjxlDiZ82DtI4g-7noWEbvb814zDMrlZHQd-k541yO-mrsEmfh/exec";

// ======================================================
// COMPANY CONFIGURATION
// ======================================================

const COMPANY_EMAIL = "stonemanfoodbeverages@gmail.com";

// ======================================================
// SERVICE DROPDOWN OPTIONS
// ======================================================

const defaultServices = [
  "White Labeling",
  "Private Label Manufacturing",
  "Contract Manufacturing",
  "Research & Development (R&D)",
  "Food & Beverage Machinery",
  "Business Consultation",
  "Other Enquiry",
];

const configuredServices = Array.isArray(SERVICE_OPTIONS)
  ? SERVICE_OPTIONS.filter(
      (option) => typeof option === "string" && option.trim(),
    ).map((option) => option.trim())
  : [];

const services = configuredServices.length
  ? [...new Set(configuredServices)]
  : defaultServices;

// ======================================================
// INITIAL FORM STATE
// ======================================================

const initial = {
  name: "",

  email: "",

  phone: "",

  company: "",

  service: "",

  message: "",

  website: "",
};

// ======================================================
// FRONTEND FORM VALIDATION
// ======================================================

function validate(form) {
  const errors = {};

  // Full name validation

  if (form.name.trim().length < 2 || form.name.trim().length > 120) {
    errors.name = "Please enter your full name";
  }

  // Email validation

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ||
    form.email.length > 254
  ) {
    errors.email = "Enter a valid email address";
  }

  // Phone number validation

  if (form.phone.trim() && !/^[+\d][\d\s-]{7,15}$/.test(form.phone.trim())) {
    errors.phone = "Enter a valid phone number";
  }

  // Company validation

  if (form.company.length > 200) {
    errors.company = "Company name is too long";
  }

  // Service validation

  if (!services.includes(form.service)) {
    errors.service = "Please select a service";
  }

  // Requirement validation

  if (form.message.trim().length < 10) {
    errors.message = "Tell us a little more (min 10 characters)";
  } else if (form.message.length > 3000) {
    errors.message = "Requirement cannot exceed 3000 characters";
  }

  return errors;
}

// ======================================================
// VERIFY LEAD SUBMISSION
// ======================================================

function getLeadStatus(requestId) {
  return new Promise((resolve) => {
    const callback = "stoneman_" + crypto.randomUUID().replace(/-/g, "");

    const script = document.createElement("script");

    let timeout;

    let completed = false;

    const finish = (status) => {
      if (completed) return;

      completed = true;

      clearTimeout(timeout);

      script.remove();

      delete window[callback];

      resolve(status);
    };

    window[callback] = (response) => {
      finish(response?.status || "unknown");
    };

    script.onerror = () => {
      finish("unknown");
    };

    const url = new URL(GAS_URL);

    url.searchParams.set("requestId", requestId);

    url.searchParams.set("callback", callback);

    script.src = url.toString();

    script.async = true;

    timeout = setTimeout(() => {
      finish("unknown");
    }, 6000);

    document.head.appendChild(script);
  });
}

// ======================================================
// GOOGLE APPS SCRIPT POST API INTEGRATION
// ======================================================

async function submitLead(payload, requestId) {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 25000);

  try {
    await fetch(GAS_URL, {
      method: "POST",

      mode: "no-cors",

      body: new URLSearchParams({
        ...payload,

        requestId,
      }),

      signal: controller.signal,
    });
  } catch (error) {
    console.warn("Submission response unavailable.", error);
  } finally {
    clearTimeout(timeout);
  }

  // A no-cors response cannot confirm success.
  // Verify that the lead exists in Google Sheets.

  for (let attempt = 0; attempt < 4; attempt++) {
    const result = await getLeadStatus(requestId);

    if (result === "saved") {
      return "saved";
    }

    if (result === "error") {
      return "error";
    }

    if (attempt < 3) {
      await new Promise((resolve) => {
        setTimeout(resolve, 1200);
      });
    }
  }

  return "unknown";
}

// ======================================================
// CONTACT COMPONENT
// ======================================================

export default function Contact() {
  const [form, setForm] = useState({
    ...initial,
  });

  const [errors, setErrors] = useState({});

  const [status, setStatus] = useState("idle");

  const [leadId, setLeadId] = useState("");

  const submissionRef = useRef(null);

  const sendingRef = useRef(false);

  const isSending = status === "sending";

  // ====================================================
  // HANDLE INPUT CHANGES
  // ====================================================

  const set = (key) => (e) => {
    const value = e.target.value;

    setForm((previous) => ({
      ...previous,

      [key]: value,
    }));

    setErrors((previous) => ({
      ...previous,

      [key]: undefined,
    }));

    if (
      status === "success" ||
      status === "error" ||
      status === "unconfirmed"
    ) {
      setStatus("idle");
    }
  };

  // ====================================================
  // HANDLE FORM SUBMISSION
  // ====================================================

  const onSubmit = async (e) => {
    e.preventDefault();

    // Prevent multiple simultaneous submissions

    if (sendingRef.current) return;

    // Validate all fields

    const validationErrors = validate(form);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length) {
      return;
    }

    // Check Apps Script API configuration

    if (!GAS_URL || GAS_URL.includes("YOUR_DEPLOYMENT_ID")) {
      console.error("Google Apps Script URL is not configured.");

      setStatus("error");

      return;
    }

    sendingRef.current = true;

    setStatus("sending");

    setLeadId("");

    try {
      // Prepare form data

      const payload = {
        name: form.name.trim(),

        email: form.email.trim().toLowerCase(),

        phone: form.phone.trim(),

        company: form.company.trim(),

        service: form.service,

        message: form.message.trim(),

        website: form.website,

        page: window.location.origin + window.location.pathname,
      };

      const fingerprint = JSON.stringify(payload);

      // Generate unique request ID
      // Reuse it when retrying the same enquiry

      if (
        !submissionRef.current ||
        submissionRef.current.fingerprint !== fingerprint
      ) {
        submissionRef.current = {
          fingerprint,

          requestId: crypto.randomUUID(),
        };
      }

      const requestId = submissionRef.current.requestId;

      // Submit enquiry to Google Apps Script

      const result = await submitLead(
        payload,

        requestId,
      );

      // Handle successful submission

      if (result === "saved") {
        setLeadId("STN-" + requestId);

        setStatus("success");

        setForm({
          ...initial,
        });

        setErrors({});

        submissionRef.current = null;
      } else if (result === "error") {
        setStatus("error");
      } else {
        setStatus("unconfirmed");
      }
    } catch (error) {
      console.error(
        "Contact form submission failed:",

        error,
      );

      setStatus("unconfirmed");
    } finally {
      sendingRef.current = false;
    }
  };

  // ====================================================
  // REUSABLE INPUT FIELD
  // ====================================================

  const field = (key, label, props = {}) => (
    <div>
      <label
        htmlFor={key}
        className="mb-2 block text-sm font-semibold text-forest-800"
      >
        {label}
      </label>

      <input
        id={key}
        name={key}
        value={form[key]}
        onChange={set(key)}
        disabled={isSending}
        aria-invalid={!!errors[key]}
        className="input w-full disabled:cursor-not-allowed disabled:opacity-60"
        {...props}
      />

      {errors[key] && (
        <p className="mt-1.5 text-xs font-medium text-berry">{errors[key]}</p>
      )}
    </div>
  );

  // ====================================================
  // CONTACT SECTION UI
  // ====================================================

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="container-x">
        {/* ========================================= */}
        {/* SECTION HEADING                           */}
        {/* ========================================= */}

        <SectionHeading
          eyebrow="Contact us"
          title={
            <>
              Let’s build your next{" "}
              <span className="text-gradient">food & beverage</span> project
            </>
          }
          text="Share your requirement for white labeling, contract manufacturing, R&D, machinery or consultation. Our team will get back to you within one working day."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* ======================================= */}
          {/* LEFT SIDE - CONTACT INFORMATION         */}
          {/* ======================================= */}

          <Reveal className="space-y-4 lg:col-span-2">
            {[
              {
                icon: Phone,

                label: "Call us",

                value: COMPANY.phone,

                href: COMPANY.phoneHref,
              },

              {
                icon: Mail,

                label: "Email",

                value: COMPANY_EMAIL,

                href: `mailto:${COMPANY_EMAIL}`,
              },

              {
                icon: MapPin,

                label: "Visit our unit",

                value: COMPANY.address,

                href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  COMPANY.mapsQuery,
                )}`,
              },
            ].map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.icon === MapPin ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="glass group flex items-start gap-4 rounded-2xl p-5 transition duration-300 hover:-translate-y-0.5 hover:bg-white/70"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-leaf to-teal text-white shadow-md transition duration-300 group-hover:rotate-[-8deg] group-hover:from-lime group-hover:to-leaf group-hover:text-forest-900">
                  <contact.icon size={20} />
                </span>

                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-widest text-teal">
                    {contact.label}
                  </span>

                  <span className="mt-1 block break-words font-semibold text-forest-800">
                    {contact.value}
                  </span>
                </span>
              </a>
            ))}

            {/* ===================================== */}
            {/* GOOGLE MAP                            */}
            {/* ===================================== */}

            <div className="glass overflow-hidden rounded-2xl p-1.5">
              <iframe
                title="Stoneman Food and Beverages location on Google Maps"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  COMPANY.mapsQuery,
                )}&output=embed`}
                className="h-60 w-full rounded-xl"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          {/* ======================================= */}
          {/* RIGHT SIDE - WEBSITE ENQUIRY FORM       */}
          {/* ======================================= */}

          <Reveal delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={onSubmit}
              noValidate
              className="glass-strong relative rounded-3xl p-6 sm:p-8"
            >
              {/* Hidden anti-spam honeypot */}

              <input
                type="text"
                name="website"
                value={form.website}
                onChange={set("website")}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                {/* ================================= */}
                {/* FULL NAME                         */}
                {/* ================================= */}

                {field(
                  "name",

                  "Full name *",

                  {
                    placeholder: "Your name",

                    autoComplete: "name",

                    maxLength: 120,

                    required: true,
                  },
                )}

                {/* ================================= */}
                {/* EMAIL ADDRESS                     */}
                {/* ================================= */}

                {field(
                  "email",

                  "Email *",

                  {
                    type: "email",

                    placeholder: "you@company.com",

                    autoComplete: "email",

                    maxLength: 254,

                    required: true,
                  },
                )}

                {/* ================================= */}
                {/* PHONE NUMBER                      */}
                {/* ================================= */}

                {field(
                  "phone",

                  "Phone",

                  {
                    type: "tel",

                    placeholder: "+91 98xxxxxxx",

                    autoComplete: "tel",

                    maxLength: 16,
                  },
                )}

                {/* ================================= */}
                {/* COMPANY / BRAND                   */}
                {/* ================================= */}

                {field(
                  "company",

                  "Company / Brand",

                  {
                    placeholder: "Company name",

                    autoComplete: "organization",

                    maxLength: 200,
                  },
                )}

                {/* ================================= */}
                {/* SERVICE SELECT DROPDOWN           */}
                {/* ================================= */}

                <div className="sm:col-span-2">
                  <label
                    htmlFor="service"
                    className="mb-2 block text-sm font-semibold text-forest-800"
                  >
                    I’m interested in *
                  </label>

                  <div className="relative">
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={set("service")}
                      disabled={isSending}
                      required
                      aria-invalid={!!errors.service}
                      className="input block w-full cursor-pointer appearance-none bg-white pr-12 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-60"
                      style={{
                        color: form.service ? "#174D36" : "#64748b",

                        colorScheme: "light",

                        minHeight: "48px",

                        paddingRight: "48px",
                      }}
                    >
                      {/* Default placeholder */}

                      <option
                        value=""
                        disabled
                        className="bg-white text-slate-500"
                        style={{
                          color: "#64748b",

                          backgroundColor: "#ffffff",
                        }}
                      >
                        Select your required service
                      </option>

                      {/* Available service options */}

                      {services.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-white text-forest-800"
                          style={{
                            color: "#174D36",

                            backgroundColor: "#ffffff",
                          }}
                        >
                          {option}
                        </option>
                      ))}
                    </select>

                    {/* Custom dropdown arrow */}

                    <ChevronDown
                      size={20}
                      strokeWidth={2}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-forest-800"
                    />
                  </div>

                  {errors.service && (
                    <p className="mt-1.5 text-xs font-medium text-berry">
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* ================================= */}
                {/* CUSTOMER REQUIREMENT              */}
                {/* ================================= */}

                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-forest-800"
                  >
                    Your requirement *
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={set("message")}
                    disabled={isSending}
                    required
                    maxLength={3000}
                    aria-invalid={!!errors.message}
                    className="input w-full resize-none disabled:cursor-not-allowed disabled:opacity-60"
                    placeholder="Product type, quantity, packaging, timeline…"
                  />

                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-berry">
                      {errors.message || ""}
                    </p>

                    <span className="text-xs text-slate-500">
                      {form.message.length}/3000
                    </span>
                  </div>
                </div>
              </div>

              {/* =================================== */}
              {/* SUBMIT BUTTON                       */}
              {/* =================================== */}

              <FlipButton
                type="submit"
                disabled={isSending}
                icon={isSending ? Loader2 : Send}
                className="mt-7 w-full sm:w-auto"
              >
                {isSending ? "Sending…" : "Send Enquiry"}
              </FlipButton>

              {/* =================================== */}
              {/* STATUS MESSAGES                     */}
              {/* =================================== */}

              <AnimatePresence>
                {/* LOADING MESSAGE */}

                {status === "sending" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="mt-5 flex items-center gap-3 rounded-xl bg-leaf/10 p-4 text-sm font-medium text-forest"
                  >
                    <Loader2 size={20} className="shrink-0 animate-spin" />

                    <p>Submitting your enquiry...</p>
                  </motion.div>
                )}

                {/* SUCCESS MESSAGE */}

                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="mt-5 flex items-start gap-3 rounded-xl bg-leaf/15 p-4 text-sm font-medium text-forest"
                  >
                    <CheckCircle2 size={22} className="mt-0.5 shrink-0" />

                    <div className="min-w-0">
                      <p className="font-bold">
                        Enquiry submitted successfully!
                      </p>

                      <p className="mt-1 leading-relaxed">
                        Thank you for contacting Stoneman Food and Beverages.
                        Our team will get back to you shortly.
                      </p>

                      <p className="mt-2 break-all text-xs">
                        Reference ID: {leadId}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* ERROR MESSAGE */}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="mt-5 flex items-start gap-3 rounded-xl bg-berry/10 p-4 text-sm font-medium text-berry"
                  >
                    <AlertCircle size={20} className="mt-0.5 shrink-0" />

                    <div>
                      <p className="font-bold">
                        Unable to submit your enquiry.
                      </p>

                      <p className="mt-1">
                        Please try again or contact us directly.
                      </p>

                      <a
                        href={`mailto:${COMPANY_EMAIL}`}
                        className="mt-2 block break-all underline"
                      >
                        {COMPANY_EMAIL}
                      </a>
                    </div>
                  </motion.div>
                )}

                {/* UNCONFIRMED SUBMISSION MESSAGE */}

                {status === "unconfirmed" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
                  >
                    <AlertCircle size={20} className="mt-0.5 shrink-0" />

                    <div>
                      <p className="font-bold">
                        Submission could not be confirmed.
                      </p>

                      <p className="mt-1">
                        Your enquiry may have been received. Please retry using
                        the same details or contact our team directly.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* CONTACT FORM FOOTER */}

              <p className="mt-5 text-xs leading-relaxed text-slate-500">
                By submitting this form, you agree to be contacted by Stoneman
                Food and Beverages regarding your enquiry.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
