import { useReducer,useEffect, useState } from "react";
import noticeReducer from "../reducers/noticeReducer";
import { NoticeContext } from "./NoticeContextObject";



export function NoticeProvider({children}) {
    const [notices, dispatch] = useReducer(noticeReducer,[]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);
    useEffect(()=>{
      const controller = new AbortController();
      async function getNotices(){
        try{
          const response = await fetch("/data/notices.json",{
            signal: controller.signal
          });
        if(!response.ok){
          throw new Error("failed to fetch notices");
        }
        const data = await response.json();
        dispatch({
          type: "SET_NOTICES",payload: data});
        } catch(error){
          if(error.name !== "AbortError"){
            setError(error.message);
          }
        } finally{
          if(!controller.signal.aborted){
            setLoading(false);
          }
          
        }
      }
      getNotices();
      return()=>{
        controller.abort();
      };
    },[]);
    if(loading){
      return <p>Loading Notices...</p>
    }
    if(error){
      return <p>Error found : {error}</p>
    }
    if(notices.length === 0){
      return <p>No notices available</p>
    }
    return (
      <NoticeContext.Provider value={{notices,dispatch}}>{children}</NoticeContext.Provider>
    )
}
