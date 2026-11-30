import React, { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

const ChatForm = () => {
  const [username, setUsername] = useState(localStorage.getItem('name'));
  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([]);

  const [typing, setTyping] = useState('');
  const [replies, setReplies] = useState({});


  useEffect(() => {
    socket.on("message", (data) => {
      setChatMessages((prevMessages) => [...prevMessages, data]);
      setTyping('')
    });

    socket.on("typing", (name) => {

        setTyping(`${name} is typing...`)
       

    });

    return () => {
      // socket.disconnect();
      socket.off('message');
      socket.off('typing');
    };
  }, []);

  const handleSendMessage = () => {
    if (username && message) {
      socket.emit("message", { username, message });
      setMessage("");
    }
  };


  const  handleTyping =  () => {

     socket.emit('typing', username);
    
  
  };
  const handleReply = (index) => {
    const repliedMessage = chatMessages[index];
    const replyText = `@${repliedMessage.username}: ${repliedMessage.message} `;
    setMessage(replyText);
  };


  

  return (
    <div className="chat_bl">
      <div style={{ width: 300 }}>
        <div className="form-group">
          <div className="form-control-wrap">
            <input
              className="form-control"
              type="text"
              placeholder="Name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

        </div>

        <div className="form-group">
          <div className="form-control-wrap">
            <input
              className="form-control"
              type="text"
              placeholder="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleTyping}
              
            />
          </div>

        </div>
        <div className="form-group">
          <button className="btn-block" onClick={handleSendMessage}>Send</button>
        </div>
        
        <div>{typing}</div>

      </div>

      <div>
        {chatMessages.map((msg, index) => (
          <div key={index}>
            <strong>{msg.username}</strong>: {msg.message}
            <button onClick={() => handleReply(index)}>Reply</button>
          </div>
        ))}
      </div>
    </div>

  );
};

export default ChatForm;

