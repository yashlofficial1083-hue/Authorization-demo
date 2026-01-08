import { useNavigate } from "react-router-dom";
import InputField from "../components/InputFeild";


export default function SetPassword() {
  
  const navigate = useNavigate();
  const handleChange=()=>{
    navigate("/")
  }

  return (
    <div className="mx-auto max-w-md">
      <h2 className="text-2xl font-semibold mb-6">Set New Password</h2>

      <form className="space-y-4"  >
         <label className="block font-bold text-sm mb-1">  Password</label>

        <InputField
          label="New Password"
          type="password"
          name="newPassword"
          
        />
         <label className="block font-bold text-sm mb-1">Confirm Password</label>

        <InputField
          label="Confirm Password"
          type="password"
          name="confirmPassword"
           
        />

        <button onClick={ handleChange}
          type="submit"
          className="w-full rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-50"
          
        >
           set Password
        </button>
      </form>
    </div>
  );
}
