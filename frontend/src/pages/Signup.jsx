import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";

import toast from "react-hot-toast";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const { signup, isSigningUp } = useAuthStore();

  const validateForm = () => {
    if (!formData.fullName.trim()) return toast.error("Full name is required");
    if (!formData.email.trim()) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(formData.email)) return toast.error("Invalid email format");
    if (!formData.password) return toast.error("Password is required");
    if (formData.password.length < 6) return toast.error("Password must be at least 6 characters");

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const success = validateForm();

    if (success === true) signup(formData);
  };

return(
<div className="p-12 max-w-md mx-auto text-white">

<h2 className="text-3xl mb-6">Join ChronicleMap</h2>

<input className="w-full mb-4 p-2 bg-slate-900" placeholder="Name"/>
<input className="w-full mb-4 p-2 bg-slate-900" placeholder="Email"/>
<input type="password" className="w-full mb-4 p-2 bg-slate-900" placeholder="Password"/>

<button className="bg-cyan-400 text-black w-full py-2 rounded">Create Account</button>

</div>
)
}


export default SignUpPage;