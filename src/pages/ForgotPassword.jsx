import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import FormInput from "../components/FormInput";
import { forgotPassword, verifyResetCode, resetPassword, getErrorMessage } from "../api/api";
import { isValidEmail } from "../utils/helpers";

// 3 steps: 1) enter email  2) enter the code from the email  3) new password
function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleEmail(e) {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Enter a valid email");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await forgotPassword(email);
      toast.success(res.data.message || "Reset code sent to your email");
      setStep(2);
    } catch (err) {
      setError(getErrorMessage(err));
    }
    setLoading(false);
  }

  async function handleCode(e) {
    e.preventDefault();
    if (code.trim() === "") {
      setError("Enter the reset code");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await verifyResetCode(code.trim());
      toast.success("Code verified");
      setStep(3);
    } catch (err) {
      setError(getErrorMessage(err));
    }
    setLoading(false);
  }

  async function handleNewPassword(e) {
    e.preventDefault();
    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await resetPassword(email, newPassword);
      toast.success("Password changed, please login");
      navigate("/login");
    } catch (err) {
      setError(getErrorMessage(err));
    }
    setLoading(false);
  }

  return (
    <div className="form-box">
      <h3 className="text-center mb-2">Forgot Password</h3>
      <p className="text-center text-muted">Step {step} of 3</p>

      {error && <div className="alert alert-danger py-2">{error}</div>}

      {step === 1 && (
        <form onSubmit={handleEmail} noValidate>
          <FormInput label="Your email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="btn btn-main w-100" disabled={loading}>
            {loading ? <span className="spinner-border spinner-border-sm"></span> : "Send reset code"}
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleCode} noValidate>
          <FormInput label="Reset code" name="code" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Code from your email" />
          <button className="btn btn-main w-100" disabled={loading}>
            {loading ? <span className="spinner-border spinner-border-sm"></span> : "Verify code"}
          </button>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={handleNewPassword} noValidate>
          <FormInput label="New password" name="newPassword" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
          <button className="btn btn-main w-100" disabled={loading}>
            {loading ? <span className="spinner-border spinner-border-sm"></span> : "Reset password"}
          </button>
        </form>
      )}

      <p className="text-center mt-4 mb-0">
        <Link to="/login" className="text-main">Back to login</Link>
      </p>
    </div>
  );
}

export default ForgotPassword;
