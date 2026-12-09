import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
export default function useNoticeFilters() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const [searchTerm, setSearchTerm] = useState(
  queryParams.get("search") || ""
);
  const [selectedDepartment, setSelectedDepartment] =
    useState(queryParams.get("department") || "All Departments");
  const [selectedLocation, setSelectedLocation] = useState((queryParams.get("location"))||"All Locations");
  const [selectedQualification, setSelectedQualification] =
    useState((queryParams.get("qualification"))||"All Qualifications");
  const [selectedStatus, setSelectedStatus] = useState((queryParams.get("status"))||"All Statuses");
  const updateURL = (newSearchTerm = searchTerm,
  newDepartment = selectedDepartment,
  newLocation = selectedLocation,
  newQualification = selectedQualification,
  newStatus = selectedStatus) =>{
    const params = new URLSearchParams();
    if(newSearchTerm){
      params.set("search",newSearchTerm);
    }
    if (newDepartment !== "All Departments") {
  params.set("department", newDepartment);
}
if(newLocation !== "All Locations") {
  params.set("location",newLocation)
}
if(newQualification !== "All Qualifications") {
  params.set("qualification",newQualification)
}
if(newStatus !== "All Statuses") {
  params.set("status",newStatus)
}
navigate(`/?${params.toString()}`, { replace: true });
  }
  const handleSearchChange = (value) => {
  setSearchTerm(value);
  updateURL(value);
};
const handleDepartmentChange = (value) => {
  setSelectedDepartment(value);
  updateURL(searchTerm,value);
};
const handleLocationChange = (value) => {
  setSelectedLocation(value);
  updateURL(searchTerm,selectedDepartment,value);
};
const handleQualificationChange = (value) => {
  setSelectedQualification(value);
  updateURL(searchTerm,selectedDepartment,selectedLocation,value);
};
const handleStatusChange = (value) => {
  setSelectedStatus(value);
  updateURL(searchTerm,selectedDepartment,selectedLocation,selectedQualification,value);
};
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedDepartment("All Departments");
    setSelectedLocation("All Locations");
    setSelectedQualification("All Qualifications");
    setSelectedStatus("All Statuses");
    navigate("/");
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
  setSearchTerm: handleSearchChange,
  selectedDepartment,
  setSelectedDepartment:handleDepartmentChange,
  selectedLocation,
  setSelectedLocation:handleLocationChange,
  selectedQualification,
  setSelectedQualification:handleQualificationChange,
  selectedStatus,
  setSelectedStatus: handleStatusChange,
  clearFilters,
  getFilteredNotices,
};
}
