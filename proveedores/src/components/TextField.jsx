import "./TextField.css";

export default function TextField({ id, label, value, onChange, type = "text", autoComplete, action }) {
  return (
    <div className="text-field">
      <label htmlFor={id}>{label}</label>
      <div className="text-field-box">
        <input id={id} name={id} type={type} value={value} autoComplete={autoComplete}
          onChange={(event) => onChange(event.target.value)} />
        {action}
      </div>
    </div>
  );
}
