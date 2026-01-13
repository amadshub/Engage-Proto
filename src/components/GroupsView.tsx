'use client'

import { useState } from 'react'
import { groups } from '@/data/mockData'

interface GroupsViewProps {
  onGroupSelect: (groupId: string) => void
}

export default function GroupsView({ onGroupSelect }: GroupsViewProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Groups</h2>
        <div className="relative">
          <input
            type="text"
            placeholder="Search by group name or number"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          <svg
            className="absolute left-3 top-2.5 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredGroups.map((group) => (
          <button
            key={group.id}
            onClick={() => onGroupSelect(group.id)}
            className="w-full p-4 border-b border-gray-100 hover:bg-gray-50 text-left transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                style={{ backgroundColor: group.color }}
              >
                {group.name.charAt(0) === '#' ? '#' : group.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{group.name}</h3>
                <p className="text-sm text-gray-500">{group.participants} participants</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}