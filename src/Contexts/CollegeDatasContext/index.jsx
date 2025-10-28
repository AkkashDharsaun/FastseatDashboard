import React, { createContext, useState, useEffect } from "react";

export const CollegeDataContext = createContext();

export const CollegeDataProvider = ({ children }) => {
  const [collegeData, setCollegeData] = useState(null);

  // Load data from localStorage when app starts
  useEffect(() => {
    const datastored = localStorage.getItem("DataStored?");
    const dbdatas = localStorage.getItem("collegeDbData");
    if (datastored === "stored" && dbdatas) {
      setCollegeData(JSON.parse(dbdatas));
    }
  }, []);

  // Sync context changes to localStorage
  useEffect(() => {
    if (collegeData) {
      localStorage.setItem("collegeDbData", JSON.stringify(collegeData));
      localStorage.setItem("DataStored?", "stored");
    }
  }, [collegeData]);

  return (
    <CollegeDataContext.Provider value={{ collegeData, setCollegeData }}>
      {children}
    </CollegeDataContext.Provider>
  );
};

export default CollegeDataContext;
