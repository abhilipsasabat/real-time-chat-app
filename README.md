# Real-Time Chat Application

## 📌 Project Description

This project is a **Real-Time Chat Application** developed using **HTML, CSS, JavaScript, Node.js, Express.js, and Socket.IO**.

The application enables users to communicate through real-time messaging. Messages are transmitted instantly between connected users using **WebSocket-based communication with Socket.IO**.

## 🚀 Features

* 💬 Real-time messaging
* ⚡ Instant message delivery
* 👥 Multiple users can connect
* 🔄 Real-time communication using Socket.IO
* 🌐 Web-based chat interface
* 📱 Simple and user-friendly design
* 🔌 Client-server communication
* 🚀 Node.js backend server

## 🛠️ Technologies Used

* **HTML** – Frontend structure
* **CSS** – User interface styling
* **JavaScript** – Client-side functionality
* **Node.js** – Backend runtime
* **Express.js** – Server-side framework
* **Socket.IO** – Real-time bidirectional communication
* **npm** – Package management

## 📂 Project Structure

```text
Real-Time-Chat-Application/
│
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ How It Works

1. The user opens the chat application in a web browser.
2. The frontend connects to the Node.js server.
3. Socket.IO establishes a real-time connection between the client and server.
4. When a user sends a message, the message is sent to the server.
5. The server broadcasts the message to connected users.
6. Other users receive the message instantly without refreshing the page.

## 🔄 Application Flow

```text
User
  ↓
HTML + CSS + JavaScript
  ↓
Socket.IO Client
  ↓
Node.js + Express Server
  ↓
Socket.IO Server
  ↓
Connected Users
```

## ▶️ How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/Real-Time-Chat-Application.git
```

### 2. Open the Project

```bash
cd Real-Time-Chat-Application
```

### 3. Install Dependencies

Make sure Node.js is installed on your system.

Run:

```bash
npm install
```

This installs the dependencies listed in `package.json`.

### 4. Start the Server

```bash
node server.js
```

If your `package.json` contains a start script, you can also use:

```bash
npm start
```

### 5. Open the Application

Open the local server address shown in your terminal, for example:

```text
http://localhost:3000
```

Open the application in multiple browser tabs or windows to test real-time messaging between users.

## 📦 Main Files

### `server.js`

Contains the Node.js backend server and Socket.IO configuration responsible for handling client connections and real-time messages.

### `script.js`

Handles frontend interactions, user messages, and communication with the Socket.IO server.

### `index.html`

Provides the structure of the chat application interface.

### `style.css`

Contains the styling and layout of the chat interface.

### `package.json`

Contains project information, dependencies, and available npm scripts.

### `package-lock.json`

Locks the installed dependency versions to provide consistent installations.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

* Node.js backend development
* Express.js
* Socket.IO and WebSocket communication
* Client-server architecture
* Real-time application development
* JavaScript event handling
* Frontend and backend integration
* npm and package management

## 🔮 Future Enhancements

* 🔐 User authentication and login
* 👤 User profiles
* 🟢 Online/offline status
* ⌨️ Typing indicators
* 📎 File and image sharing
* 😊 Emoji support
* 🗄️ Database integration for message history
* 🔔 Message notifications
* 🚀 Cloud deployment

## 👩‍💻 Author

**Abhilipsa Sabat**

B.Tech – Computer Science & Engineering

---

⭐ If you find this project useful, consider giving the repository a star!
