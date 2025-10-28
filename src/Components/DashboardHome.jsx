import React, { useContext, useEffect } from "react";
import { Building2, Users, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CollegeDataContext } from "../Contexts/CollegeDatasContext";
import axios from "axios";

const DashboardHome = () => {
  const { collegeData, setCollegeData } = useContext(CollegeDataContext);
  const navigate = useNavigate();

  // Fetch latest college data from Firebase
  useEffect(() => {
    const fetchCollegeData = async () => {
      if (!collegeData?.institute_code) return;
      try {
        const res = await axios.post(
          "http://127.0.0.1:5000/college/CollegeInformation",
          { institute_code: collegeData.institute_code, fetchOnly: true }
        );
        if (res.data.success) setCollegeData(res.data.collegeData);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCollegeData();
  }, [collegeData?.institute_code, setCollegeData]);

  const stats = [
    {
      title: "Departments",
      value: collegeData?.totalDepartments || 0,
      icon: Building2,
      gradient: "from-blue-500 to-indigo-400",
    },
    {
      title: "Total Staffs",
      value: collegeData?.totalStaffs || 0,
      icon: Users,
      gradient: "from-green-500 to-emerald-400",
    },
    {
      title: "Staff Info",
      value: 0, // Replace with actual occupied seats if available
      icon: Info,
      gradient: "from-purple-500 to-pink-400",
    },
  ];

  return (
    <div className="p-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <button
          onClick={() => navigate("/dashboard/college-info")}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Edit College Info
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="p-6 bg-white rounded-xl shadow relative overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} opacity-10 rounded-xl`}
              ></div>
              <div className="relative flex justify-between items-center">
                <div>
                  <p className="text-gray-600">{stat.title}</p>
                  <h3 className="text-2xl font-bold">{stat.value}</h3>
                </div>
                <div
                  className={`p-3 bg-gradient-to-tr ${stat.gradient} rounded-full text-white`}
                >
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* College Info */}
      {collegeData ? (
        <div className="bg-white rounded-xl shadow p-6 flex flex-col lg:flex-row gap-6">
          {/* Image */}
          <div className="w-full lg:w-1/2">
            <img
              src={
                collegeData.imageUrl || "https://via.placeholder.com/400x300"
              }
              alt="College"
              className="w-full h-64 sm:h-80 object-cover rounded-xl"
            />
          </div>

          {/* Details */}
          <div className="flex-1 space-y-2">
            {[
              ["Name", collegeData.name],
              ["Place", collegeData.place],
              ["Phone", collegeData.contactNo],
              ["Email", collegeData.email],
              ["Website", collegeData.website],
              ["Established", collegeData.established],
              ["Affiliated To", collegeData.affiliatedTo],
              ["Institute Code", collegeData.institute_code],
              ["Address", collegeData.address],
              ["Description", collegeData.description],
            ].map(([label, value]) => (
              <p key={label}>
                <span className="font-semibold">{label}: </span>
                {label === "Website" && value ? (
                  <a
                    href={value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {value}
                  </a>
                ) : (
                  <span>{value || "—"}</span>
                )}
              </p>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-gray-500">No college information available.</p>
      )}
    </div>
  );
};

export default DashboardHome;
