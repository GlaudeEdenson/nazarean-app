import Loading from "../Loading/Loading";

interface props {
  text?: string;
  onclick?: () => void;
  className?: string;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export default function SecondaryButton({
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
      className={`btn btn-secondary text-black font-bold  ${className || ""}`}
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
