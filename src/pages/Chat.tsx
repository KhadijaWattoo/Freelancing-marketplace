import { useState, useRef, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAuth } from '@/contexts/AuthContext';
import { ChatMessage, ChatConversation } from '@/types';
import { cn } from '@/lib/utils';
import { 
  Send, 
  Search, 
  MoreVertical, 
  Phone, 
  Video,
  Paperclip,
  Smile,
  Check,
  CheckCheck
} from 'lucide-react';

// Mock conversations
const mockConversations: (ChatConversation & { 
  name: string; 
  avatar?: string;
  online: boolean;
  unread: number;
})[] = [
  {
    id: '1',
    participants: ['1', '2'],
    name: 'Sarah Wilson',
    online: true,
    unread: 2,
    lastMessage: {
      id: 'm1',
      senderId: '2',
      receiverId: '1',
      message: 'Sure, I can have that ready by Friday!',
      createdAt: new Date(Date.now() - 10 * 60 * 1000),
      read: false,
    },
    updatedAt: new Date(Date.now() - 10 * 60 * 1000),
  },
  {
    id: '2',
    participants: ['1', '3'],
    name: 'Mike Johnson',
    online: true,
    unread: 0,
    lastMessage: {
      id: 'm2',
      senderId: '1',
      receiverId: '3',
      message: 'Thanks for the update!',
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: true,
    },
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: '3',
    participants: ['1', '4'],
    name: 'Emily Chen',
    online: false,
    unread: 0,
    lastMessage: {
      id: 'm3',
      senderId: '4',
      receiverId: '1',
      message: 'The designs look great! Let me know if you need any changes.',
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      read: true,
    },
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: '4',
    participants: ['1', '5'],
    name: 'David Brown',
    online: false,
    unread: 0,
    lastMessage: {
      id: 'm4',
      senderId: '1',
      receiverId: '5',
      message: 'I\'ll send the invoice shortly.',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      read: true,
    },
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
];

// Mock messages for active conversation
const mockMessages: ChatMessage[] = [
  {
    id: '1',
    senderId: '2',
    receiverId: '1',
    message: 'Hi! I saw your job posting for the e-commerce project. I\'d love to discuss it further.',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    read: true,
  },
  {
    id: '2',
    senderId: '1',
    receiverId: '2',
    message: 'Hi Sarah! Thanks for reaching out. Yes, I\'d be happy to discuss. Do you have experience with React and Node.js?',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000),
    read: true,
  },
  {
    id: '3',
    senderId: '2',
    receiverId: '1',
    message: 'Absolutely! I have 5+ years of experience with both. I\'ve built several e-commerce platforms before. Here\'s my portfolio: https://portfolio.example.com',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000),
    read: true,
  },
  {
    id: '4',
    senderId: '1',
    receiverId: '2',
    message: 'Great! Your portfolio looks impressive. Can you give me a timeline estimate for the MVP?',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    read: true,
  },
  {
    id: '5',
    senderId: '2',
    receiverId: '1',
    message: 'Based on the requirements, I\'d estimate about 6-8 weeks for a fully functional MVP. This includes the product catalog, cart, checkout, and payment integration.',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000 + 30 * 60 * 1000),
    read: true,
  },
  {
    id: '6',
    senderId: '1',
    receiverId: '2',
    message: 'That sounds reasonable. When can you start?',
    createdAt: new Date(Date.now() - 60 * 60 * 1000),
    read: true,
  },
  {
    id: '7',
    senderId: '2',
    receiverId: '1',
    message: 'Sure, I can have that ready by Friday!',
    createdAt: new Date(Date.now() - 10 * 60 * 1000),
    read: false,
  },
];

function formatMessageTime(date: Date): string {
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const isYesterday = date.toDateString() === yesterday.toDateString();

  if (isToday) {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  }
  if (isYesterday) {
    return 'Yesterday';
  }
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function Chat() {
  const { user } = useAuth();
  const [conversations] = useState(mockConversations);
  const [activeConversation, setActiveConversation] = useState(mockConversations[0]);
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const message: ChatMessage = {
      id: String(messages.length + 1),
      senderId: user?.id || '1',
      receiverId: activeConversation.participants.find(p => p !== user?.id) || '2',
      message: newMessage.trim(),
      createdAt: new Date(),
      read: false,
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const filteredConversations = conversations.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-8rem)] flex rounded-xl border border-border bg-card overflow-hidden">
        {/* Conversations Sidebar */}
        <div className="w-80 border-r border-border flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-border">
            <h2 className="font-semibold text-lg mb-3">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                className="pl-9 h-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Conversation List */}
          <ScrollArea className="flex-1">
            <div className="p-2">
              {filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => setActiveConversation(conversation)}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-left",
                    activeConversation.id === conversation.id
                      ? "bg-primary/10"
                      : "hover:bg-muted"
                  )}
                >
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {conversation.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    {conversation.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-success border-2 border-card" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className={cn(
                        "font-medium truncate",
                        conversation.unread > 0 && "text-foreground"
                      )}>
                        {conversation.name}
                      </p>
                      <span className="text-xs text-muted-foreground">
                        {formatMessageTime(conversation.updatedAt)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-0.5">
                      <p className={cn(
                        "text-sm truncate",
                        conversation.unread > 0 
                          ? "text-foreground font-medium" 
                          : "text-muted-foreground"
                      )}>
                        {conversation.lastMessage?.message}
                      </p>
                      {conversation.unread > 0 && (
                        <span className="ml-2 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                          {conversation.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="h-16 px-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {activeConversation.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                {activeConversation.online && (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-success border-2 border-card" />
                )}
              </div>
              <div>
                <p className="font-medium">{activeConversation.name}</p>
                <p className="text-xs text-muted-foreground">
                  {activeConversation.online ? 'Online' : 'Offline'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon">
                <Phone className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Video className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message, index) => {
                const isOwn = message.senderId === (user?.id || '1');
                const showAvatar = !isOwn && (
                  index === 0 || messages[index - 1].senderId !== message.senderId
                );

                return (
                  <div
                    key={message.id}
                    className={cn("flex gap-3", isOwn && "flex-row-reverse")}
                  >
                    {!isOwn && showAvatar ? (
                      <Avatar className="h-8 w-8 shrink-0">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {activeConversation.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                    ) : !isOwn ? (
                      <div className="w-8" />
                    ) : null}
                    <div className={cn("max-w-[70%]", isOwn && "items-end")}>
                      <div
                        className={cn(
                          "rounded-2xl px-4 py-2",
                          isOwn
                            ? "bg-primary text-primary-foreground rounded-br-md"
                            : "bg-muted rounded-bl-md"
                        )}
                      >
                        <p className="text-sm">{message.message}</p>
                      </div>
                      <div className={cn(
                        "flex items-center gap-1 mt-1",
                        isOwn && "justify-end"
                      )}>
                        <span className="text-xs text-muted-foreground">
                          {message.createdAt.toLocaleTimeString('en-US', {
                            hour: 'numeric',
                            minute: '2-digit',
                            hour12: true,
                          })}
                        </span>
                        {isOwn && (
                          message.read 
                            ? <CheckCheck className="h-3 w-3 text-primary" />
                            : <Check className="h-3 w-3 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Message Input */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="shrink-0">
                <Paperclip className="h-5 w-5" />
              </Button>
              <Input
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />
              <Button variant="ghost" size="icon" className="shrink-0">
                <Smile className="h-5 w-5" />
              </Button>
              <Button
                variant="hero"
                size="icon"
                onClick={sendMessage}
                disabled={!newMessage.trim()}
                className="shrink-0"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
