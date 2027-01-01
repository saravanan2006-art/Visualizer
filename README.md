
# DSA Visualizer

**Learn • Visualize • Understand**

An interactive web application built with React that helps students understand Data Structures and Algorithms through step-by-step visualizations. Instead of just viewing the final output, users can observe how algorithms execute, compare elements, move pointers, and transform arrays at every step.

## Features

- **Step-by-Step Execution:** Visualize algorithm execution one step at a time.
- **Playback Controls:** Play, pause, reset, move forward, and move backward through execution.
- **Adjustable Speed:** Control visualization speed.
- **Interactive Array Input:** Enter custom comma-separated numerical arrays.
- **Target-Based Input:** Provide target values for searching and Two Sum algorithms.
- **Algorithm-Specific Visualizations:** Dedicated visualization components for complex algorithms.
- **Execution Information:** View current steps, comparisons, pointer positions, and execution status.

## Supported Algorithms

### Sorting Algorithms
- Bubble Sort
- Insertion Sort
- Selection Sort
- Merge Sort
- Quick Sort

### Searching Algorithms
- Linear Search
- Binary Search

### Array Problems
- Move Zeroes
- Two Sum (Sorted Array)

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Algorithm implementation and application logic |
| CSS3 | Styling and visualizations |
| Vite | Development server and build tool |
| Git & GitHub | Version control |

## Project Structure

```text
DSA-Visualizer/
│
├── public/
│
├── src/
│   ├── algorithms/
│   │   ├── sorting/
│   │   │   ├── bubbleSort.js
│   │   │   ├── insertionSort.js
│   │   │   ├── selectionSort.js
│   │   │   ├── mergeSort.js
│   │   │   └── quickSort.js
│   │   │
│   │   ├── searching/
│   │   │   ├── linearSearch.js
│   │   │   └── binarySearch.js
│   │   │
│   │   └── arrays/
│   │       ├── moveZeroes.js
│   │       └── twoSum.js
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── controls/
│   │   ├── input/
│   │   └── visualization/
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/DSA-Visualizer.git
```

2. Navigate to the project directory:

```bash
cd DSA-Visualizer
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## How to Use

1. Select an algorithm from the sidebar.
2. Enter comma-separated numerical values.
3. Enter a target value when required.
4. Click **Create Array** or **Start Search**.
5. Observe the algorithm execution in the visualization panel.
6. Use the playback controls to navigate through individual execution steps.
7. Adjust playback speed to understand the algorithm at your own pace.

**Note:** Binary Search and Two Sum require sorted input arrays.

## Learning Objectives

This project focuses on helping learners understand:

- How sorting algorithms rearrange elements.
- How searching algorithms locate target values.
- How two-pointer techniques work.
- How algorithm execution changes at every iteration.
- How to translate algorithm logic into visual representations.
- How React components and state management work together.

## Future Improvements

- Add Stack and Queue visualizations.
- Add Linked List visualization.
- Add more array and pointer-based problems.
- Improve algorithm-specific execution highlighting.
- Add time and space complexity information.
- Improve responsive design and user experience.

## Contributing

Contributions, suggestions, and improvements are welcome!

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Commit your changes.
5. Submit a pull request.

## Author

**Saravanan B.**

- GitHub: [saravanan2006-art](https://github.com/saravanan2006-art)

---

If you find this project useful, consider giving the repository a ⭐!
>>>>>>> 0af93786a27a9d1857b24dabec08dc2c295af60a
