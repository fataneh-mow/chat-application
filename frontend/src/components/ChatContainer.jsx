import { useNavigate } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import ChatBox from "./ChatBox"
import { useState } from "react";
import {io} from "socket.io-client"
import { useEffect } from "react";

const socket = io("http://localhost:3001")

export default function ChatContainer () {
    const [username, setUsername] = useState(localStorage.getItem("user"))
    const [chats, setChats] = useState([])

    useEffect(() => {
        socket.on("chat", (chat) => {
            setChats((prevChats) => [...prevChats, chat]);
        });

        return () => {
            socket.off();
        };
    }, []);

    const sendToSocket = (chat) => {
        socket.emit("chat", chat)
    }

    const addMessage = (chat) => {
        const newChat = {
            ...chat,
            user: username,
            avatar: localStorage.getItem("avatar"),
        };

        sendToSocket(newChat);
    };

    const navigate = useNavigate()

    function handleLogOut (e) {
        localStorage.removeItem("user")
        localStorage.removeItem("avatar")

        setUsername("")

        e.preventDefault()

        navigate("/")
    }

    return (
        <div>
            <div className="bg-blue-50 py-4 ">
                <div className="grid grid-cols-3 py-1 pb-3 px-12 items-center justify-between">
                    <div className="text-md text-gray-600">Username: {username}</div>
                    <div>
                        <h1 className="text-blue-800 font-semibold text-2xl">Chat App</h1>
                    </div>
                    <div>
                        <button 
                            type="button"
                            onClick={handleLogOut}
                            className="text-red-600 bg-red-200 w-1/2 p-2 rounded-2xl cursor-pointer flex gap-2 items-center text-center hover:bg-red-300 transition ease-in duration-75"
                        >
                        <FiLogOut></FiLogOut> Logout
                        </button>
                    </div>
                </div>
                <hr />
                <div>
                    <ChatBox chats={chats} messageHandler = {addMessage}></ChatBox>
                </div>
            </div>
        </div>        
    )
}