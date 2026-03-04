import InputText from "./InputText"

const ChatBox = ({chats, messageHandler}) => {
    const user = localStorage.getItem("user");

     function SenderChat ({message, username, avatar}) {
        return (
            <div className="flex justify-start">
                <div className="bg-white w-1/2 border border-gray-400 my-2 rounded-2xl shadow-md mx-2">
                    <div className="flex items-center gap-3 my-2">
                            <img 
                                src={avatar} alt="" 
                                className="rounded-full w-11 h-10 mx-1"
                            />
                            <p>
                                <strong>{username}</strong>
                            </p>
                            <p>{message}</p>
                    </div>
                </div>
            </div>
            
        )
    }
    function ReciverChat ({message, username, avatar}) {
        return (
            <div className="flex justify-end">
                <div className="flex items-center gap-3 bg-blue-400 w-1/2 border border-gray-400 my-2 rounded-2xl shadow-md mx-2">
                    <img 
                        src={avatar} alt="" 
                        className="rounded-full w-11 h-10 my-2.5 mx-1 "
                    />
                    <p>
                        <strong>{username}</strong>
                    </p>
                    <p>{message}</p>
                </div>
            </div>
        )
    }
    
    return (
        <div className="h-[90vh] flex flex-col">
            <div className="flex-1 overflow-y-auto">
                {
                    chats.map((chat, index) => {
                        if(chat.user === user) { // current user 
                            return <SenderChat 
                                key={index}
                                message={chat.message}
                                username={chat.user}
                                avatar={chat.avatar}
                            />
                        }
                        return <ReciverChat 
                            key={index}
                            message={chat.message}
                            username={chat.user}
                            avatar={chat.avatar}
                        />
                    })
                }
            </div>

            <div className="flex justify-center p-4">
                <InputText messageHandler= {messageHandler}/>
            </div>
        </div>
    )   
}

export default ChatBox;