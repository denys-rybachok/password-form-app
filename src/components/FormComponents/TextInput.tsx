import React, { useState } from "react";
import EyeIcon from "../ResetPasswordForm/EyeIcon";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  isPassword?: boolean;
}

const TextInput: React.FC<FormInputProps> = ({
  label,
  error,
  isPassword = false,
  ...props
}) => {
  const [show, setShow] = useState(false);

  const inputStyle: React.CSSProperties = {
    padding: isPassword ? "10px 40px 10px 10px" : "10px",
    marginTop: 4,
    borderRadius: 6,
    width: "340px",
    border: error ? "1px solid #e5484d" : "1px solid #ccc",
  };

  const iconStyle: React.CSSProperties = {
    position: "absolute",
    right: 10,
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    width: 20,
    height: 20,
    color: "#666",
  };

  return (
    <div style={{ marginTop: 12 }}>
      <label
        style={{
          fontSize: 14,
          display: "block",
          textAlign: "left",
          marginBottom: 4,
        }}
      >
        {label}
      </label>
      <div style={{ position: "relative" }}>
        <input
          type={
            isPassword ? (show ? "text" : "password") : props.type || "text"
          }
          style={inputStyle}
          {...props}
        />
        {isPassword && (
          <EyeIcon
            isOpen={show}
            onClick={() => setShow((p) => !p)}
            style={iconStyle}
          />
        )}
      </div>
      {error && (
        <p
          style={{
            color: "#e5484d",
            display: "block",
            textAlign: "left",
            fontSize: 13,
            marginTop: 4,
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default TextInput;
