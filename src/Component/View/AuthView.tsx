import LoginForm from "../Auth/LoginForm";
import loginBackground from "@/src/assets/images/login.jpg";

function AuthView() {
  return (
    <div
      className="flex items-center justify-center h-screen w-full p-4 bg-center bg-cover bg-no-repeat"
      style={{ backgroundImage: `url("${loginBackground.src}")` }}
    >
      <LoginForm />
    </div>
  );
}

export default AuthView;
