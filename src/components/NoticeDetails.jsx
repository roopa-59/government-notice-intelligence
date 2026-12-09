import { useContext } from "react";
import { useParams } from "react-router";
import { NoticeContext } from "../context/NoticeContextObject";

export default function NoticeDetails(){
    const params = useParams();
    const id = params.id;
    const {notices} = useContext(NoticeContext)
    const notice = notices.find((not)=> not.id === Number(id));
return (
    <>
    {!notice?
    (<h2>Notice not found</h2>):
    (
    <>
    <h2>Notice Details about {notice.title}</h2>
    <p>{notice.department}</p>
    <p>{notice.location}</p>
    <p>{notice.deadline}</p>
    <p>{notice.qualification}</p>
    <p>{notice.description}</p>
    <strong>{notice.isOpen?"Application open" : "Application closed"}</strong>
    </>
    )}
    </>
);
}