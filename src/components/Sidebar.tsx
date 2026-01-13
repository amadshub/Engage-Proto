import { View } from '@/app/page'
import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

interface SidebarProps {
  activeView: View
  onViewChange: (view: View) => void
  showBackButton?: boolean
  onBack?: () => void
}

export default function Sidebar({ activeView, onViewChange, showBackButton, onBack }: SidebarProps) {
  const [showApps, setShowApps] = useState(false)
  const [buttonRect, setButtonRect] = useState<DOMRect | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleAppsClick = () => {
    if (buttonRef.current) {
      setButtonRect(buttonRef.current.getBoundingClientRect())
    }
    setShowApps(!showApps)
  }

  // Close menu on scroll or resize to prevent misalignment if we don't track it
  useEffect(() => {
    const handleScroll = () => setShowApps(false)
    window.addEventListener('scroll', handleScroll, true)
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll, true)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])


  const menuItems = [
    {
      id: 'chats' as View,
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
          <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
        </svg>
      ),
      label: 'Chats',
    },
    {
      id: 'groups' as View,
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
        </svg>
      ),
      label: 'Groups',
    },
    {
      id: 'contacts' as View,
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
      ),
      label: 'Contacts',
    },
  ]

  return (
    <>
      <aside className="w-16 bg-[#e8f1f9] border-r border-gray-200 flex flex-col items-center py-4 space-y-6 z-50 relative">
        {showBackButton ? (
          <button
            onClick={onBack}
            className="p-3 hover:bg-blue-200 rounded-lg text-blue-700 transition-colors"
            title="Back"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        ) : (
          <div className="text-center mb-4 relative">
            <button
              ref={buttonRef}
              onClick={handleAppsClick}
              className={`p-3 rounded-lg transition-colors ${showApps ? 'bg-blue-200 text-blue-800' : 'hover:bg-blue-200 text-blue-700'}`}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
            </button>
            <div className="text-xs text-gray-600 mt-1">Apps</div>
          </div>
        )}

        <div className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex flex-col items-center justify-center p-2 rounded-lg transition-colors space-y-1 ${activeView === item.id
                ? 'bg-blue-500 text-white'
                : 'text-gray-500 hover:bg-blue-100 hover:text-blue-700'
                }`}
              title={item.label}
            >
              {item.icon}
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-gray-300 space-y-2">
          <button className="p-3 text-gray-600 hover:bg-blue-200 rounded-lg" title="Settings">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
            </svg>
          </button>
          <div className="text-center px-2">
            <div className="text-[10px] text-gray-500 leading-tight">
              Transmit<br />© 2025<br />v.2.75.15
            </div>
          </div>
        </div>
      </aside>

      {/* Portal for Apps Menu */}
      {showApps && mounted && buttonRect && createPortal(
        <div
          className="fixed w-48 bg-white rounded-lg shadow-xl border border-gray-100 z-[9999] overflow-hidden text-left"
          style={{
            left: `${buttonRect.right + 10}px`, // 10px offset from button
            top: `${buttonRect.top}px`,
          }}
        >
          {/* Overlay to close when clicking outside (transparent) */}
          <div
            className="fixed inset-0 z-[-1]"
            onClick={() => setShowApps(false)}
          />

          <div className="p-2 border-b border-gray-100 bg-gray-50">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Your Apps</span>
          </div>
          <div className="p-1 relative z-10 bg-white">
            <button className="w-full flex items-center space-x-3 p-2 rounded hover:bg-blue-50 bg-blue-50 text-blue-700">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div className="text-left">
                <div className="font-semibold text-sm">Engage</div>
                <div className="text-xs text-gray-500">Messaging</div>
              </div>
            </button>
            <button className="w-full flex items-center space-x-3 p-2 rounded hover:bg-gray-50 text-gray-700">
              <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              </div>
              <div className="text-left">
                <div className="font-semibold text-sm">Campaigns</div>
                <div className="text-xs text-gray-500">Marketing</div>
              </div>
            </button>
          </div>
        </div>,
        document.body
      )}
    </>
  )
}