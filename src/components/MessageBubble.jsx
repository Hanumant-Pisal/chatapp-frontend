import { Loader2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const MessageBubble = ({ message, isUser, isTyping, isError, timestamp }) => {
  // Format timestamp if available
  const timeAgo = timestamp ? formatDistanceToNow(new Date(timestamp), { addSuffix: true }) : null;

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      } mb-4 px-2`}
    >
      <div
        className={`max-w-[85%] px-4 py-2 rounded-2xl shadow-md transition-all duration-200 ${
          isUser
            ? "bg-blue-600 text-white rounded-br-none"
            : isError
            ? "bg-red-100 text-red-800 border border-red-200 rounded-bl-none"
            : isTyping
            ? "bg-gray-100 text-gray-600 border border-gray-200 rounded-bl-none"
            : "bg-gray-100 text-gray-800 rounded-bl-none"
        }`}
      >
        <div className="flex items-center gap-2">
          {isTyping && <Loader2 className="h-4 w-4 animate-spin" />}
          <p className={`whitespace-pre-line text-sm md:text-base ${isError ? 'font-medium' : ''}`}>
            {message}
          </p>
        </div>
        
        {timeAgo && (
          <p className={`text-xs mt-1 text-right ${
            isUser ? 'text-blue-100' : 'text-gray-500'
          }`}>
            {timeAgo}
          </p>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
