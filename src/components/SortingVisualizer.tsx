import { useState, useEffect, useRef } from 'react'
import { Play, RotateCcw, Shuffle, Zap } from 'lucide-react'

interface Bar {
  value: number
  state: 'default' | 'comparing' | 'swapping' | 'sorted'
}

const SortingVisualizer = () => {
  const [array, setArray] = useState<Bar[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(50)
  const speedRef = useRef(speed)
  const [arraySize, setArraySize] = useState(20)
  const [algorithm, setAlgorithm] = useState<'bubble' | 'selection' | 'insertion' | 'merge' | 'quick'>('bubble')
  const algorithmRef = useRef<'bubble' | 'selection' | 'insertion' | 'merge' | 'quick' | null>(null)

  // Update ref when speed changes
  useEffect(() => {
    speedRef.current = speed
  }, [speed])

  // Initialize array
  const generateArray = () => {
    const newArray: Bar[] = []
    for (let i = 0; i < arraySize; i++) {
      newArray.push({
        value: Math.floor(Math.random() * 100) + 5,
        state: 'default'
      })
    }
    setArray(newArray)
  }

  useEffect(() => {
    generateArray()
  }, [arraySize])

  // Merge Sort helper
  const merge = async (arr: Bar[], left: number, mid: number, right: number) => {
    if (!isRunning) return

    const leftArr = arr.slice(left, mid + 1)
    const rightArr = arr.slice(mid + 1, right + 1)

    let i = 0, j = 0, k = left

    while (i < leftArr.length && j < rightArr.length) {
      if (!isRunning) return

      arr[k].state = 'comparing'
      setArray([...arr])
      await new Promise(r => setTimeout(r, speedRef.current))

      if (leftArr[i].value <= rightArr[j].value) {
        arr[k] = { ...leftArr[i], state: 'swapping' }
        i++
      } else {
        arr[k] = { ...rightArr[j], state: 'swapping' }
        j++
      }
      setArray([...arr])
      await new Promise(r => setTimeout(r, speedRef.current))
      arr[k].state = 'default'
      k++
    }

    while (i < leftArr.length) {
      if (!isRunning) return
      arr[k] = { ...leftArr[i], state: 'default' }
      setArray([...arr])
      i++
      k++
    }

    while (j < rightArr.length) {
      if (!isRunning) return
      arr[k] = { ...rightArr[j], state: 'default' }
      setArray([...arr])
      j++
      k++
    }
  }

  const mergeSortHelper = async (arr: Bar[], left: number, right: number) => {
    if (left < right && isRunning) {
      const mid = Math.floor((left + right) / 2)
      await mergeSortHelper(arr, left, mid)
      await mergeSortHelper(arr, mid + 1, right)
      await merge(arr, left, mid, right)
    }
  }

  // Quick Sort helper
  const partition = async (arr: Bar[], low: number, high: number): Promise<number> => {
    if (!isRunning) return low

    const pivot = arr[high].value
    arr[high].state = 'comparing'
    setArray([...arr])
    await new Promise(r => setTimeout(r, speedRef.current))

    let i = low - 1

    for (let j = low; j < high; j++) {
      if (!isRunning) return low

      arr[j].state = 'comparing'
      setArray([...arr])
      await new Promise(r => setTimeout(r, speedRef.current))

      if (arr[j].value < pivot) {
        i++
        arr[i].state = 'swapping'
        arr[j].state = 'swapping'
        setArray([...arr])
        await new Promise(r => setTimeout(r, speedRef.current))

        ;[arr[i], arr[j]] = [arr[j], arr[i]]
        setArray([...arr])
        await new Promise(r => setTimeout(r, speedRef.current))

        arr[i].state = 'default'
      }
      arr[j].state = 'default'
      setArray([...arr])
    }

    arr[i + 1].state = 'swapping'
    arr[high].state = 'swapping'
    setArray([...arr])
    await new Promise(r => setTimeout(r, speedRef.current))

    ;[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
    setArray([...arr])
    await new Promise(r => setTimeout(r, speedRef.current))

    arr[i + 1].state = 'default'
    arr[high].state = 'default'
    setArray([...arr])

    return i + 1
  }

  const quickSortHelper = async (arr: Bar[], low: number, high: number) => {
    if (low < high && isRunning) {
      const pi = await partition(arr, low, high)
      await quickSortHelper(arr, low, pi - 1)
      await quickSortHelper(arr, pi + 1, high)
    }
  }

  // Selection Sort
  const selectionSort = async () => {
    let arr = [...array]
    const n = arr.length

    for (let i = 0; i < n - 1; i++) {
      if (!isRunning) return

      let minIdx = i
      arr[i].state = 'comparing'
      setArray([...arr])
      await new Promise(r => setTimeout(r, speedRef.current))

      for (let j = i + 1; j < n; j++) {
        if (!isRunning) return

        arr[j].state = 'comparing'
        setArray([...arr])
        await new Promise(r => setTimeout(r, speedRef.current))

        if (arr[j].value < arr[minIdx].value) {
          arr[minIdx].state = 'default'
          minIdx = j
          arr[j].state = 'swapping'
          setArray([...arr])
          await new Promise(r => setTimeout(r, speedRef.current))
        }

        arr[j].state = 'default'
        setArray([...arr])
      }

      if (minIdx !== i) {
        arr[i].state = 'swapping'
        arr[minIdx].state = 'swapping'
        setArray([...arr])
        await new Promise(r => setTimeout(r, speedRef.current))

        const temp = arr[i]
        arr[i] = arr[minIdx]
        arr[minIdx] = temp
        setArray([...arr])
        await new Promise(r => setTimeout(r, speedRef.current))
      }

      arr[i].state = 'sorted'
      arr[minIdx].state = 'sorted'
      setArray([...arr])
      await new Promise(r => setTimeout(r, 10))
    }
    arr[n - 1].state = 'sorted'
    setArray([...arr])
    setIsRunning(false)
  }

  // Insertion Sort
  const insertionSort = async () => {
    let arr = [...array]
    const n = arr.length

    for (let i = 1; i < n; i++) {
      if (!isRunning) return

      let key = arr[i]
      let j = i - 1
      arr[i].state = 'comparing'
      setArray([...arr])
      await new Promise(r => setTimeout(r, speedRef.current))

      while (j >= 0 && arr[j].value > key.value) {
        if (!isRunning) return

        arr[j].state = 'comparing'
        arr[j + 1].state = 'swapping'
        setArray([...arr])
        await new Promise(r => setTimeout(r, speedRef.current))

        arr[j + 1] = arr[j]
        arr[j].state = 'default'
        setArray([...arr])
        await new Promise(r => setTimeout(r, speedRef.current))
        j--
      }

      arr[j + 1] = key
      arr[j + 1].state = 'default'
      setArray([...arr])
      await new Promise(r => setTimeout(r, 10))
    }
    
    // Mark all as sorted
    for (let i = 0; i < arr.length; i++) {
      arr[i].state = 'sorted'
      setArray([...arr])
      await new Promise(r => setTimeout(r, 10))
    }
    setIsRunning(false)
  }

  const startSort = () => {
    if (isRunning) return
    setIsRunning(true)
    algorithmRef.current = algorithm
  }

  // Bubble Sort using useEffect for animation
  useEffect(() => {
    if (!isRunning || !algorithmRef.current) return

    const runAlgorithm = async () => {
      let arr = [...array]

      if (algorithmRef.current === 'bubble') {
        const n = arr.length

        for (let i = 0; i < n - 1; i++) {
          for (let j = 0; j < n - i - 1; j++) {
            if (!isRunning) return

            arr[j].state = 'comparing'
            arr[j + 1].state = 'comparing'
            setArray([...arr])
            await new Promise(r => setTimeout(r, speedRef.current))

            if (arr[j].value > arr[j + 1].value) {
              arr[j].state = 'swapping'
              arr[j + 1].state = 'swapping'
              setArray([...arr])
              await new Promise(r => setTimeout(r, speedRef.current))

              const temp = arr[j]
              arr[j] = arr[j + 1]
              arr[j + 1] = temp
              setArray([...arr])
              await new Promise(r => setTimeout(r, speedRef.current))
            }

            arr[j].state = 'default'
            arr[j + 1].state = 'default'
            setArray([...arr])
            await new Promise(r => setTimeout(r, 10))
          }
          arr[n - i - 1].state = 'sorted'
          setArray([...arr])
          await new Promise(r => setTimeout(r, 10))
        }
        arr[0].state = 'sorted'
        setArray([...arr])
      } else if (algorithmRef.current === 'selection') {
        await selectionSort()
      } else if (algorithmRef.current === 'insertion') {
        await insertionSort()
      } else if (algorithmRef.current === 'merge') {
        await mergeSortHelper(arr, 0, arr.length - 1)
        for (let i = 0; i < arr.length; i++) {
          arr[i].state = 'sorted'
          setArray([...arr])
          await new Promise(r => setTimeout(r, 10))
        }
      } else if (algorithmRef.current === 'quick') {
        await quickSortHelper(arr, 0, arr.length - 1)
        for (let i = 0; i < arr.length; i++) {
          arr[i].state = 'sorted'
          setArray([...arr])
          await new Promise(r => setTimeout(r, 10))
        }
      }

      setIsRunning(false)
    }

    runAlgorithm()
  }, [isRunning])

  const reset = () => {
    setIsRunning(false)
    algorithmRef.current = null
    generateArray()
  }

  const getBarColor = (state: Bar['state']) => {
    switch (state) {
      case 'default': return 'bg-blue-500'
      case 'comparing': return 'bg-yellow-500'
      case 'swapping': return 'bg-red-500'
      case 'sorted': return 'bg-green-500'
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="bg-gray-800 rounded-lg p-6 space-y-4">
        <div className="flex gap-4 items-center">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Algorithm</label>
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value as any)}
              disabled={isRunning}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:border-blue-500"
            >
              <option value="bubble">Bubble Sort</option>
              <option value="selection">Selection Sort</option>
              <option value="insertion">Insertion Sort</option>
              <option value="merge">Merge Sort</option>
              <option value="quick">Quick Sort</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Array Size: {arraySize}</label>
            <input
              type="range"
              min="10"
              max="50"
              value={arraySize}
              onChange={(e) => setArraySize(Number(e.target.value))}
              disabled={isRunning}
              className="w-32"
            />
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
            onClick={startSort}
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
            onClick={generateArray}
            disabled={isRunning}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 px-6 py-2 rounded-lg transition"
          >
            <Shuffle className="w-4 h-4" />
            Shuffle
          </button>
        </div>
      </div>

      {/* Visualization */}
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="flex items-end justify-center gap-1 h-96">
          {array.map((bar, index) => (
            <div
              key={index}
              className={`flex-1 ${getBarColor(bar.state)}`}
              style={{ height: `${bar.value}%` }}
            />
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-gray-800 rounded-lg p-4">
        <div className="flex flex-wrap gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded" />
            <span>Default</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded" />
            <span>Comparing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded" />
            <span>Swapping</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded" />
            <span>Sorted</span>
          </div>
        </div>
      </div>

      {/* Algorithm Info */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          {algorithm.charAt(0).toUpperCase() + algorithm.slice(1)} Sort
        </h3>
        <p className="text-gray-400 text-sm">
          {algorithm === 'bubble' && 'Bubble Sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. Time Complexity: O(n²), Space: O(1), Stable: Yes'}
          {algorithm === 'selection' && 'Selection Sort finds the minimum element and places it at the beginning. Time Complexity: O(n²), Space: O(1), Stable: No'}
          {algorithm === 'insertion' && 'Insertion Sort builds the sorted array one element at a time by inserting each element into its correct position. Time Complexity: O(n²), Space: O(1), Stable: Yes'}
          {algorithm === 'merge' && 'Merge Sort divides the array into halves, sorts them recursively, and then merges the sorted halves. Time Complexity: O(n log n), Space: O(n), Stable: Yes'}
          {algorithm === 'quick' && 'Quick Sort picks a pivot element, partitions the array around it, and recursively sorts the sub-arrays. Time Complexity: O(n log n) average, Space: O(log n), Stable: No'}
        </p>
      </div>
    </div>
  )
}

export default SortingVisualizer
