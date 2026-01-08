import { useState } from "react";
import { Link } from "react-router-dom";
import InputFeild from "../components/InputFeild";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({ email: "", password: "" });

  const validate = (data) => {
    const newErrors = { email: "", password: "" };

   
    if (!data.email) {
      newErrors.email = "Please enter correct username";
    } 
    else if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(data.email)) {
      newErrors.email = "Please enter a valid email";
    }

     
    if (!data.password) {
      newErrors.password = "Please enter password";
    }

    setErrors(newErrors);
    return Object.values(newErrors).every((err) => err === "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate(formData)) {
       
      console.log("Form submitted:", formData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
     
    setErrors({})
  };

  return (
    <div className="mx-auto max-w-md">
      <h2 className="text-2xl font-semibold mb-6">Login</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block font-bold text-sm mb-1">Email</label>
           <InputFeild 
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com" />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>
         
        <div>
          <label className="block font-bold text-sm mb-1">Password</label>
           <InputFeild type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full rounded border px-3 py-2 focus:outline-none focus:ring"
            placeholder="••••••••" />

          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password}</p>
          )}
        </div>
        <button
          type="submit"
          className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          Login
        </button>
      </form>

      <div className="mt-4 text-sm">
        <Link to="/forgot-password" className="text-blue-600 hover:underline">
          forgot-password
        </Link>
      </div>
    </div>
  );
}
