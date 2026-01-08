import { useState } from "react";
import InputFeild from "../components/InputFeild";

export default function Register() { 

  //   const [formData, setFormData] = useState({ email: "", password: "" });
  // const [errors, setErrors] = useState({ email: "", password: "" });

  // const validate = (data) => {
  //   const newErrors = { email: "", password: "" };

   
  //   if (!data.email) {
  //     newErrors.email = "Please enter correct username";
  //   } else if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(data.email)) {
  //     newErrors.email = "Please enter a valid email";
  //   }

     
  //   if (!data.password) {
  //     newErrors.password = "Please enter password";
  //   }

  //   setErrors(newErrors);
  //   return Object.values(newErrors).every((err) => err === "");
  // };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   if (validate(formData)) {
       
  //     console.log("Form submitted:", formData);
  //   }
  // };

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData((prev) => ({ ...prev, [name]: value }));
     
  //   setErrors({})
  // };


  return (
    <div className="mx-auto max-w-md">
      <h2 className="text-2xl font-semibold mb-6">Register</h2>
      <form   className="space-y-4">
        <div>
          <label className="block font-bold text-sm mb-1">Your Name</label>
           <InputFeild type="text" 
            className="w-full rounded border px-3 py-2 focus:outline-none focus:ring"
            placeholder="Your name"/>
        </div>
        <div>
          <label className="block font-bold text-sm mb-1">Email</label>
           <InputFeild  type="email" 
            className="w-full rounded border px-3 py-2 focus:outline-none focus:ring"
            placeholder="you@example.com"/>
        </div>
        <div>
          <label className="block font-bold text-sm mb-1">Password</label>
           <InputFeild type="password" 
            className="w-full rounded border px-3 py-2 focus:outline-none focus:ring"
            placeholder="••••••••"/>
        </div>
        <div> 
            <label className="block font-bold text-sm mb-1">Confirm Password</label>
            <InputFeild type="password" 
            className="w-full rounded border px-3 py-2 focus:outline-none focus:ring"
            placeholder="••••••••"/>
        </div>
        <button
          type="submit"
          className="w-full rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-50"
           
        >
          Register
        </button>
      </form>

    </div>
  );
}
