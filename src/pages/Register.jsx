import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import FormInput from "../components/FormInput";
import { registerUser, getErrorMessage } from "../api/api";
import { isValidEmail, isValidEgyptPhone } from "../utils/helpers";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    rePassword: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};
    if (form.name.trim().length < 3) newErrors.name = "Name must be at least 3 characters";
    if (!isValidEmail(form.email)) newErrors.email = "Enter a valid email";
    if (form.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (form.rePassword !== form.password) newErrors.rePassword = "Passwords do not match";
    if (!isValidEgyptPhone(form.phone)) newErrors.phone = "Enter a valid Egyptian phone number (01xxxxxxxxx)";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await registerUser({ ...form, name: form.name.trim() });
      toast.success("Account created, please login");
      navigate("/login");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
    setLoading(false);
  }

  return (
    <div className="form-box">
      <h3 className="text-center mb-4">Register Now</h3>

      <form onSubmit={handleSubmit} noValidate>
        <FormInput label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
        <FormInput label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} />
        <FormInput label="Password" name="password" type="password" value={form.password} onChange={handleChange} error={errors.password} />
        <FormInput label="Confirm password" name="rePassword" type="password" value={form.rePassword} onChange={handleChange} error={errors.rePassword} />
        <FormInput label="Phone" name="phone" type="tel" value={form.phone} onChange={handleChange} error={errors.phone} placeholder="01012345678" />

        <button className="btn btn-main w-100" disabled={loading}>
          {loading ? <span className="spinner-border spinner-border-sm"></span> : "Register"}
        </button>
      </form>

      <p className="text-center mt-4 mb-0">
        Already have an account? <Link to="/login" className="text-main">Login</Link>
      </p>
    </div>
  );
}

export default Register;
