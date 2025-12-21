import { useLocation, useNavigate } from "react-router";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ForgotPassword() {
  const location = useLocation();
  const navigate = useNavigate();

  // 👇 get email passed from login
  const [email, setEmail] = useState(location.state?.email || "");

  const handleReset = (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    toast.success("Password reset email sent!");

    // ✅ Redirect to Gmail
    window.location.href = "https://mail.google.com";
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 shadow-xl rounded-xl">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Forgot Password
        </h2>

        <form onSubmit={handleReset} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-md px-3 py-2"
              required
            />
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded-md">
            Reset Password
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-full text-blue-600 mt-2"
          >
            Back to Login
          </button>
        </form>
      </div>
    </div>
  );
}
