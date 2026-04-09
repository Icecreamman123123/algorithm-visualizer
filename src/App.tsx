import { useState } from 'react'
import SortingVisualizer from './components/SortingVisualizer'
import PathfindingVisualizer from './components/PathfindingVisualizer'
import { BarChart2, Network } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState<'sorting' | 'pathfinding'>('sorting')

  const handleTabChange = (tab: 'sorting' | 'pathfinding') => {
    console.log('Tab changed to:', tab)
    setActiveTab(tab)
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Algorithm Visualizer
          </h1>
          <nav className="flex gap-2">
            <button
              onClick={() => handleTabChange('sorting')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                activeTab === 'sorting'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              Sorting
            </button>
            <button
              onClick={() => handleTabChange('pathfinding')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                activeTab === 'pathfinding'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <Network className="w-4 h-4" />
              Pathfinding
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        {activeTab === 'sorting' ? <SortingVisualizer /> : <PathfindingVisualizer />}
      </main>
    </div>
  )
}

export default App
