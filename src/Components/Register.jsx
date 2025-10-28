import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import LinearProgress from "@mui/material/LinearProgress";
import { Eye, EyeOff } from "lucide-react";

const Register = () => {
  const [formData, setFormData] = useState({
    collegeCode: "",
    name: "",
    place: "",
    phoneNo: "",
    website: "",
    email: "",
    totalDepartments: "",
    totalStaffs: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  // 🔹 Validation
  const validate = () => {
    let tempErrors = {};
    const code = formData.collegeCode.trim();
    const name = formData.name.trim();
    const place = formData.place.trim();
    const email = formData.email.trim();
    const website = formData.website.trim();
    const phoneNo = formData.phoneNo.trim();
    const totalDepartments = formData.totalDepartments.trim();
    const totalStaffs = formData.totalStaffs.trim();

    if (!/^\d{4,6}$/.test(code)) tempErrors.collegeCode = "College Code should be 4–6 digits.";
    if (!/^[A-Za-z\s]+$/.test(name) || name.length < 3) tempErrors.name = "Enter a valid college name (letters only, min 3 chars).";
    if (!/^[A-Za-z\s]+$/.test(place)) tempErrors.place = "Enter a valid place (letters only).";
    if (!/^[6-9]\d{9}$/.test(phoneNo)) tempErrors.phoneNo = "Enter a valid 10-digit Indian mobile number.";
    if (website && !/^(https?:\/\/)?([\w-]+(\.[\w-]+)+)(\/[^\s]*)?$/.test(website))
      tempErrors.website = "Enter a valid website URL.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) tempErrors.email = "Enter a valid email address.";
    if (!/^\d+$/.test(totalDepartments)) tempErrors.totalDepartments = "Enter a valid number of departments.";
    if (!/^\d+$/.test(totalStaffs)) tempErrors.totalStaffs = "Enter a valid number of staffs.";
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(formData.password))
      tempErrors.password = "Password must be 8+ chars, include uppercase, lowercase, number, and symbol.";
    if (formData.password !== formData.confirmPassword)
      tempErrors.confirmPassword = "Passwords do not match.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/auth/do_register",
        {
          institute_code: formData.collegeCode,
          name: formData.name,
          place: formData.place,
          phone: formData.phoneNo,
          website: formData.website,
          email: formData.email,
          total_departments: formData.totalDepartments,
          total_staffs: formData.totalStaffs,
          password: formData.password,
        },
        { withCredentials: true }
      );

      if (response.data.success) {
        alert("Registration successful! Please log in.");
        setFormData({
          collegeCode: "",
          name: "",
          place: "",
          phoneNo: "",
          website: "",
          email: "",
          totalDepartments: "",
          totalStaffs: "",
          password: "",
          confirmPassword: "",
        });
        navigate("/");
      } else {
        const msg = response.data.message;
        const newErrors = {};
        if (msg.includes("Email")) newErrors.email = msg;
        else if (msg.includes("Institute")) newErrors.collegeCode = msg;
        else newErrors.general = msg;
        setErrors(newErrors);
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Something went wrong!";
      setErrors({ general: errorMsg });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e1e60] via-[#2b2b8a] to-[#7a5ffb] flex items-center justify-center p-4">
      {isSubmitting && (
        <div className="fixed top-0 left-0 w-full z-50">
          <LinearProgress
            sx={{ "& .MuiLinearProgress-bar": { backgroundColor: "#111" }, backgroundColor: "#ccc" }}
          />
        </div>
      )}

      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl w-full max-w-2xl p-10 border border-white/20 transition-all hover:scale-[1.01] duration-300">
        <h1 className="text-4xl font-bold text-center text-white mb-8 tracking-wide">
          Register Your College
        </h1>

        {errors.general && <p className="text-red-400 text-center mb-3">{errors.general}</p>}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InputField label="College Code" name="collegeCode" value={formData.collegeCode} onChange={handleChange} error={errors.collegeCode} />
            <InputField label="College Name" name="name" value={formData.name} onChange={handleChange} error={errors.name} />
            <InputField label="Place" name="place" value={formData.place} onChange={handleChange} error={errors.place} />
            <InputField label="Phone Number" name="phoneNo" value={formData.phoneNo} onChange={handleChange} error={errors.phoneNo} />
            <InputField label="Website" name="website" value={formData.website} onChange={handleChange} error={errors.website} fullWidth />
            <InputField label="Email" name="email" value={formData.email} onChange={handleChange} error={errors.email} fullWidth />
            <InputField label="Total Departments" name="totalDepartments" value={formData.totalDepartments} onChange={handleChange} error={errors.totalDepartments} />
            <InputField label="Total Staffs" name="totalStaffs" value={formData.totalStaffs} onChange={handleChange} error={errors.totalStaffs} />
            <PasswordField label="Password" name="password" value={formData.password} onChange={handleChange} show={showPassword} toggleShow={() => setShowPassword(!showPassword)} error={errors.password} />
            <PasswordField label="Confirm Password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} show={showConfirm} toggleShow={() => setShowConfirm(!showConfirm)} error={errors.confirmPassword} />
          </div>

          <button type="submit" disabled={isSubmitting} className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 rounded-xl shadow-lg transition-all duration-300 disabled:opacity-50">
            {isSubmitting ? "Registering..." : "Register"}
          </button>

          <p className="text-center text-gray-200 mt-3">
            Already have an account?{" "}
            <a href="/" className="text-blue-300 hover:underline">Log in</a>
          </p>
        </form>
      </div>

      <style>{`
        .input-box { width:100%; padding:0.75rem 1rem; border-radius:0.75rem; background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:white; outline:none; transition:all 0.3s ease;}
        .input-box::placeholder { color:#d1d5db; }
        .input-box:focus { border-color:#60a5fa; background:rgba(255,255,255,0.25); box-shadow:0 0 10px rgba(96,165,250,0.5);}
        .error-text { color:#f87171; font-size:0.85rem; margin-top:0.25rem;}
      `}</style>
    </div>
  );
};

// 🔹 Input component
const InputField = ({ label, name, value, onChange, error, fullWidth }) => (
  <div className={`${fullWidth ? "md:col-span-2" : ""}`}>
    <label className="block text-white font-medium mb-1">{label}</label>
    <input type="text" name={name} value={value} onChange={onChange} className="input-box" placeholder={`Enter ${label}`} />
    {error && <p className="error-text">{error}</p>}
  </div>
);

// 🔹 Password component
const PasswordField = ({ label, name, value, onChange, show, toggleShow, error }) => (
  <div className="relative">
    <label className="block text-white font-medium mb-1">{label}</label>
    <input type={show ? "text" : "password"} name={name} value={value} onChange={onChange} placeholder={`Enter ${label}`} className="input-box pr-10" />
    <button type="button" onClick={toggleShow} className="absolute right-3 top-13 transform -translate-y-1/2 text-white/80 hover:text-white transition">
      {show ? <EyeOff size={20} /> : <Eye size={20} />}
    </button>
    {error && <p className="error-text">{error}</p>}
  </div>
);

export default Register;
