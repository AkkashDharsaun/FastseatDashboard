import React, { useState, useEffect } from "react";
import { Home, Building2, Users, LogOut, Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import CollegeDataContext from "../Contexts/CollegeDatasContext"; // 👈 import context
const Sidebar = ({ onLogout, showToggle, setShowToggle }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { collegeData } = useContext(CollegeDataContext);

  useEffect(() => {
    const mainContainer = document.querySelector("main");
    if (!mainContainer) return;

    const handleScroll = () => {
      if (mainContainer.scrollTop <= 0) {
        setShowToggle(true); // show toggle at top
      } else {
        setShowToggle(false); // hide toggle when scrolled down
      }
    };

    mainContainer.addEventListener("scroll", handleScroll);
    return () => mainContainer.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { id: "dashboard", path: "/dashboard", label: "Dashboard", icon: Home },
    {
      id: "seat-update",
      path: "/dashboard/seat-update",
      label: "Seat Update",
      icon: Users,
    },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white shadow-lg">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Building2 className="w-6 h-6 text-blue-600" />
          </div>
          <div className="ml-3">
            <h2 className="text-lg font-semibold text-gray-900">
              {collegeData?.name ? collegeData?.name?.split(" ")[0] : "College"} Portal
            </h2>
            <p className="text-sm text-gray-500">Seat Management</p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.id}
              onClick={() => {
                navigate(item.path);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-700 border-r-4 border-blue-700"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="w-full flex items-center px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle button - show only at top of main */}
      {showToggle && (
        <div className="lg:hidden fixed top-4 left-4 z-[60]">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="bg-white p-2 rounded-lg shadow-lg"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed top-0 left-0 w-full z-50">
          <div
            className="absolute inset-0 bg-black opacity-50"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative w-full max-h-[70vh] bg-white shadow-lg overflow-auto">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="relative bg-white rounded-lg shadow-lg p-6 w-80">
            <h3 className="text-lg font-semibold text-gray-900">
              Logout Confirmation
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Are you sure you want to logout this account?
            </p>
            <div className="mt-4 flex justify-end space-x-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                No
              </button>
              <button
                onClick={() => {
                  setShowLogoutConfirm(false);
                  onLogout();
                }}
                className="px-4 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
