import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import FormInput from "../components/FormInput";
import { useAuth } from "../context/AuthContext";
import { changePassword, getErrorMessage } from "../api/api";

function ChangePassword() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ currentPassword: "", password: "", rePassword: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};
    if (form.currentPassword === "") newErrors.currentPassword = "Enter your current password";
    if (form.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (form.rePassword !== form.password) newErrors.rePassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await changePassword(form);
      // the API sends a new token after changing the password
      if (res.data.token) {
        login(res.data.token);
      }
      toast.success("Password changed successfully");
      navigate("/account");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
    setLoading(false);
  }

  return (
    <div className="form-box">
      <h3 className="text-center mb-4">Change Password</h3>

      <form onSubmit={handleSubmit} noValidate>
        <FormInput label="Current password" name="currentPassword" type="password" value={form.currentPassword} onChange={handleChange} error={errors.currentPassword} />
        <FormInput label="New password" name="password" type="password" value={form.password} onChange={handleChange} error={errors.password} />
        <FormInput label="Confirm new password" name="rePassword" type="password" value={form.rePassword} onChange={handleChange} error={errors.rePassword} />

        <button className="btn btn-main w-100" disabled={loading}>
          {loading ? <span className="spinner-border spinner-border-sm"></span> : "Change password"}
        </button>
      </form>
    </div>
  );
}

export default ChangePassword;
