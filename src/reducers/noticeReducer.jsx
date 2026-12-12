export default function noticeReducer(state,action){
    switch(action.type){
        case "ADD_NOTICE":
            return [...state,action.payload]
        case "TOGGLE_STATUS":
            return state.map((notice)=>{
                return (
                    notice.id === action.payload ?
                {...notice, isOpen: !notice.isOpen} 
                : notice
                );
            })
        case "SET_NOTICES":
            return action.payload;
        default:
            return state;
    }
}