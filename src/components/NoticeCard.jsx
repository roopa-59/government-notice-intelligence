import {useState} from "react";
import { Link } from "react-router";
export default function NoticeCard(props){
    const [showDetails,setShowDetails] = useState(false);
    return(
        <article>
        <p>Notice Id:{props.id}</p>
        <h3>{props.title}</h3>
        <p>{props.department}</p>
        <p>{props.location}</p>
        <p>{props.deadline}</p>
        <div>{props.children}</div>
        <p>{props.isOpen? "Application Open" : "Application closed"}</p>
        <button onClick = {()=>{props.onUpdateStatus(props.id)}}>{props.isOpen? "close Application" : "open Application"}</button>
        <p>{props.qualification}</p>
        <Link to ={`/notices/${props.id}`}>View Notice</Link>
        <button onClick = {()=>{
            setShowDetails(!showDetails)
        }}>{showDetails?"hide details":"view details"}</button>
        <p>{showDetails ? props.description: null}</p>
        </article>
    );
}