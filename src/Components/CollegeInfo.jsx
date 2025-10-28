import React, { useState, useEffect, useContext } from "react";
import { Image } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CollegeDataContext from "../Contexts/CollegeDatasContext";
import axios from "axios";

const CollegeInfo = () => {
  const { collegeData, setCollegeData } = useContext(CollegeDataContext);
  const [formData, setFormData] = useState({
    name: collegeData?.name || "",
    place: collegeData?.place || "",
    address: collegeData?.address || "",
    contactNo: collegeData?.contactNo || "",
    email: collegeData?.email || "",
    website: collegeData?.website || "",
    imageUrl: collegeData?.imageUrl || "",
    established: collegeData?.established || "",
    affiliatedTo: collegeData?.affiliatedTo || "",
    totalStudents: collegeData?.totalStudents || "",
    description: collegeData?.description || "",
    institute_code: collegeData?.institute_code || "",
  });

  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/college/CollegeInformation",
        formData,
        { withCredentials: true }
      );

      if (res.data.success) {
        setCollegeData(res.data.collegeData);
        alert("✅ College info saved successfully!");
        navigate("/dashboard");
      } else {
        alert(res.data.error || "Error saving info");
      }
    } catch (err) {
      console.error("Error saving info:", err);
      alert("Failed to save college information.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-4">
      <h1 className="text-3xl font-bold">College Information</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Image URL Input */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700">
            <Image className="w-5 h-5 text-blue-600" /> College Image URL
          </label>
          <input
            type="text"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleInputChange}
            placeholder="Paste image URL (e.g., https://...)"
            className="w-full p-2 border rounded"
          />
          {formData.imageUrl && (
            <img
              src={formData.imageUrl}
              alt="College Preview"
              className="mt-2 w-40 h-40 object-cover rounded-lg border"
            />
          )}
        </div>

        {/* Other Fields */}
        {[
          "name",
          "place",
          "address",
          "contactNo",
          "email",
          "website",
          "established",
          "affiliatedTo",
          "totalStudents",
          "description",
        ].map((field) => (
          <div key={field}>
            <label className="block font-medium text-gray-700 capitalize">
              {field}
            </label>
            {field === "description" || field === "address" ? (
              <textarea
                name={field}
                value={formData[field]}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                rows={field === "description" ? 3 : 2}
              />
            ) : (
              <input
                type={field === "established" ? "number" : "text"}
                name={field}
                value={formData[field]}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              />
            )}
          </div>
        ))}

        <button
          type="submit"
          disabled={isSaving}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          {isSaving ? "Saving..." : "Save College Info"}
        </button>
      </form>
    </div>
  );
};

export default CollegeInfo;
