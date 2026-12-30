import { useMemo, useState } from "react";

const RequiredStar = () => (
  <span style={{ color: "var(--ifm-color-danger)" }}>*</span>
);

// The settings of the container, from static/config.js
const settings = () => (typeof window === "undefined" ? {} : window.INEUMANN_CONFIG ?? {});

const CWCloudContactForm = ({
  apiBaseUrl = settings().apiUrl,
  formId = settings().contactFormId,
  endpointPath = "/v1/contactreq",
  nameLabel = "Nom",
  namePlaceHolder = "Votre nom",
  firstNameLabel = "Prénom",
  firstNamePlaceHolder = "Votre prénom",
  emailLabel = "Email",
  emailPlaceHolder = "Votre adresse email",
  subjectLabel = "Sujet",
  subjectPlaceHolder = "Sujet de votre message",
  messageLabel = "Message",
  messagePlaceHolder = "Votre message...",
  sendButtonLabel = "Envoyer",
  sendingLabel = "Envoi en cours...",
  successLabel = "Message envoyé",
  failureLabel = "Erreur pendant l'envoi",
  formIdIsRequiredLabel = "Le formulaire n'est pas encore configuré",
  apiBaseUrlIsRequiredLabel = "Le formulaire n'est pas encore configuré",
  invalidEmailLabel = "Email invalide",
  requiredFieldsLabel = "Champs obligatoires manquants",
  className = ""
}) => {
  const [form, setForm] = useState({
    firstname: "",
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const endpoint = useMemo(() => {
    const base = (apiBaseUrl || "").replace(/\/+$/, ""); // trim trailing slash
    const path = endpointPath.startsWith("/") ? endpointPath : `/${endpointPath}`;
    return `${base}${path}`;
  }, [apiBaseUrl, endpointPath]);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const onChange = (key) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validateRequired = () => {
    const missing = [];
    if (!form.email.trim()) missing.push(emailLabel);
    if (!form.subject.trim()) missing.push(subjectLabel);
    if (!form.message.trim()) missing.push(messageLabel);

    if (missing.length > 0) {
      return `${requiredFieldsLabel}: ${missing.join(", ")}`;
    }
    return "";
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formId) {
      setStatus("error");
      setErrorMsg(formIdIsRequiredLabel);
      return;
    }
    if (!apiBaseUrl) {
      setStatus("error");
      setErrorMsg(apiBaseUrlIsRequiredLabel);
      return;
    }

    const requiredError = validateRequired();
    if (requiredError) {
      setStatus("error");
      setErrorMsg(requiredError);
      return;
    }

    if (!isValidEmail(form.email.trim())) {
      setStatus("error");
      setErrorMsg(invalidEmailLabel);
      return;
    }

    setStatus("sending");

    const payload = {
      id: formId,
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
      name: form.name.trim(),
      firstname: form.firstname.trim()
    };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let bodyText = "";
      try {
        bodyText = await res.text();
      } catch (_) {}

      if (!res.ok) {
        const details = bodyText ? ` — ${bodyText.slice(0, 500)}` : "";
        throw new Error(`Erreur API (${res.status})${details}`);
      }

      setStatus("success");
      setForm((prev) => ({
        ...prev,
        message: "",
      }));
    } catch (err) {
      setStatus("error");
      setErrorMsg(err?.message || failureLabel);
    }
  };

  const sending = status === "sending";

  return (
    <div className={`cwc-form-card ${className}`}>
      <form onSubmit={onSubmit} className="cwc-form" noValidate>
        <div className="cwc-form-row">
          <label className="cwc-field">
            <span className="cwc-field-label">{firstNameLabel}</span>
            <input
              type="text"
              className="cwc-field-input"
              value={form.firstname}
              onChange={onChange("firstname")}
              placeholder={firstNamePlaceHolder}
              autoComplete="given-name"
            />
          </label>

          <label className="cwc-field">
            <span className="cwc-field-label">{nameLabel}</span>
            <input
              type="text"
              className="cwc-field-input"
              value={form.name}
              onChange={onChange("name")}
              placeholder={namePlaceHolder}
              autoComplete="family-name"
            />
          </label>
        </div>

        <label className="cwc-field">
          <span className="cwc-field-label">{emailLabel}<RequiredStar /></span>
          <input
            type="email"
            className="cwc-field-input"
            value={form.email}
            onChange={onChange("email")}
            placeholder={emailPlaceHolder}
            autoComplete="email"
            required
          />
        </label>

        <label className="cwc-field">
          <span className="cwc-field-label">{subjectLabel}<RequiredStar /></span>
          <input
            type="text"
            className="cwc-field-input"
            value={form.subject}
            onChange={onChange("subject")}
            placeholder={subjectPlaceHolder}
            required
          />
        </label>

        <label className="cwc-field">
          <span className="cwc-field-label">{messageLabel}<RequiredStar /></span>
          <textarea
            className="cwc-field-input cwc-field-textarea"
            value={form.message}
            onChange={onChange("message")}
            placeholder={messagePlaceHolder}
            required
            rows={6}
          />
        </label>

        {status === "success" && (
          <div className="cwc-form-alert cwc-form-alert-success" role="status">{successLabel}</div>
        )}
        {status === "error" && (
          <div className="cwc-form-alert cwc-form-alert-error" role="alert">{errorMsg || failureLabel}</div>
        )}

        <div className="cwc-form-actions">
          <button type="submit" className="cwc-form-submit" disabled={sending}>
            {sending ? (
              <span className="cwc-form-spinner" aria-hidden="true" />
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m22 2-7 20-4-9-9-4z" />
                <path d="M22 2 11 13" />
              </svg>
            )}
            {sending ? sendingLabel : sendButtonLabel}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CWCloudContactForm;
