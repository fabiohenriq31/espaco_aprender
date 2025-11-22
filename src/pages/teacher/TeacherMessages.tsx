import React, { useState } from 'react';
import DashboardLayout from '../../shared/DashboardLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { ScrollArea } from '../../components/ui/scroll-area';
import { LayoutDashboard, Users, FileText, ListTodo, MessageCircle, Send, Paperclip } from 'lucide-react';

export default function TeacherMessages() {
  const [selectedChat, setSelectedChat] = useState(1);
  const [newMessage, setNewMessage] = useState('');

  const navigation = [
    {
      name: 'Dashboard',
      path: '/professor/dashboard',
      icon: <LayoutDashboard className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      name: 'Alunos',
      path: '/professor/alunos',
      icon: <Users className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      name: 'Relatórios',
      path: '/professor/relatorios',
      icon: <FileText className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      name: 'Tarefas',
      path: '/professor/tarefas',
      icon: <ListTodo className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      name: 'Mensagens',
      path: '/professor/mensagens',
      icon: <MessageCircle className="w-4 h-4" strokeWidth={1.5} />,
      active: true,
    },
  ];

  const chats = [
    {
      id: 1,
      name: 'Sra. Silva (Mãe do João)',
      lastMessage: 'Obrigada pelo relatório!',
      time: 'Há 1h',
      unread: 0,
    },
    {
      id: 2,
      name: 'Sr. Santos (Pai da Maria)',
      lastMessage: 'Gostaria de agendar uma reunião',
      time: 'Há 3h',
      unread: 2,
    },
    {
      id: 3,
      name: 'Sra. Costa (Mãe do Pedro)',
      lastMessage: 'Como está o desempenho dele?',
      time: 'Ontem',
      unread: 0,
    },
  ];

  const messages = [
    {
      id: 1,
      sender: 'other',
      text: 'Bom dia, Professora! Como está o João?',
      time: '10:30',
    },
    {
      id: 2,
      sender: 'me',
      text: 'Bom dia! O João está indo muito bem. Demonstra grande interesse em Matemática.',
      time: '10:32',
    },
    {
      id: 3,
      sender: 'other',
      text: 'Que ótimo! Obrigada pelo relatório detalhado.',
      time: '10:35',
    },
    {
      id: 4,
      sender: 'me',
      text: 'De nada! Estou à disposição para qualquer dúvida.',
      time: '10:36',
    },
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      setNewMessage('');
    }
  };

  return (
    <DashboardLayout
      userType="teacher"
      userName="Prof. Ana Silva"
      userInitials="AS"
      navigation={navigation}
      notificationCount={5}
    >
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Mensagens</h1>
          <p className="text-muted-foreground">Comunicação com responsáveis</p>
        </div>

        <Card className="border-0 shadow-soft overflow-hidden">
          <div className="flex h-[600px]">
            {/* Chat List */}
            <div className="w-80 border-r border-border">
              <div className="p-4 border-b border-border">
                <Input
                  placeholder="Buscar conversas..."
                  className="bg-input-background border-0"
                />
              </div>
              <ScrollArea className="h-[calc(600px-73px)]">
                {chats.map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => setSelectedChat(chat.id)}
                    className={`w-full p-4 flex items-center gap-3 border-b border-border hover:bg-muted transition-colors ${
                      selectedChat === chat.id ? 'bg-muted' : ''
                    }`}
                  >
                    <Avatar className="h-10 w-10 flex-shrink-0">
                      <AvatarFallback className="bg-secondary text-secondary-foreground">
                        {chat.name.split(' ')[0][0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 text-left min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-sm truncate">{chat.name}</p>
                        {chat.unread > 0 && (
                          <span className="flex-shrink-0 ml-2 px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                            {chat.unread}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{chat.lastMessage}</p>
                      <p className="text-xs text-muted-foreground mt-1">{chat.time}</p>
                    </div>
                  </button>
                ))}
              </ScrollArea>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b border-border flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-secondary text-secondary-foreground">
                    S
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">Sra. Silva (Mãe do João)</p>
                  <p className="text-xs text-muted-foreground">Online</p>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                          message.sender === 'me'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-foreground'
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.sender === 'me' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                          }`}
                        >
                          {message.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Message Input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <Button type="button" variant="ghost" size="icon">
                    <Paperclip className="w-5 h-5" strokeWidth={1.5} />
                  </Button>
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Digite sua mensagem..."
                    className="flex-1 bg-input-background border-0"
                  />
                  <Button type="submit" size="icon">
                    <Send className="w-5 h-5" strokeWidth={1.5} />
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
