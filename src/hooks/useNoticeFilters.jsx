import { useState } from "react";
export default function useNoticeFilters() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] =
    useState("All Departments");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [selectedQualification, setSelectedQualification] =
    useState("All Qualifications");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedDepartment("All Departments");
    setSelectedLocation("All Locations");
    setSelectedQualification("All Qualifications");
    setSelectedStatus("All Statuses");
  };
  const getFilteredNotices = (notices)=> notices.filter((notice) => {
    return (
      notice.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedDepartment === "All Departments" ||
        notice.department === selectedDepartment) &&
      (selectedLocation === "All Locations" ||
        notice.location === selectedLocation) &&
      (selectedQualification === "All Qualifications" ||
        notice.qualification === selectedQualification) &&
      (selectedStatus === "All Statuses" ||
        (selectedStatus === "open" && notice.isOpen === true) ||
        (selectedStatus === "closed" && notice.isOpen === false))
    );
  });
  return {
  searchTerm,
  setSearchTerm,
  selectedDepartment,
  setSelectedDepartment,
  selectedLocation,
  setSelectedLocation,
  selectedQualification,
  setSelectedQualification,
  selectedStatus,
  setSelectedStatus,
  clearFilters,
  getFilteredNotices,
};
}
