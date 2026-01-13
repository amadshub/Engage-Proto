export default function DashboardView() {
  return (
    <div className="flex-1 flex items-center justify-center bg-white">
      <div className="text-center">
        <div className="w-32 h-32 mx-auto mb-6 text-blue-200">
          <svg fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-300 mb-2">Dashboard</h2>
        <p className="text-gray-400">Analytics and insights coming soon</p>
      </div>
    </div>
  )
}