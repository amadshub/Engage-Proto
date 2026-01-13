'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import ChatsView from '@/components/ChatsView'
import GroupsView from '@/components/GroupsView'
import ContactsView from '@/components/ContactsView'
import ChatConversation from '../components/ChatConversation'
import GroupConversation from '@/components/GroupConversation'
import DashboardView from '@/components/DashboardView'
import ReportsView from '@/components/ReportsView'

export type View = 'chats' | 'groups' | 'contacts' | 'dashboard' | 'reports' | 'subuser' | 'group-management'
export type Tab = 'dashboard' | 'reports' | 'subuser-management' | 'group-management'

export default function Home() {
  const [activeView, setActiveView] = useState<View>('chats')
  const [activeTab, setActiveTab] = useState<Tab | 'apps'>('apps') // Added 'apps' state to represent when sidebar is active
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null)
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null)
  const [showGroupInfo, setShowGroupInfo] = useState(false)

  // When sidebar view changes, ensure we are in 'apps' mode
  const handleViewChange = (view: View) => {
    setActiveView(view)
    setActiveTab('apps')
  }

  // When header tab changes, if it's not a sidebar-related tab, clear sidebar selection visual if needed
  // But for this app mechanics, "Dashboard" is a Tab. "Chats" is effectively under an "Apps" tab or similar.
  // We'll treat Dashboard/Reports as full overlay views, and Sidebar views as the underlying "Messenger" app.
  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab)
  }

  const handleChatSelect = (chatId: string) => {
    setSelectedChatId(chatId)
    setSelectedGroupId(null)
  }

  const handleGroupSelect = (groupId: string) => {
    setSelectedGroupId(groupId)
    setSelectedChatId(null)
    setShowGroupInfo(false)
  }

  const handleBackToChats = () => {
    // In desktop split view, we don't strictly need "back", but we can clear selection
    if (window.innerWidth < 1024) {
       setSelectedChatId(null)
       setSelectedGroupId(null)
       setShowGroupInfo(false)
    }
  }

  // Helper to render the specific list view (Chats, Groups, Contacts)
  const renderSidebarContent = () => {
    switch (activeView) {
      case 'chats':
        return <ChatsView onChatSelect={handleChatSelect} />
      case 'groups':
        return <GroupsView onGroupSelect={handleGroupSelect} />
      case 'contacts':
        return <ContactsView />
      default:
        return <ChatsView onChatSelect={handleChatSelect} />
    }
  }

  // Helper to render the main conversation area based on selection
  const renderConversationContent = () => {
    if (activeView === 'contacts') {
       return (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <p className="text-gray-400">Select a contact to start messaging</p>
        </div>
      )
    }

    if (selectedChatId) {
      return <ChatConversation chatId={selectedChatId} onBack={handleBackToChats} />
    }
    
    if (selectedGroupId) {
      return (
        <GroupConversation 
          groupId={selectedGroupId} 
          onBack={handleBackToChats}
          showInfo={showGroupInfo}
          onToggleInfo={() => setShowGroupInfo(!showGroupInfo)}
        />
      )
    }

    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center text-gray-400">
           <svg className="w-20 h-20 mx-auto mb-4 opacity-20" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
              <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
            </svg>
          <p>Select a conversation to start messaging</p>
        </div>
      </div>
    )
  }

  const renderMainContent = () => {
    if (activeTab === 'dashboard') return <DashboardView />
    if (activeTab === 'reports') return <ReportsView />
    if (activeTab === 'subuser-management' || activeTab === 'group-management') {
      return (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🔧</div>
            <div className="text-gray-500">Feature under development</div>
          </div>
        </div>
      )
    }

    // Default: 'apps' mode (Messenger)
    // We render Sidebar content (List) + Conversation content (Detail)
    return (
      <div className="flex flex-1 overflow-hidden">
        {/* List Pane - Hidden on mobile if conversation selected */}
        <div className={`${(selectedChatId || selectedGroupId) ? 'hidden lg:block' : 'block'} h-full flex`}>
            {renderSidebarContent()}
        </div>
        
        {/* Conversation Pane - Hidden on mobile if no conversation selected */}
        <div className={`${(!selectedChatId && !selectedGroupId) ? 'hidden lg:flex' : 'flex'} flex-1 h-full`}>
            {renderConversationContent()}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Header activeTab={activeTab === 'apps' ? null : activeTab} onTabChange={handleTabChange} />
      <div className="flex flex-1 overflow-hidden">
        {/* App Sidebar - Always visible unless in full-screen tabs like Dashboard (optional, but requested layout implies Sidebar is part of the shell) */}
        {/* Actually, if we are in Dashboard, do we show the sidebar? 
            Original code showed Sidebar ALWAYS. 
            The broken behavior was that Sidebar state vs Tab state was confusing.
            Let's keep Sidebar always visible as the "App Switcher" and treat Dashboard as one of the apps OR 
            treat Dashboard as a Tab that overlays the 'Messenger' app.
            Let's go with: Sidebar controls the VIEW within the 'Messenger' context. Header controls top-level Sections.
            But wait, if I click 'Dashboard' in Header, what should happen to Sidebar?
            The Sidebar items are 'Chats', 'Groups', 'Contacts'. These are sub-views of specific messaging functionality.
            So if I am on Dashboard, the Sidebar (Messenger controls) might not be relevant, OR it stays but is inactive.
            Let's keep it simple: Sidebar is always there. 
        */}
        <Sidebar 
          activeView={activeView} 
          onViewChange={handleViewChange}
          showBackButton={false} // Handled by inner layout now
        />
        <main className="flex-1 flex overflow-hidden relative">
           {renderMainContent()}
        </main>
      </div>
    </div>
  )
}