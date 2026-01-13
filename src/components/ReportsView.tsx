export default function ReportsView() {
  return (
    <div className="flex-1 flex items-center justify-center bg-white">
      <div className="text-center">
        <div className="w-32 h-32 mx-auto mb-6 text-blue-200">
          <svg fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
            <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-300 mb-2">Reports</h2>
        <p className="text-gray-400">Detailed reports and analytics coming soon</p>
      </div>
    </div>
  )
}