import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { MessageSquare, Send, User, CheckCheck, Clock } from 'lucide-react';

export const MessagesView: React.FC = () => {
  const { currentUser, allUsers } = useAuth();
  const { messages, sendMessage } = useApp();

  const [selectedUser, setSelectedUser] = useState<string>(
    currentUser?.role === 'STUDENT'
      ? 'u_sup_1'
      : 'u_student_1'
  );
  const [inputText, setInputText] = useState('');

  const targetUser = allUsers.find((u) => u.id === selectedUser);

  // Relevant users to chat with
  const contactUsers = allUsers.filter((u) => u.id !== currentUser?.id);

  // Thread messages between currentUser and selectedUser
  const threadMessages = messages.filter(
    (m) =>
      (m.senderId === currentUser?.id && m.receiverId === selectedUser) ||
      (m.senderId === selectedUser && m.receiverId === currentUser?.id)
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedUser) return;
    sendMessage(selectedUser, inputText.trim());
    setInputText('');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden h-[calc(100vh-10rem)] flex flex-col md:flex-row">
      {/* Contacts List */}
      <div className="w-full md:w-80 border-r border-slate-200 flex flex-col bg-slate-50/50">
        <div className="p-4 border-b border-slate-200">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-blue-600" />
            <span>Academic Messages</span>
          </h2>
          <p className="text-3xs text-slate-500 mt-0.5">Faculty, supervisors, and student liaisons</p>
        </div>

        <div className="overflow-y-auto flex-1 divide-y divide-slate-100">
          {contactUsers.map((u) => {
            const isSelected = u.id === selectedUser;
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => setSelectedUser(u.id)}
                className={`w-full p-3.5 text-left flex items-center gap-3 transition-colors ${
                  isSelected ? 'bg-white border-l-4 border-blue-600 shadow-2xs' : 'hover:bg-slate-100/60'
                }`}
              >
                <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs text-slate-700 shrink-0">
                  {u.firstName[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 truncate">
                      {u.firstName} {u.lastName}
                    </span>
                  </div>
                  <span className="text-3xs text-slate-500 font-medium block truncate">
                    {u.role.replace('_', ' ')}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat Thread */}
      <div className="flex-1 flex flex-col bg-white">
        {targetUser ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                  {targetUser.firstName[0]}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900">
                    {targetUser.firstName} {targetUser.lastName}
                  </h3>
                  <p className="text-3xs text-slate-500">
                    {targetUser.role.replace('_', ' ')} • {targetUser.organization || targetUser.department}
                  </p>
                </div>
              </div>
            </div>

            {/* Message History */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/30">
              {threadMessages.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  <MessageSquare className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p>No messages exchanged yet.</p>
                  <p className="text-3xs mt-0.5">Send a message to start the consultation thread.</p>
                </div>
              ) : (
                threadMessages.map((msg) => {
                  const isMe = msg.senderId === currentUser?.id;
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-md p-3 rounded-2xl text-xs leading-relaxed ${
                          isMe
                            ? 'bg-blue-600 text-white rounded-br-xs shadow-2xs'
                            : 'bg-white border border-slate-200 text-slate-800 rounded-bl-xs shadow-2xs'
                        }`}
                      >
                        {msg.content}
                      </div>
                      <span className="text-3xs text-slate-400 mt-1 font-mono flex items-center gap-1">
                        {msg.sentAt.slice(11)}
                        {isMe && <CheckCheck className="w-3 h-3 text-blue-500" />}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            {/* Input Footer */}
            <form onSubmit={handleSend} className="p-3 border-t border-slate-200 flex items-center gap-2">
              <input
                type="text"
                required
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Message ${targetUser.firstName}...`}
                className="flex-1 px-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-2xs shadow-blue-500/20 flex items-center gap-1.5 transition-all"
              >
                <span>Send</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-400 text-xs">
            Select a contact to begin messaging.
          </div>
        )}
      </div>
    </div>
  );
};
