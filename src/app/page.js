"use client";

import { PanelRightClose, CircleX, SquarePen } from "lucide-react";
import { useEffect, useState } from "react";

function Sidebar({ setIsOpen, setIsNewChat, conversations, setMessages }) {
  async function loadConversation(conversation) {
    setMessages([conversation]);
  }

  return (
    <div className="w-3xs absolute bg-black z-20 sm:relative sm:z-auto p-2 border-2 min-h-screen">
      <p className="text-right">
        <button onClick={() => setIsOpen(false)} className="align-middle">
          <CircleX />
        </button>
      </p>
      <p
        onClick={() => {
          setIsNewChat(true);
          setMessages([]);
        }}
        className="flex mb-2 hover:bg-gray-500 hover:cursor-pointer"
      >
        <span className="mr-1">
          <SquarePen size={20} />
        </span>{" "}
        New Chat
      </p>
      <h2 className="font-bold text-xl">Recent Chats</h2>
      <div>
        <ul>
          {conversations ? (
            conversations.map((conversation, index) => (
              <li
                key={index}
                onClick={() => loadConversation(conversation)}
                className="hover:bg-gray-600 hover:cursor-pointer p-2 rounded"
              >
                {conversation.question}
              </li>
            ))
          ) : (
            <li>No Chats found</li>
          )}
        </ul>
      </div>
    </div>
  );
}

function SidebarOpener({ setIsOpen }) {
  return (
    <div className="w-7 h-screen border-r-2">
      <span onClick={() => setIsOpen(true)}>
        <PanelRightClose />
      </span>
    </div>
  );
}

function ChatWindow({ messages, setMessages, setConversations }) {
  const [query, setQuery] = useState("");

  async function submitQuery(e) {
    e.preventDefault();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      const data = await response.json();

      setConversations((prev) => [
        { question: query, answer: data.response },
        ...prev,
      ]);

      setMessages((prev) => [
        ...prev,
        { question: query, answer: data.response },
      ]);

      setQuery("");
    } catch (e) {
      console.log("Error occur in chat endpoint", e);
    }
  }

  return (
    <div className="border-gray-500 border-2 min-h-screen w-full m-auto p-2 relative overflow-scroll">
      {messages.map((message, index) => (
        <div key={index} className={`flex flex-col mt-4`}>
          <span className={"bg-blue-600 p-2 rounded text-right mb-4"}>
            {message.question}
          </span>
          <span className={"bg-gray-600 p-2 rounded text-left"}>
            {message.answer}
          </span>
        </div>
      ))}
      <form
        onSubmit={submitQuery}
        className="absolute w-2/3 top-4/5 right-0 text-right p-2"
      >
        <input
          type="text"
          className=" border-gray-500 border-2 top-5/6 p-1"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        ></input>
        <button
          type="submit"
          className="border-2 border-gray-500 bg-gray-400 ml-2 mt-2 hover:cursor-pointer"
        >
          Ask
        </button>
      </form>
    </div>
  );
}

function ChatPlaceholder() {
  return (
    <div className="flex items-center justify-center border-gray-500 border-2 min-h-screen w-full m-auto p-2 relative overflow-scroll">
      Click on <SquarePen /> New chat to start a new Chat
    </div>
  );
}

export default function Home() {
  const [isOpen, setIsOpen] = useState(true);
  const [isNewChat, setIsNewChat] = useState(false);
  const [messages, setMessages] = useState([]);

  const [conversations, setConversations] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch("/api/conversations", {
          method: "GET",
        });

        const data = await response.json();

        setConversations(data.messages);
      } catch (e) {
        console.log("error while fetching messages", e);
      }
    })();
  }, []);

  return (
    <div id="main-container" className="flex">
      {isOpen ? (
        <Sidebar
          setIsOpen={setIsOpen}
          setIsNewChat={setIsNewChat}
          conversations={conversations}
          setMessages={setMessages}
        />
      ) : (
        <SidebarOpener setIsOpen={setIsOpen} />
      )}
      {isNewChat ? (
        <ChatWindow
          messages={messages}
          setMessages={setMessages}
          setConversations={setConversations}
        />
      ) : (
        <ChatPlaceholder />
      )}
    </div>
  );
}
