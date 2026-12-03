import NoticeCard from "./NoticeCard";
import noticeReducer from "../reducers/noticeReducer";
import { useState, useReducer, useId } from "react";
export default function Main() {
  const searchId = useId();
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
  const [notices, dispatch] = useReducer(noticeReducer, [
    {
      id: 1,
      title: "Tamil Nadu Student Scholarship",
      department: "Government of Tamil Nadu",
      location: "Chennai",
      deadline: "15 december 2026",
      isOpen: true,
      description: "Scholarship opportunities for eligible students",
      qualification: "undergraduate",
    },
    {
      id: 2,
      title: "Railway Recruitment",
      department: "Indian Railways",
      location: "Gujarat",
      deadline: "25 december 2026",
      isOpen: false,
      description: "Railway job opportunities",
      qualification: "tenth",
    },
    {
      id: 3,
      title: "SSC Combined Graduate Level",
      department: "Staff Selection Commission",
      location: "Madurai",
      deadline: "30 december 2026",
      isOpen: true,
      description: "State level government exam",
      qualification: "Second year higher secondary",
    },
  ]);
  const departments = [
    ...new Set(
      notices.map((notice) => {
        return notice.department;
      }),
    ),
  ];
  const locations = [
    ...new Set(
      notices.map((notice) => {
        return notice.location;
      }),
    ),
  ];
  const qualifications = [
    ...new Set(
      notices.map((notice) => {
        return notice.qualification;
      }),
    ),
  ];
  const addNotice = () => {
    const newNotice = {
      id: 4,
      title: "Banking Recruitment",
      department: "IBPS",
      location: "Chennai",
      deadline: "10 January 2027",
      isOpen: true,
      description: "Banking recruitment opportunities",
      qualification: "undergraduate",
    };
    const alreadyExists = notices.some((notice) => notice.id === newNotice.id);

    if (alreadyExists) {
      return;
    }
    dispatch({
      type: "ADD_NOTICE",
      payload: newNotice,
    });
  };
  const updateNoticeStatus = (id) => {
    dispatch({
      type: "TOGGLE_STATUS",
      payload: id,
    });
  };
  const filteredNotices = notices.filter((notice) => {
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
  const noticeCards = filteredNotices.map((notice) => {
    return (
      <NoticeCard
        id={notice.id}
        key={notice.id}
        title={notice.title}
        department={notice.department}
        location={notice.location}
        deadline={notice.deadline}
        isOpen={notice.isOpen}
        description={notice.description}
        qualification={notice.qualification}
        onUpdateStatus={updateNoticeStatus}
      />
    );
  });
  return (
    <main>
      <h2>Latest Government Notices</h2>
      <p>Explore the latest job notifications and opportunities</p>
      <label htmlFor = {searchId}>Search notices by title</label>
      <input id={searchId}
        placeholder="Search notices by title..."
        value={searchTerm}
        onChange={(event) => {
          setSearchTerm(event.target.value);
        }}
      />
      <select
        value={selectedDepartment}
        onChange={(event) => {
          setSelectedDepartment(event.target.value);
        }}
      >
        <option value="All Departments">All Departments</option>
        {departments.map((dep) => {
          return (
            <option key={dep} value={dep}>
              {dep}
            </option>
          );
        })}
      </select>
      <select
        value={selectedLocation}
        onChange={(event) => setSelectedLocation(event.target.value)}
      >
        <option value="All Locations">All Locations</option>
        {locations.map((loc) => {
          return (
            <option key={loc} value={loc}>
              {loc}
            </option>
          );
        })}
      </select>
      <select
        value={selectedQualification}
        onChange={(event) => {
          setSelectedQualification(event.target.value);
        }}
      >
        <option value="All Qualifications">All Qualifications</option>
        {qualifications.map((qual) => {
          return (
            <option key={qual} value={qual}>
              {qual}
            </option>
          );
        })}
      </select>
      <select
        value={selectedStatus}
        onChange={(event) => {
          setSelectedStatus(event.target.value);
        }}
      >
        <option value="All Statuses">All Statuses</option>
        <option value="open">Application Open</option>
        <option value="closed">Application Closed</option>
      </select>
      <button onClick={clearFilters}>Clear Filters</button>
      {filteredNotices.length > 0 ? noticeCards : <p>No notices found.</p>}
      <button onClick={addNotice}>Add Notice</button>
    </main>
  );
}
