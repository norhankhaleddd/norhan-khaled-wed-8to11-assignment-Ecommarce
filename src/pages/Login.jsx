import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import FormInput from "../components/FormInput";
import { useAuth } from "../context/AuthContext";
import { loginUser, getErrorMessage } from "../api/api";
import { isValidEmail } from "../utils/helpers";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};
    if (!isValidEmail(form.email)) newErrors.email = "Enter a valid email";
    if (form.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await loginUser(form);
      login(res.data.token, res.data.user);
      toast.success("Welcome back!");
      // go back to the page the user wanted, or to the home page
      const from = location.state && location.state.from;
      navigate(from || "/");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
    setLoading(false);
  }

  return (
    <div className="form-box">
      <h3 className="text-center mb-4">Login</h3>

      <form onSubmit={handleSubmit} noValidate>
        <FormInput label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} />
        <FormInput label="Password" name="password" type="password" value={form.password} onChange={handleChange} error={errors.password} />

        <div className="d-flex justify-content-between align-items-center">
          <Link to="/forgot-password" className="text-main">Forgot password?</Link>
          <button className="btn btn-main px-4" disabled={loading}>
            {loading ? <span className="spinner-border spinner-border-sm"></span> : "Login"}
          </button>
        </div>
      </form>

      <p className="text-center mt-4 mb-0">
        Don't have an account? <Link to="/register" className="text-main">Register</Link>
      </p>
    </div>
  );
}

export default Login;
