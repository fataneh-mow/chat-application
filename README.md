# chat-application

### Summary of Repository

This Repository conveys a chat application project powered with socket protocol creating a connection among client and server in the way of a long term connection.

### What are websockets?

- A websocket is a protocol used for communication, a communication in whcih does not require ferquent web page reloads.

- As client and server are once connected to each other they create a bound that is not disconnected not until client is disconnected.

### Why do we need this protocol?

- Technology is mainly developed for the public comfort, and this comfort can not be provided without protocols like websockets. 

- Some fileds that it is used: 
    1. Messaging applications, like: whatsapp, slack, ...
    2. live dashboards
    3. Multiplayer games
    4. Financial trading
    5. real-time collabrations
    6. and others ...

### How it works?

1. **Handshake**: is the first step where client sends a `HTTP` request to server, asking it to switch to websocket protocol instead of traditional way.
2. **Connction**: The server accepts the upgrade ( from old to new protocol), then a `TCP` connection will be established among them.
3. **Data Exchange**: in this step client and server are connected to each other vial `TCP` protocol, now both side can have fresh data at the moment.

### Main difference with `HTTP`

- The main difference among these two is that in `HTTP` protocol you have to wait for data fetching and evets have to relad the page in some cases, and it does not make them completly useless. In contrast they are still useful as always, but in some special cases.
- While `Websockets` are useful for when you need the flow of fresh data in your application.
