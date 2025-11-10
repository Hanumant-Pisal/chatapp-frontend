import { useState, useEffect } from "react";
import ChatBox from "../components/ChatBox";
import MessageBubble from "../components/MessageBubble";
import PPTPreview from "../components/PPTPreview";
import Loader from "../components/Loader";
import { sendPrompt, getChatHistory } from "../utils/api";

const ChatPage = () => {
  const [messages, setMessages] = useState([]);
  const [slideData, setSlideData] = useState(null);
  const [pptPath, setPptPath] = useState("");
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);


  useEffect(() => {
    const loadChatHistory = async () => {
      try {
        setIsLoadingHistory(true);
        const response = await getChatHistory();
        if (response.success) {
          setChatHistory(response.data);
        }
      } catch (error) {
        console.error('Error loading chat history:', error);
      } finally {
        setIsLoadingHistory(false);
      }
    };

    loadChatHistory();
  }, []);

  const startNewChat = () => {
    setMessages([]);
    setSlideData(null);
    setPptPath("");
    setCurrentChatId(Date.now().toString());
  };

  const loadChat = (chat) => {
    setMessages(chat.messages || []);
    setSlideData(chat.slideData || null);
    setPptPath(chat.pptPath || "");
    setCurrentChatId(chat.id);
  };

  const handleSend = async (prompt) => {
  
    if (!prompt || prompt.trim().length === 0) {
      const errMsg = { 
        text: "Please enter a valid prompt", 
        isUser: false,
        isError: true,
        timestamp: new Date().toISOString()
      };
      setMessages((prev) => [...prev, errMsg]);
      return;
    }

   
    const userMsg = { 
      text: prompt, 
      isUser: true,
      timestamp: new Date().toISOString()
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    
   
    const typingMsg = { 
      text: "AI is thinking...", 
      isUser: false, 
      isTyping: true,
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, typingMsg]);
    
    
    const chatId = currentChatId || Date.now().toString();
    setCurrentChatId(chatId);

    try {
     
      const res = await sendPrompt({ prompt });
      
   
      setMessages(prev => prev.filter(msg => !msg.isTyping));

      if (!res || !res.slideData) {
        throw new Error('Invalid response from server');
      }

      
      const aiMsg = {
        text: "Presentation generated successfully!",
        isUser: false,
        timestamp: new Date().toISOString()
      };
      
      const updatedMessages = [...messages, userMsg, aiMsg];
      setMessages(updatedMessages);
      setSlideData(res.slideData);
      setPptPath(res.pptPath || '');
      
      
      const chat = {
        id: chatId,
        messages: updatedMessages,
        slideData: res.slideData,
        pptPath: res.pptPath || '',
        timestamp: new Date().toISOString()
      };
      
      setChatHistory(prev => {
        const existingIndex = prev.findIndex(c => c.id === chatId);
        if (existingIndex >= 0) {
          
          const updated = prev.filter(c => c.id !== chatId);
          return [chat, ...updated];
        }
        
        return [chat, ...prev];
      });
      
    } catch (err) {
      console.error('API Error:', err);
      
     
      setMessages(prev => {
        const filtered = prev.filter(msg => !msg.isTyping);
        
        
        let errorMessage = 'Failed to generate presentation';
        
        if (err.response?.status === 429 || err.message?.includes('429') || err.message?.includes('quota') || err.message?.includes('Quota')) {
          errorMessage = '⚠️ Rate limit exceeded. Please try again in a few moments or check your API quota.';
        } else if (err.response?.data?.error) {
          
          errorMessage = `Error: ${err.response.data.error}`;
        } else if (err.message) {
          errorMessage = `Error: ${err.message}`;
        }
        
        
        return [
          ...filtered,
          {
            text: errorMessage,
            isUser: false,
            isError: true,
            timestamp: new Date().toISOString()
          }
        ];
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col">
        <button
          onClick={startNewChat}
          className="mb-4 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
        >
          New Chat
        </button>
        <div className="flex-1 overflow-y-auto">
          <h3 className="text-sm font-semibold text-gray-500 mb-2">Chat History</h3>
          {chatHistory.map((chat) => (
            <div
              key={chat.id}
              onClick={() => loadChat(chat)}
              className={`p-2 mb-1 rounded-md cursor-pointer hover:bg-gray-100 ${
                currentChatId === chat.id ? 'bg-blue-50 text-blue-600' : ''
              }`}
            >
              <div className="truncate font-medium">
                {chat.messages?.[0]?.text?.substring(0, 30) || 'New Chat'}
                {chat.messages?.[0]?.text?.length > 30 ? '...' : ''}
              </div>
              <div className="text-xs text-gray-500">
                {new Date(chat.timestamp || Date.now()).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto p-4">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center text-gray-500">
              Start a conversation by typing a message below
            </div>
          ) : (
            messages.map((msg, index) => (
              <MessageBubble
                key={index}
                message={msg.text}
                isUser={msg.isUser}
                isTyping={msg.isTyping}
                isError={msg.isError}
                timestamp={msg.timestamp}
              />
            ))
          )}
        </div>
        <div className="p-4 border-t border-gray-200 bg-white">
          <ChatBox onSend={handleSend} loading={loading} />
        </div>
        {slideData && <PPTPreview slideData={slideData} pptPath={pptPath} />}
      </div>
    </div>
  );
};

export default ChatPage;
