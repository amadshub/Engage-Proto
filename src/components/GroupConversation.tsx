'use client'

import { useState, useRef, useEffect } from 'react'
import { groups } from '@/data/mockData'

interface GroupConversationProps {
  groupId: string
  onBack: () => void
  showInfo: boolean
  onToggleInfo: () => void
}

export default function GroupConversation({ groupId, onBack, showInfo, onToggleInfo }: GroupConversationProps) {
  const [messageText, setMessageText] = useState('')
  const [activeTab, setActiveTab] = useState<'subusers' | 'members'>('members')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const group = groups.find((g) => g.id === groupId)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [group?.messages, groupId])

  if (!group) {
    return <div className="flex-1 flex items-center justify-center">Group not found</div>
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
        {/* Group Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button onClick={onBack} className="lg:hidden p-2 hover:bg-gray-100 rounded">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
              style={{ backgroundColor: group.color }}
            >
              {group.name.charAt(0) === '#' ? '#' : group.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{group.name}</h3>
              <p className="text-sm text-gray-500">{group.participants} participants</p>
            </div>
          </div>
          <button
            onClick={onToggleInfo}
            className="p-2 hover:bg-gray-100 rounded text-gray-600"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {group.messages.map((message) => {
            const sender = group.members.find((m) => m.id === message.userId)
            const isFromMe = message.userId === 'me'

            return (
              <div key={message.id} className={`flex ${isFromMe ? 'justify-end' : 'justify-start'}`}>
                {!isFromMe && (
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-semibold mr-2 flex-shrink-0">
                    {sender?.name.split(' ').map((n) => n[0]).join('') || 'U'}
                  </div>
                )}
                <div className={`max-w-xs lg:max-w-md xl:max-w-lg`}>
                  {!isFromMe && sender && (
                    <div className="text-xs text-gray-600 mb-1 font-medium">{sender.name}</div>
                  )}
                  <div
                    className={`${isFromMe ? 'bg-blue-500 text-white' : 'bg-gray-100'
                      } rounded-lg p-3`}
                  >
                    {message.type === 'text' && <p className="text-sm">{message.content}</p>}
                    {message.type === 'image' && (
                      <div className="w-48 h-48 bg-gradient-to-br from-blue-400 to-purple-600 rounded-lg"></div>
                    )}
                    {message.type === 'file' && (
                      <div className="flex items-center space-x-2 p-2 bg-white rounded border border-gray-200">
                        <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                        </svg>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{message.fileName}</p>
                          <p className="text-xs text-gray-500">PDF</p>
                        </div>
                      </div>
                    )}
                    <span className={`text-xs ${isFromMe ? 'text-blue-100' : 'text-gray-500'} mt-1 block`}>
                      {formatTime(message.timestamp)}
                    </span>
                  </div>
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

      {/* Group Info Sidebar */}
      {showInfo && (
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          <div className="h-[73px] p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Group Info</h3>
            <button onClick={onToggleInfo} className="p-1 hover:bg-gray-100 rounded">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {/* Group Avatar and Name */}
            <div className="p-6 text-center border-b border-gray-200">
              <div
                className="w-20 h-20 rounded-full mx-auto flex items-center justify-center text-white font-bold text-2xl mb-3"
                style={{ backgroundColor: group.color }}
              >
                {group.name.charAt(0) === '#' ? '#' : group.name.charAt(0)}
              </div>
              <h2 className="font-semibold text-gray-900 text-lg">{group.name}</h2>
              <p className="text-sm text-gray-500">{group.participants} participants</p>
            </div>

            {/* Media Section */}
            {group.media.length > 0 && (
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-700">Media, links, docs</h4>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {group.media.map((_, index) => (
                    <div key={index} className="aspect-square bg-gradient-to-br from-blue-400 to-purple-600 rounded"></div>
                  ))}
                </div>
              </div>
            )}

            {/* Members Tabs */}
            <div className="p-4">
              <div className="flex space-x-4 mb-4 border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('subusers')}
                  className={`pb-2 px-1 text-sm font-medium ${activeTab === 'subusers'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600'
                    }`}
                >
                  Subusers
                </button>
                <button
                  onClick={() => setActiveTab('members')}
                  className={`pb-2 px-1 text-sm font-medium ${activeTab === 'members'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600'
                    }`}
                >
                  Members
                </button>
              </div>

              <div className="space-y-3">
                {activeTab === 'members' && group.members.map((member) => (
                  <div key={member.id} className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm">
                      {member.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 text-sm">{member.name}</h4>
                      <p className="text-xs text-gray-500">{member.phone}</p>
                    </div>
                  </div>
                ))}
                {activeTab === 'subusers' && (
                  <div className="text-center text-gray-500 text-sm py-4">
                    {group.participants} Subusers
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}