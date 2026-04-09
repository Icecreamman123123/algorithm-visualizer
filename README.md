# Algorithm Visualizer

An interactive algorithm visualization tool that demonstrates sorting and pathfinding algorithms with real-time animations. Perfect for learning and understanding how different algorithms work.

## Features

### Sorting Algorithms
- **Bubble Sort** - Simple comparison-based sorting
- **Selection Sort** - Finds minimum element and places it at beginning
- **Insertion Sort** - Builds sorted array by inserting elements in correct position
- **Merge Sort** - Divide and conquer approach
- **Quick Sort** - Efficient partition-based sorting

### Pathfinding Algorithms
- **BFS (Breadth-First Search)** - Explores neighbors level by level
- **DFS (Depth-First Search)** - Explores deep paths first, doesn't guarantee shortest path
- **A* (A-Star)** - Uses heuristic to guide search toward goal, guarantees shortest path

### Additional Features
- **Random Maze Generation** - 3 difficulty levels (Easy, Medium, Hard)
- **Interactive Grid** - Draw walls, move start/end points
- **Real-time Speed Control** - Adjust speed (2-250ms) during animation
- **Color-coded Visualizations** - See algorithm states in real-time

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons

## How to Run Locally (Without Cascade)

If you don't have access to Cascade, follow these steps to run the project locally:

### 1. Navigate to the project directory:
```bash
cd c:\Users\DY\codingprojects\algorithm-visualizer
```

### 2. Install dependencies:
```bash
npm install
```

### 3. Start the development server:
```bash
npm run dev
```

### 4. Open in your browser:
Navigate to [http://localhost:5174](http://localhost:5174)

The application will automatically reload when you make changes to the code.

### 5. To build for production:
```bash
npm run build
```

The built files will be in the `dist` folder.

## Usage

### Sorting Visualizer

1. Select an algorithm from the dropdown (Bubble, Selection, Insertion, Merge, or Quick Sort)
2. Adjust array size (10-50 elements)
3. Adjust speed (2-250ms) - updates in real-time during animation
4. Click "Start" to begin the visualization
5. Watch as bars are compared, swapped, and sorted with color coding
6. Click "Reset" to generate a new array
7. Click "Shuffle" to randomize the current array

### Pathfinding Visualizer

1. Select an algorithm (BFS, DFS, or A*)
2. Select maze difficulty (Easy, Medium, Hard)
3. Click "Generate Maze" to create a random maze
4. Choose draw mode (Walls, Start Point, End Point)
5. Click and drag on the grid to draw walls
6. Move the start (green) and end (red) points by changing draw mode
7. Click "Start" to begin pathfinding
8. Watch as the algorithm explores the grid with color-coded visualization
9. The shortest path will be highlighted in yellow
10. Click "Reset" to clear everything
11. Click "Clear Walls" to remove only the walls

## Algorithm Explanations

### Bubble Sort
Repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order.
- **Time Complexity:** O(n²)
- **Space Complexity:** O(1)
- **Stable:** Yes

### Selection Sort
Finds the minimum element from the unsorted portion and places it at the beginning.
- **Time Complexity:** O(n²)
- **Space Complexity:** O(1)
- **Stable:** No

### Insertion Sort
Builds the sorted array one element at a time by inserting each element into its correct position.
- **Time Complexity:** O(n²)
- **Space Complexity:** O(1)
- **Stable:** Yes

### Merge Sort
Divides the array into halves, sorts them recursively, and then merges the sorted halves.
- **Time Complexity:** O(n log n)
- **Space Complexity:** O(n)
- **Stable:** Yes

### Quick Sort
Picks a pivot element, partitions the array around it, and recursively sorts the sub-arrays.
- **Time Complexity:** O(n log n) average, O(n²) worst
- **Space Complexity:** O(log n)
- **Stable:** No

### BFS (Breadth-First Search)
Explores all neighbors at the present depth before moving to nodes at the next depth level.
- **Time Complexity:** O(V + E)
- **Space Complexity:** O(V)
- **Guarantees shortest path in unweighted graphs**

### DFS (Depth-First Search)
Explores as far as possible along each branch before backtracking.
- **Time Complexity:** O(V + E)
- **Space Complexity:** O(V)
- **Does NOT guarantee shortest path**

### A* (A-Star)
Uses Manhattan distance heuristic to guide the search toward the goal, making it more efficient than BFS.
- **Time Complexity:** O(E)
- **Space Complexity:** O(E)
- **Guarantees shortest path**

## Color Legend

### Sorting
- **Blue** - Default state
- **Yellow** - Currently comparing
- **Red** - Currently swapping
- **Green** - Sorted

### Pathfinding
- **Gray** - Empty cell
- **Dark Gray** - Wall
- **Green** - Start point
- **Red** - End point
- **Blue** - Visited
- **Yellow** - Path

## Resume Value

This project demonstrates:
- **Algorithm Implementation** - Understanding of 5 sorting and 3 pathfinding algorithms
- **State Management** - Complex React state handling with refs for real-time updates
- **Visualization** - Rendering algorithmic steps visually with animations
- **Performance** - Efficient rendering with React and real-time speed control
- **TypeScript** - Type-safe code
- **Modern UI** - Clean, responsive design with TailwindCSS
- **User Experience** - Interactive controls, maze generation, and real-time feedback

Perfect for showcasing:
- Algorithm knowledge
- React development skills
- Frontend development capabilities
- Interactive UI design
- Real-time animation handling
