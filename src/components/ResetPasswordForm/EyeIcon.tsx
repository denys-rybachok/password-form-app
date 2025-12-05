interface EyeIconProps {
  isOpen: boolean;
  onClick: () => void;
  style?: React.CSSProperties;
}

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

const EyeIcon: React.FC<EyeIconProps> = ({ isOpen, onClick }) => {
  return (
    <svg
      onClick={onClick}
      style={iconStyle}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      {isOpen ? (
        <>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"
          />
          <circle
            cx="12"
            cy="12"
            r="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.7}
          d="M3 3l18 18M10.584 10.59A3 3 0 0113.41 13.41M6.56 6.56A9.77 9.77 0 003 12s3 7 9 7a9.77 9.77 0 006.44-2.56M17.44 17.44A9.77 9.77 0 0021 12s-3-7-9-7c-1.98 0-3.77.56-5.29 1.52"
        />
      )}
    </svg>
  );
};

export default EyeIcon;
