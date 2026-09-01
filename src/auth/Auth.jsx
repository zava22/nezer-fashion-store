import { useEffect, useState } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import "./Auth.css";

export default function Auth() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, login, register, verify, sendCode } = useAuth();
  const { t } = useLanguage();
  const [mode, setMode] = useState(searchParams.get("mode") === "register" ? "register" : "login");
  const [emailForVerification, setEmailForVerification] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "", phone: "", telegramUsername: "" });
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) navigate("/account", { replace: true });
  }, [user, navigate]);
  if (user) return null;

  const setField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      if (mode === "login") {
        const result = await login({ email: form.email, password: form.password });
        if (result.success) navigate("/account");
      } else if (mode === "register") {
        const result = await register(form);
        setEmailForVerification(result.email);
        setMode("verify");
        setMessage(result.message);
      } else {
        await verify({ email: emailForVerification, code });
        navigate("/account");
      }
    } catch (submitError) {
      if (submitError.payload?.requiresVerification) {
        setEmailForVerification(submitError.payload.email);
        setMode("verify");
      }
      setError(submitError.message);
    } finally {
      setLoading(false);
    }
  };

  const sendNewCode = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await sendCode({ email: emailForVerification });
      setMessage(result.message);
    } catch (sendCodeError) {
      setError(sendCodeError.message);
    } finally {
      setLoading(false);
    }
  };

  const title = mode === "verify" ? t("auth.verifyTitle") : mode === "login" ? t("auth.welcome") : t("auth.createTitle");
  return (
    <div className="auth-container">
      <Link className="auth-brand" to="/">NEZÉR<span>.</span></Link>
      <div className="auth-card">
        <span className="label">NEZÉR / {mode === "verify" ? t("auth.verification") : t("auth.account")}</span>
        <h1 className="auth-title">{title}</h1>
        <p className="auth-intro">
          {mode === "verify" ? t("auth.verifyIntro", { email: emailForVerification }) : t("auth.intro")}
        </p>
        {error && <div className="auth-message auth-message--error" role="alert">{error}</div>}
        {message && <div className="auth-message auth-message--success"><Check size={16} />{message}</div>}
        <form className="auth-form" onSubmit={submit}>
          {mode === "register" && (
            <>
              <input name="name" placeholder={t("auth.fullName")} value={form.name} onChange={setField} required />
              <input name="phone" type="tel" placeholder={t("common.phone")} value={form.phone} onChange={setField} required />
              <input name="telegramUsername" placeholder="@telegram_username" value={form.telegramUsername} onChange={setField} required />
            </>
          )}
          {mode === "verify" ? (
            <input name="code" inputMode="numeric" pattern="[0-9]{6}" maxLength="6" placeholder={t("auth.codePlaceholder")} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))} required />
          ) : (
            <>
              <input name="email" type="email" placeholder={t("common.email")} value={form.email} onChange={setField} required />
              <input name="password" type="password" minLength="8" placeholder={t("common.password")} value={form.password} onChange={setField} required />
              {mode === "register" && <input name="confirmPassword" type="password" minLength="8" placeholder={t("common.confirmPassword")} value={form.confirmPassword} onChange={setField} required />}
            </>
          )}
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? <LoaderCircle className="auth-spinner" size={17} /> : <><span>{mode === "verify" ? t("auth.verifyEmail") : mode === "login" ? t("actions.logIn") : t("actions.createAccount")}</span><ArrowRight size={17} /></>}
          </button>
        </form>
        {mode === "verify" ? (
          <button type="button" className="auth-link-button" onClick={sendNewCode} disabled={loading}>{t("auth.sendNewCode")}</button>
        ) : (
          <div className="auth-switch">
            {mode === "login" ? t("auth.newToNezer") : t("auth.alreadyAccount")}
            <button type="button" onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); setMessage(""); }}>
              {mode === "login" ? t("actions.createAccount") : t("actions.logIn")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}