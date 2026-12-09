import { useReducer } from "react";
import noticeReducer from "../reducers/noticeReducer";
import { NoticeContext } from "./NoticeContextObject";



export function NoticeProvider({children}) {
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
  return (
    <NoticeContext.Provider value={{notices,dispatch}}>{children}</NoticeContext.Provider>
  )
}
