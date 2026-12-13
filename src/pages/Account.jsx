import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import FormInput from "../components/FormInput";
import { useAuth } from "../context/AuthContext";
import {
  updateMe,
  getAddresses,
  addAddress,
  removeAddress,
  getErrorMessage,
} from "../api/api";
import { isValidEmail, isValidEgyptPhone } from "../utils/helpers";

function Account() {
  const { user, updateUser } = useAuth();

  /* ---------- Profile ---------- */
  const [profile, setProfile] = useState({
    name: (user && user.name) || "",
    email: (user && user.email) || "",
    phone: "",
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [savingProfile, setSavingProfile] = useState(false);

  function handleProfileChange(e) {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  }

  async function handleProfileSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    if (profile.name.trim().length < 3) newErrors.name = "Name must be at least 3 characters";
    if (!isValidEmail(profile.email)) newErrors.email = "Enter a valid email";
    if (!isValidEgyptPhone(profile.phone)) newErrors.phone = "Enter a valid Egyptian phone number";
    setProfileErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSavingProfile(true);
    try {
      const res = await updateMe(profile);
      if (res.data.user) {
        updateUser({ ...user, ...res.data.user });
      }
      toast.success("Profile updated");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
    setSavingProfile(false);
  }

  /* ---------- Addresses ---------- */
  const [addresses, setAddresses] = useState([]);
  const [addressForm, setAddressForm] = useState({ name: "", details: "", phone: "", city: "" });
  const [addressErrors, setAddressErrors] = useState({});
  const [savingAddress, setSavingAddress] = useState(false);

  async function loadAddresses() {
    try {
      const res = await getAddresses();
      setAddresses(res.data.data || []);
    } catch (err) {
      setAddresses([]);
    }
  }

  useEffect(function () {
    loadAddresses();
  }, []);

  function handleAddressChange(e) {
    setAddressForm({ ...addressForm, [e.target.name]: e.target.value });
  }

  async function handleAddressSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    if (addressForm.name.trim() === "") newErrors.name = "Give the address a name (Home, Work...)";
    if (addressForm.details.trim().length < 5) newErrors.details = "Enter the address details";
    if (!isValidEgyptPhone(addressForm.phone)) newErrors.phone = "Enter a valid Egyptian phone number";
    if (addressForm.city.trim() === "") newErrors.city = "City is required";
    setAddressErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSavingAddress(true);
    try {
      await addAddress(addressForm);
      toast.success("Address added");
      setAddressForm({ name: "", details: "", phone: "", city: "" });
      loadAddresses();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
    setSavingAddress(false);
  }

  async function handleRemoveAddress(id) {
    try {
      await removeAddress(id);
      toast.success("Address removed");
      setAddresses(addresses.filter((a) => a._id !== id));
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  return (
    <>
      <h2 className="mb-4">My Account</h2>

      <div className="row g-4">
        {/* Profile */}
        <div className="col-12 col-lg-6">
          <div className="border rounded p-4 h-100">
            <h5 className="mb-3">Profile</h5>
            <form onSubmit={handleProfileSubmit} noValidate>
              <FormInput label="Name" name="name" value={profile.name} onChange={handleProfileChange} error={profileErrors.name} />
              <FormInput label="Email" name="email" type="email" value={profile.email} onChange={handleProfileChange} error={profileErrors.email} />
              <FormInput label="Phone" name="phone" type="tel" value={profile.phone} onChange={handleProfileChange} error={profileErrors.phone} placeholder="01012345678" />
              <div className="d-flex gap-2 flex-wrap">
                <button className="btn btn-main" disabled={savingProfile}>
                  {savingProfile ? "Saving..." : "Save changes"}
                </button>
                <Link to="/change-password" className="btn btn-outline-main">Change password</Link>
              </div>
            </form>
          </div>
        </div>

        {/* Addresses */}
        <div className="col-12 col-lg-6">
          <div className="border rounded p-4 h-100">
            <h5 className="mb-3">My addresses</h5>

            {addresses.length === 0 ? (
              <p className="text-muted">You have no saved addresses.</p>
            ) : (
              addresses.map(function (a) {
                return (
                  <div key={a._id} className="d-flex justify-content-between align-items-start border rounded p-2 mb-2">
                    <div className="small">
                      <strong>{a.name}</strong>
                      <div>{a.details}, {a.city}</div>
                      <div className="text-muted">{a.phone}</div>
                    </div>
                    <button className="btn btn-link text-danger p-0" onClick={() => handleRemoveAddress(a._id)}>
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                );
              })
            )}

            <hr />
            <h6>Add a new address</h6>
            <form onSubmit={handleAddressSubmit} noValidate>
              <FormInput label="Name" name="name" value={addressForm.name} onChange={handleAddressChange} error={addressErrors.name} placeholder="Home" />
              <FormInput label="Details" name="details" value={addressForm.details} onChange={handleAddressChange} error={addressErrors.details} />
              <FormInput label="Phone" name="phone" type="tel" value={addressForm.phone} onChange={handleAddressChange} error={addressErrors.phone} />
              <FormInput label="City" name="city" value={addressForm.city} onChange={handleAddressChange} error={addressErrors.city} />
              <button className="btn btn-main" disabled={savingAddress}>
                {savingAddress ? "Adding..." : "Add address"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Account;
