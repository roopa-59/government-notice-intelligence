import { NavLink } from "react-router";
export default function Header(){
    return(
        <>
        <nav>
            <NavLink to="/" className={({ isActive })=>isActive?"active":""}>Home</NavLink>
            <NavLink to="/notices/1" className={({ isActive })=>isActive?"active":""}>Notices</NavLink>
        </nav>
        <h1>Government Notice Intelligence</h1>
        <p>Discover. Understand. Prepare. Act.</p>
        </>
    );
}