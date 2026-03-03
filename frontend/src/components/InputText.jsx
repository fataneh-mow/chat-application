import { useState } from "react";
import { FiSend } from "react-icons/fi";

export default function InputText ({messageHandler}) {

    const [message, setMessage] = useState("");

    function sendMessage () {
        if (!message.trim()) return;

        messageHandler({message})
        setMessage("")
    }

    return (
        <div className="mx-12">
            <input 
                name="message" 
                id="messsage" 
                value={message}
                className="mx-2 bg-gray-50 border border-gray-400 text-gray-600 p-2 w-100 rounded-2xl "
                placeholder="write your message..."
                onChange={(e) => setMessage(e.target.value)}
            />
            <button 
                onClick={sendMessage}
                className="bg-green-400 hover:bg-green-600 py-3 px-4 rounded-2xl"
            >
                <FiSend></FiSend>
            </button>
        </div>
    )
}