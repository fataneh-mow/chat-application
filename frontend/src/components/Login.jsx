import { useState } from "react";
import { FiLogIn } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import _ from "lodash";

export default function Login () {
    const [name, setName] = useState("")
    const navigate = useNavigate()

    function handleLogIn (e) {
        e.preventDefault();

        if (!name.trim()) {
            alert("please enter your name")
            return;
        }
        navigate("/chatContainer", {
            state: {name}
        })
        localStorage.setItem("user", name)
        localStorage.setItem("avatar", `https://picsum.photos/id/${_.random(1, 1000)}/200/300`)
    }

    return (
        <div>
            <div className="bg-gray-50 my-12 rounded-md shadow-md mx-12 p-6 ">
                <h1 className="my-4 text-blue-900 mb-6 font-semibold text-3xl">Login to chat</h1>
                <form className="grid grid-cols-2 gap-5 justify-center items-center">
                    <input 
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)} 
                        className="bg-blue-50 max-w-100 rounded-2xl border border-gray-300 p-2 text-gray-400"
                        placeholder="Write a random name..."
                    />
                    <button
                        onClick={handleLogIn}
                        type="button"
                        className="text-green-600 bg-green-200 w-1/2 p-2 rounded-2xl cursor-pointer flex gap-2 items-center text-center hover:bg-green-300 transition ease-in duration-75"
                    >
                        <FiLogIn size={24}/>Login
                    </button>
                </form>

                
            </div>
            
        </div>
    )
}