'use client'

import { useState, useRef, useEffect } from 'react'
import { chats, users } from '@/data/mockData'

interface ChatConversationProps {
  chatId: string
  onBack: () => void
}

export default function ChatConversation({ chatId, onBack }: ChatConversationProps) {
  const [messageText, setMessageText] = useState('')
  const [showInfo, setShowInfo] = useState(false) // Toggle for Contact Info sidebar
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const chat = chats.find((c) => c.id === chatId)
  const user = users.find((u) => u.id === chat?.userId)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chat?.messages, chatId])

  if (!chat || !user) {
    return <div className="flex-1 flex items-center justify-center">Chat not found</div>
  }

  const handleSend = () => {
    if (messageText.trim()) {
      console.log('Sending message:', messageText)
      setMessageText('')
    }
  }

  const formatTime = (date: Date) => {
    const hours = date.getHours()
    const minutes = date.getMinutes()
    const ampm = hours >= 12 ? 'PM' : 'AM'
    const displayHours = hours % 12 || 12
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${ampm}`
  }

  return (
    <div className="flex-1 flex">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button onClick={onBack} className="lg:hidden p-2 hover:bg-gray-100 rounded">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
              {user.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{user.name}</h3>
              <p className="text-sm text-gray-500">{user.phone}</p>
            </div>
          </div>
          {/* Info Toggle Button */}
          <button
            onClick={() => setShowInfo(!showInfo)}
            className={`p-2 rounded hover:bg-gray-100 ${showInfo ? 'text-blue-600 bg-blue-50' : 'text-gray-600'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chat.messages.map((message) => {
            const isFromUser = message.userId === user.id
            return (
              <div
                key={message.id}
                className={`flex ${isFromUser ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md xl:max-w-lg ${isFromUser ? 'bg-gray-100' : 'bg-blue-500 text-white'
                    } rounded-lg p-3`}
                >
                  <p className="text-sm">{message.content}</p>
                  <span className={`text-xs ${isFromUser ? 'text-gray-500' : 'text-blue-100'} mt-1 block`}>
                    {formatTime(message.timestamp)}
                  </span>
                </div>
              </div>
            )
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-.464 5.535a1 1 0 10-1.415-1.414 3 3 0 01-4.242 0 1 1 0 00-1.415 1.414 5 5 0 007.072 0z" clipRule="evenodd" />
              </svg>
            </button>
            <input
              type="text"
              placeholder="Write message here..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
            </button>
            <button
              onClick={handleSend}
              className="p-2 bg-blue-500 text-white hover:bg-blue-600 rounded"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Contact Info Sidebar */}
      {showInfo && (
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          <div className="h-[73px] p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Contact info</h3>
            <button onClick={() => setShowInfo(false)} className="p-1 hover:bg-gray-100 rounded">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {/* Profile Avatar */}
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center text-white text-3xl font-semibold mb-4">
                {user.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <h2 className="text-xl font-semibold text-gray-900 text-center">{user.name}</h2>
              <p className="text-blue-500 font-medium mt-1">{user.phone}</p>
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Email:</h4>
                <p className="text-blue-500 underline text-sm">{user.email || 'No email provided'}</p>
              </div>

              {/* Media Section */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                    </svg>
                    <h4 className="font-medium text-gray-700">Media, links, docs</h4>
                  </div>
                  <span className="text-gray-400 text-sm">12</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-blue-400 to-cyan-300"></div>
                  </div>
                  <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-purple-400 to-pink-300"></div>
                  </div>
                  <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-green-400 to-teal-300"></div>
                  </div>
                  <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-xs text-gray-500">+9</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}