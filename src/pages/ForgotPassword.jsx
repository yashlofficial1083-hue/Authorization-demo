import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputFeild";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const handleVerify = () => {
    if (email && otp) {
      navigate("/set-password", { state: { email, otp } });
    } else {
      alert("Please enter email and OTP");
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <h2 className="text-2xl font-semibold mb-6">Forgot Password</h2>

       
        <form className="space-y-4"  >
          <InputField
            label="Email"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          <button
            type="submit"
            className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
             
          >
             Send OTP
          </button>
        </form>
      

      
        <form className="space-y-4"  >
          <div className="flex gap-2">
            <div className="flex-1">
              <InputField
                label="Enter OTP"
                type="text"
                name="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="000000"
              />
            </div>
            <button
              type="button"
              className="mt-6 rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-50"
              onClick={handleVerify}
            >
              Verify
            </button>
          </div>

          <button
            type="button"
             
            className="w-full rounded bg-gray-600 px-4 py-2 text-white hover:bg-gray-700 disabled:opacity-50"
             
          > Resend OTP
           
          </button>
        </form>
      

       
         
       
    </div>
  );
}
