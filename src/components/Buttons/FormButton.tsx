import React from "react";

interface FormButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isSubmitting?: boolean;
  isValid?: boolean;
  children: React.ReactNode;
}

const FormButton: React.FC<FormButtonProps> = ({
  isSubmitting = false,
  isValid = true,
  children,
  style,
  ...rest
}) => {
  const disabled = isSubmitting || !isValid;

  const defaultStyle: React.CSSProperties = {
    marginTop: 25,
    width: "100%",
    padding: "12px",
    borderRadius: 8,
    background: disabled ? "#cdd3e0" : "#4c6fff",
    border: "none",
    fontSize: 16,
    color: disabled ? "#7d8597" : "#fff",
    cursor: disabled ? "not-allowed" : "pointer",
    boxShadow: disabled ? "none" : "0 4px 12px rgba(76,111,255,0.4)",
    transition: "all 0.25s ease",
    ...style,
  };

  return (
    <button type="submit" disabled={disabled} style={defaultStyle} {...rest}>
      {isSubmitting ? "Processing..." : children}
    </button>
  );
};

export default FormButton;
