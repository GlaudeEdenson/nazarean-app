import Loading from "../Loading/Loading";

interface props {
  text?: string;
  onclick?: () => void;
  className?: string;
  loading?: boolean;
  icon?: React.ReactNode;
  type?: "button" | "submit" | "reset";
  iconPosition?: "left" | "right";
}

function PrimaryButton({
  text,
  onclick,
  className,
  loading,
  type,
  icon,
  iconPosition,
}: props) {
  return (
    <button
      className={`btn btn-primary font-bold ${className || ""}`}
      onClick={onclick}
      disabled={loading}
      type={type || "button"}
    >
      {iconPosition === "left" && icon}
      {text}
      {iconPosition === "right" && icon}
      {loading && <Loading />}
    </button>
  );
}

export default PrimaryButton;
