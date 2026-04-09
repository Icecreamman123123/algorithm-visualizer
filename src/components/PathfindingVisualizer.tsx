import { useState, useEffect, useRef } from 'react'
import { Play, RotateCcw, MousePointer2, Zap } from 'lucide-react'

type CellState = 'empty' | 'wall' | 'start' | 'end' | 'visited' | 'path'

interface Cell {
  row: number
  col: number
  state: CellState
  isPath: boolean
}

const PathfindingVisualizer = () => {
  const [grid, setGrid] = useState<Cell[][]>([])
  const [algorithm, setAlgorithm] = useState<'bfs' | 'dfs' | 'astar'>('bfs')
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(50)
  const speedRef = useRef(speed)
  const [startPos, setStartPos] = useState({ row: 10, col: 5 })
  const [endPos, setEndPos] = useState({ row: 10, col: 35 })
  const [isDrawing, setIsDrawing] = useState(false)
  const [drawMode, setDrawMode] = useState<'wall' | 'start' | 'end'>('wall')
  const [mazeDifficulty, setMazeDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium')

  const rows = 20
  const cols = 40

  // Update ref when speed changes
  useEffect(() => {
    speedRef.current = speed
  }, [speed])

  // Initialize grid
  const initializeGrid = () => {
    const newGrid: Cell[][] = []
    for (let r = 0; r < rows; r++) {
      const row: Cell[] = []
      for (let c = 0; c < cols; c++) {
        row.push({
          row: r,
          col: c,
          state: 'empty',
          isPath: false
        })
      }
      newGrid.push(row)
    }
    newGrid[startPos.row][startPos.col].state = 'start'
    newGrid[endPos.row][endPos.col].state = 'end'
    setGrid(newGrid)
  }

  useEffect(() => {
    initializeGrid()
  }, [])

  const handleClick = (row: number, col: number) => {
    if (isRunning) return

    const newGrid = [...grid]
    const cell = newGrid[row][col]

    if (drawMode === 'start') {
      newGrid[startPos.row][startPos.col].state = 'empty'
      cell.state = 'start'
      setStartPos({ row, col })
    } else if (drawMode === 'end') {
      newGrid[endPos.row][endPos.col].state = 'empty'
      cell.state = 'end'
      setEndPos({ row, col })
    } else {
      if (cell.state === 'empty') {
        cell.state = 'wall'
      } else if (cell.state === 'wall') {
        cell.state = 'empty'
      }
    }
    setGrid(newGrid)
  }

  const handleMouseDown = (row: number, col: number) => {
    if (isRunning) return
    setIsDrawing(true)
    handleClick(row, col)
  }

  const handleMouseEnter = (row: number, col: number) => {
    if (isRunning || !isDrawing) return
    if (drawMode === 'wall') {
      const newGrid = [...grid]
      const cell = newGrid[row][col]
      if (cell.state === 'empty') {
        cell.state = 'wall'
        setGrid(newGrid)
      }
    }
  }

  const handleMouseUp = () => {
    setIsDrawing(false)
  }

  const sleep = () => new Promise(resolve => setTimeout(resolve, speedRef.current))

  // BFS Algorithm
  const bfs = async () => {
    const newGrid = grid.map(row => row.map(cell => ({ ...cell })))
    const queue: { row: number; col: number }[] = [startPos]
    const visited = new Set<string>()
    const parent = new Map<string, { row: number; col: number }>()

    visited.add(`${startPos.row},${startPos.col}`)

    while (queue.length > 0 && isRunning) {
      const current = queue.shift()!
      const { row, col } = current

      if (row === endPos.row && col === endPos.col) {
        let curr = current
        while (curr) {
          const key = `${curr.row},${curr.col}`
          if (curr.row === startPos.row && curr.col === startPos.col) break
          newGrid[curr.row][curr.col].state = 'path'
          newGrid[curr.row][curr.col].isPath = true
          setGrid([...newGrid])
          await sleep()
          await new Promise(r => setTimeout(r, 30))
          curr = parent.get(key)
        }
        break
      }

      const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]]
      for (const [dr, dc] of directions) {
        const newRow = row + dr
        const newCol = col + dc
        const key = `${newRow},${newCol}`

        if (
          newRow >= 0 && newRow < rows &&
          newCol >= 0 && newCol < cols &&
          !visited.has(key) &&
          newGrid[newRow][newCol].state !== 'wall'
        ) {
          visited.add(key)
          parent.set(key, { row, col })
          queue.push({ row: newRow, col: newCol })

          if (newRow !== endPos.row || newCol !== endPos.col) {
            newGrid[newRow][newCol].state = 'visited'
            setGrid([...newGrid])
            await sleep()
            await new Promise(r => setTimeout(r, 20))
          }
        }
      }
    }

    newGrid[startPos.row][startPos.col].state = 'start'
    newGrid[endPos.row][endPos.col].state = 'end'
    setGrid([...newGrid])
    setIsRunning(false)
  }

  // DFS Algorithm (Depth-First Search)
  const dfs = async () => {
    const newGrid = grid.map(row => row.map(cell => ({ ...cell })))
    const visited = new Set<string>()
    const parent = new Map<string, { row: number; col: number }>()
    const stack: { row: number; col: number }[] = [startPos]

    visited.add(`${startPos.row},${startPos.col}`)

    while (stack.length > 0 && isRunning) {
      const current = stack.pop()!
      const { row, col } = current

      if (row === endPos.row && col === endPos.col) {
        let curr = current
        while (curr) {
          const key = `${curr.row},${curr.col}`
          if (curr.row === startPos.row && curr.col === startPos.col) break
          newGrid[curr.row][curr.col].state = 'path'
          newGrid[curr.row][curr.col].isPath = true
          setGrid([...newGrid])
          await sleep()
          await new Promise(r => setTimeout(r, 30))
          curr = parent.get(key)
        }
        break
      }

      const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]].reverse() // Reverse to prioritize going right/down first
      for (const [dr, dc] of directions) {
        const newRow = row + dr
        const newCol = col + dc
        const key = `${newRow},${newCol}`

        if (
          newRow >= 0 && newRow < rows &&
          newCol >= 0 && newCol < cols &&
          !visited.has(key) &&
          newGrid[newRow][newCol].state !== 'wall'
        ) {
          visited.add(key)
          parent.set(key, { row, col })
          stack.push({ row: newRow, col: newCol })

          if (newRow !== endPos.row || newCol !== endPos.col) {
            newGrid[newRow][newCol].state = 'visited'
            setGrid([...newGrid])
            await sleep()
            await new Promise(r => setTimeout(r, 20))
          }
        }
      }
    }

    newGrid[startPos.row][startPos.col].state = 'start'
    newGrid[endPos.row][endPos.col].state = 'end'
    setGrid([...newGrid])
    setIsRunning(false)
  }

  // A* Algorithm with Manhattan distance heuristic
  const astar = async () => {
    const newGrid = grid.map(row => row.map(cell => ({ ...cell })))
    const openSet = new Set<string>()
    const closedSet = new Set<string>()
    const gScore = new Map<string, number>()
    const fScore = new Map<string, number>()
    const parent = new Map<string, { row: number; col: number }>()

    const startKey = `${startPos.row},${startPos.col}`
    const endKey = `${endPos.row},${endPos.col}`

    gScore.set(startKey, 0)
    fScore.set(startKey, heuristic(startPos.row, startPos.col))
    openSet.add(startKey)

    while (openSet.size > 0 && isRunning) {
      // Find node with lowest fScore
      let lowestF = Infinity
      let currentKey = ''
      for (const key of openSet) {
        const f = fScore.get(key) ?? Infinity
        if (f < lowestF) {
          lowestF = f
          currentKey = key
        }
      }

      if (currentKey === endKey) {
        let curr = { row: endPos.row, col: endPos.col }
        const path: { row: number; col: number }[] = []
        while (curr) {
          path.unshift(curr)
          curr = parent.get(`${curr.row},${curr.col}`)
        }

        for (const cell of path) {
          if (cell.row !== startPos.row || cell.col !== startPos.col) {
            newGrid[cell.row][cell.col].state = 'path'
            newGrid[cell.row][cell.col].isPath = true
            setGrid([...newGrid])
            await sleep()
            await new Promise(r => setTimeout(r, 30))
          }
        }
        break
      }

      openSet.delete(currentKey)
      closedSet.add(currentKey)

      const [currRow, currCol] = currentKey.split(',').map(Number)
      const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]]

      for (const [dr, dc] of directions) {
        const newRow = currRow + dr
        const newCol = currCol + dc
        const neighborKey = `${newRow},${newCol}`

        if (
          newRow >= 0 && newRow < rows &&
          newCol >= 0 && newCol < cols &&
          !closedSet.has(neighborKey) &&
          newGrid[newRow][newCol].state !== 'wall'
        ) {
          const tentativeG = (gScore.get(currentKey) ?? 0) + 1
          const tentativeF = tentativeG + heuristic(newRow, newCol)

          if (!openSet.has(neighborKey) || tentativeF < (fScore.get(neighborKey) ?? Infinity)) {
            parent.set(neighborKey, { row: currRow, col: currCol })
            fScore.set(neighborKey, tentativeF)
            gScore.set(neighborKey, tentativeG)
            openSet.add(neighborKey)

            if (newRow !== endPos.row || newCol !== endPos.col) {
              newGrid[newRow][newCol].state = 'visited'
              setGrid([...newGrid])
              await sleep()
              await new Promise(r => setTimeout(r, 20))
            }
          }
        }
      }
    }

    newGrid[startPos.row][startPos.col].state = 'start'
    newGrid[endPos.row][endPos.col].state = 'end'
    setGrid([...newGrid])
    setIsRunning(false)
  }

  const heuristic = (row: number, col: number) => {
    return Math.abs(row - endPos.row) + Math.abs(col - endPos.col)
  }

  const startPathfinding = () => {
    if (isRunning) return
    setIsRunning(true)
  }

  // Trigger pathfinding when isRunning changes
  useEffect(() => {
    if (!isRunning) return

    // Clear previous path
    const newGrid = grid.map(row => row.map(cell => ({
      ...cell,
      state: cell.state === 'visited' || cell.state === 'path' ? 'empty' : cell.state,
      isPath: false
    })))
    setGrid(newGrid)

    setTimeout(() => {
      if (algorithm === 'bfs') {
        bfs()
      } else if (algorithm === 'dfs') {
        dfs()
      } else if (algorithm === 'astar') {
        astar()
      }
    }, 100)
  }, [isRunning, algorithm])

  const reset = () => {
    setIsRunning(false)
    initializeGrid()
  }

  const clearWalls = () => {
    if (isRunning) return
    const newGrid = grid.map(row => row.map(cell => ({
      ...cell,
      state: cell.state === 'wall' ? 'empty' : cell.state
    })))
    setGrid(newGrid)
  }

  const generateRandomMaze = () => {
    if (isRunning) return
    
    // Start with all walls
    const newGrid = grid.map(row => row.map(cell => ({
      ...cell,
      state: 'wall'
    })))

    // Recursive backtracking maze generation
    const carve = (r: number, c: number) => {
      newGrid[r][c].state = 'empty'
      
      const directions = [
        [-2, 0], [2, 0], [0, -2], [0, 2]
      ].sort(() => Math.random() - 0.5)

      for (const [dr, dc] of directions) {
        const newRow = r + dr
        const newCol = c + dc

        if (
          newRow >= 0 && newRow < rows &&
          newCol >= 0 && newCol < cols &&
          newGrid[newRow][newCol].state === 'wall'
        ) {
          // Carve through the wall between cells
          newGrid[r + dr / 2][c + dc / 2].state = 'empty'
          carve(newRow, newCol)
        }
      }
    }

    // Difficulty-based parameters
    const extraPassageProbability = mazeDifficulty === 'easy' ? 0.5 : mazeDifficulty === 'medium' ? 0.2 : 0.05

    // Start from an odd position to ensure walls are properly placed
    carve(1, 1)

    // Add extra passages based on difficulty
    for (let r = 1; r < rows - 1; r++) {
      for (let c = 1; c < cols - 1; c++) {
        if (newGrid[r][c].state === 'wall' && Math.random() < extraPassageProbability) {
          // Only add passages that connect to existing empty cells
          const hasEmptyNeighbor = 
            (r > 0 && newGrid[r-1][c].state === 'empty') ||
            (r < rows-1 && newGrid[r+1][c].state === 'empty') ||
            (c > 0 && newGrid[r][c-1].state === 'empty') ||
            (c < cols-1 && newGrid[r][c+1].state === 'empty')
          
          if (hasEmptyNeighbor) {
            newGrid[r][c].state = 'empty'
          }
        }
      }
    }

    // Ensure start and end are accessible
    newGrid[startPos.row][startPos.col].state = 'start' as CellState
    newGrid[endPos.row][endPos.col].state = 'end' as CellState

    // Clear path around start and end
    const clearAround = (r: number, c: number) => {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr
          const nc = c + dc
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
            if (newGrid[nr][nc].state === 'wall') {
              newGrid[nr][nc].state = 'empty'
            }
          }
        }
      }
    }

    clearAround(startPos.row, startPos.col)
    clearAround(endPos.row, endPos.col)

    setGrid(newGrid as Cell[][])
  }

  const getCellColor = (state: CellState) => {
    switch (state) {
      case 'empty': return 'bg-gray-700'
      case 'wall': return 'bg-gray-900'
      case 'start': return 'bg-green-500'
      case 'end': return 'bg-red-500'
      case 'visited': return 'bg-blue-400'
      case 'path': return 'bg-yellow-400'
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="bg-gray-800 rounded-lg p-6 space-y-4">
        <div className="flex flex-wrap gap-4 items-center">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Algorithm</label>
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value as any)}
              disabled={isRunning}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:border-purple-500"
            >
              <option value="bfs">BFS (Breadth-First Search)</option>
              <option value="dfs">DFS (Depth-First Search)</option>
              <option value="astar">A* (A-Star)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Draw Mode</label>
            <select
              value={drawMode}
              onChange={(e) => setDrawMode(e.target.value as any)}
              disabled={isRunning}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:border-purple-500"
            >
              <option value="wall">Walls</option>
              <option value="start">Start Point</option>
              <option value="end">End Point</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Maze Difficulty</label>
            <select
              value={mazeDifficulty}
              onChange={(e) => setMazeDifficulty(e.target.value as any)}
              disabled={isRunning}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:border-purple-500"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Speed: {speed}ms</label>
            <input
              type="range"
              min="2"
              max="250"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              disabled={isRunning}
              className="w-32"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={startPathfinding}
            disabled={isRunning}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 px-6 py-2 rounded-lg transition"
          >
            <Play className="w-4 h-4" />
            {isRunning ? 'Running...' : 'Start'}
          </button>
          <button
            onClick={reset}
            disabled={isRunning}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 px-6 py-2 rounded-lg transition"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button
            onClick={clearWalls}
            disabled={isRunning}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 px-6 py-2 rounded-lg transition"
          >
            <MousePointer2 className="w-4 h-4" />
            Clear Walls
          </button>
          <button
            onClick={generateRandomMaze}
            disabled={isRunning}
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-600 px-6 py-2 rounded-lg transition"
          >
            <Zap className="w-4 h-4" />
            Generate Maze ({mazeDifficulty})
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="bg-gray-800 rounded-lg p-6 overflow-x-auto">
        <div
          className="inline-grid gap-0.5"
          style={{ gridTemplateColumns: `repeat(${cols}, 16px)` }}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {grid.map((row, rowIndex) =>
            row.map((cell, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`w-4 h-4 ${getCellColor(cell.state)} cursor-pointer transition-colors duration-100 hover:opacity-80`}
                onMouseDown={() => handleMouseDown(rowIndex, colIndex)}
                onMouseEnter={() => handleMouseEnter(rowIndex, colIndex)}
              />
            ))
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-gray-800 rounded-lg p-4">
        <div className="flex flex-wrap gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-700 rounded" />
            <span>Empty</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-900 rounded" />
            <span>Wall</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded" />
            <span>Start</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded" />
            <span>End</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-400 rounded" />
            <span>Visited</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-400 rounded" />
            <span>Path</span>
          </div>
        </div>
      </div>

      {/* Algorithm Info */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          {algorithm === 'bfs' ? 'BFS (Breadth-First Search)' : algorithm === 'dfs' ? 'DFS (Depth-First Search)' : 'A* (A-Star)'}
        </h3>
        <p className="text-gray-400 text-sm">
          {algorithm === 'bfs' && 'BFS explores all neighbors at the present depth before moving to nodes at the next depth level. Guarantees the shortest path in unweighted graphs. Time Complexity: O(V + E), Space: O(V)'}
          {algorithm === 'dfs' && 'DFS explores as far as possible along each branch before backtracking. Does NOT guarantee the shortest path but uses less memory. Time Complexity: O(V + E), Space: O(V)'}
          {algorithm === 'astar' && "A* uses a heuristic to guide the search towards the goal, making it more efficient than BFS. Guarantees the shortest path. Uses Manhattan distance heuristic. Time Complexity: O(E), Space: O(E)"}
        </p>
        <p className="text-gray-500 text-xs mt-2">
          💡 Click and drag to draw walls. Use the dropdown to change draw mode to move start/end points. Select maze difficulty (Easy/Medium/Hard) and click "Generate Maze" to create a random maze! Easy has more open space, Hard has more walls and complexity.
        </p>
      </div>
    </div>
  )
}

export default PathfindingVisualizer
