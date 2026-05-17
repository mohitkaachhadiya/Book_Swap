import React, { useContext, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Appcontex } from "../contex/Appcontex";
import { authService } from "../services/authService";
import { isStrongPassword } from "../utils/passwordValidation";

const Login = () => {
  const { setuser, setisLogin } = useContext(Appcontex);
  const navigate = useNavigate();
  const [formType, setFormType] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", contactInfo: "" });
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isStrongPassword(form.password)) {
      toast.error("Password must include uppercase, lowercase, number, special character, and 8+ characters.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = formType === "signup"
        ? form
        : { email: form.email, password: form.password };
      const { data } = formType === "signup"
        ? await authService.register(payload)
        : await authService.login(payload);

      if (data.success) {
        toast.success(data.message);
        setuser(data.user);
        setisLogin(true);
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/home");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-background">
      <div className="login-cardd">
        <h2>{formType === "signup" ? "Create an Account" : "Welcome Back"}</h2>
        <form onSubmit={handleSubmit}>
          {formType === "signup" && (
            <>
              <input value={form.name} type="text" onChange={(e) => updateField("name", e.target.value)} placeholder="Name" required className="login-input" />
              <input value={form.contactInfo} type="text" onChange={(e) => updateField("contactInfo", e.target.value)} placeholder="Contact Number" required className="login-input" />
            </>
          )}
          <input type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} placeholder="Email" required className="login-input" />
          <input type="password" value={form.password} onChange={(e) => updateField("password", e.target.value)} placeholder="Password" required className="login-input" />
          <button disabled={submitting} type="submit" className="login-button">
            {submitting ? "Please wait..." : formType === "signup" ? "Sign Up" : "Log In"}
          </button>
        </form>
        <div className="login-footer">
          {formType === "signup" ? (
            <p>Already have an account? <span onClick={() => setFormType("login")} style={{ color: "#561f56ff", cursor: "pointer", fontWeight: "bold", textDecoration: "underline" }}>Log In</span></p>
          ) : (
            <p>Don't have an account? <span onClick={() => setFormType("signup")} style={{ color: "#561f56ff", cursor: "pointer", fontWeight: "bold", textDecoration: "underline" }}>Sign Up</span></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
