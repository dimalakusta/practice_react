
import { Link } from "react-router-dom";
import ChatForm from "./ChatForm";
import { LoginChat } from "./LoginChat";
import { useEffect, useState } from "react";

import ChatUsers from './ChatUsers.json'





export const LiveChat = () => {

    const [dataChild, setDataChild] = useState(null);

    const handleDataTransfer = (data) => {
        // This function will be called by the child component
        setDataChild(data);
      };
    
    



    return (
        <div className="directory">
            <h2>Чат</h2>
            <div className="links">
                <Link className="inactive" to='/main'>Головна</Link>
                <img style={{ width: '10px' }} src="https://cdn3.iconfinder.com/data/icons/arrow-outline-8/32/right_2-512.png" alt="" />
                <a href="#">Чат</a>
            </div>
            <div >
                {/* <LoginChat/> */}
                <ChatForm/>
                
               
            </div>
        </div>
    )
}