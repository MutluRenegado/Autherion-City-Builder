import React, { useState, useEffect, useRef } from 'react';
import { chatService, ChatMessage } from '../../services/social/ChatService';
import { historyService } from '../../services/history';
import { MessageSquare, Activity, Send, Pin, Shield, X } from 'lucide-react';

interface CityChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CityChatDrawer: React.FC<CityChatDrawerProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'activity'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubChat = chatService.onMessagesUpdated(msgs => setMessages([...msgs]));
    const unsubAct = historyService.onLogsUpdated(acts => setActivities(acts.map(a => ({
      id: a.id,
      timestamp: a.timestamp,
      actorName: 'System',
      action: a.title,
      details: a.description
    }))));
    return () => {
      unsubChat();
      unsubAct();
    };
  }, []);

  useEffect(() => {
    if (isOpen && activeTab === 'chat') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, activeTab]);

  if (!isOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    chatService.sendMessage('team', inputText.trim());
    setInputText('');
  };

  return (
    <div className="fixed right-4 bottom-4 top-20 w-80 md:w-96 z-40 bg-slate-900/95 border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-md">
      
      {/* Header Tabs */}
      <div className="bg-slate-950/80 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex space-x-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'chat' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>City Chat</span>
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'activity' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Audit Log</span>
          </button>
        </div>
        <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs text-slate-200">
        {activeTab === 'chat' ? (
          <>
            {messages.map(msg => (
              <div 
                key={msg.id} 
                className={`p-3 rounded-xl border ${
                  msg.isPinned 
                    ? 'bg-amber-950/30 border-amber-500/30 text-amber-200' 
                    : 'bg-slate-800/60 border-slate-700/50'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-cyan-300 flex items-center gap-1">
                    {msg.isPinned && <Pin className="w-3 h-3 text-amber-400" />}
                    {msg.senderName}
                  </span>
                  <span className="text-[10px] text-slate-500">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p className="text-slate-300 leading-relaxed">{msg.text}</p>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </>
        ) : (
          activities.map(act => (
            <div key={act.id} className="bg-slate-950/40 border border-slate-800/80 p-2.5 rounded-lg">
              <div className="flex justify-between text-slate-400 text-[10px] mb-0.5">
                <span className="font-semibold text-indigo-400">{act.actorName}</span>
                <span>{new Date(act.timestamp).toLocaleTimeString()}</span>
              </div>
              <div className="font-semibold text-white">{act.action}</div>
              <div className="text-slate-400 mt-0.5">{act.details}</div>
            </div>
          ))
        )}
      </div>

      {/* Input footer for Chat */}
      {activeTab === 'chat' && (
        <form onSubmit={handleSend} className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2">
          <input
            type="text"
            placeholder="Type message to team..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-slate-900 border border-slate-700 text-xs px-3 py-2 rounded-xl text-white focus:outline-none focus:border-cyan-500"
          />
          <button type="submit" className="bg-cyan-600 hover:bg-cyan-500 text-white p-2 rounded-xl transition-all">
            <Send className="w-4 h-4" />
          </button>
        </form>
      )}

    </div>
  );
};
