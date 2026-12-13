// One input with a label and an error message under it
function FormInput({ label, name, type, value, onChange, error, placeholder }) {
  return (
    <div className="mb-3">
      <label htmlFor={name} className="form-label fw-semibold">{label}</label>
      <input
        id={name}
        name={name}
        type={type || "text"}
        className={"form-control" + (error ? " is-invalid" : "")}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}

export default FormInput;
