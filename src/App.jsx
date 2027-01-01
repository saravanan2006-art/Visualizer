
import './App.css';
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";
import VisualizationPanel from "./components/visualization/VisualizationPanel";
import Controls from "./components/controls/Controls";
import ArrayInput from "./components/input/ArrayInput";
import AlgorithmInfo from "./components/visualization/AlgorithmInfo";
import generateInsertionSortSteps from './algorithms/sorting/insertionSort';
import generateBubbleSortSteps from "./algorithms/sorting/bubbleSort";
import generateSelectionSortSteps from './algorithms/sorting/selectionSort';
import generateMergeSortSteps from './algorithms/sorting/mergeSort';
import generateQuickSortSteps from './algorithms/sorting/quickSort';
import generateBinarySearchSteps from './algorithms/searching/binarySearch';
import generateLinearSearchSteps from './algorithms/searching/linearSearch';
import generateMoveZeroesSteps from './algorithms/arrays/moveZeroes';
import generateTwoSumSteps from './algorithms/arrays/twoSum';

import { useState, useEffect } from 'react';



const algorithms = {
    bubbleSort: generateBubbleSortSteps,
    insertionSort: generateInsertionSortSteps,
    selectionSort: generateSelectionSortSteps,
    mergeSort : generateMergeSortSteps,
    quickSort : generateQuickSortSteps,
    linearSearch : generateLinearSearchSteps,
    binarySearch : generateBinarySearchSteps,
    moveZeroes: generateMoveZeroesSteps,
    twoSum: generateTwoSumSteps
};



function App() {

    // Application states
    const [steps, setSteps] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [playbackSpeed, setPlaybackSpeed] = useState(1);
    const [selectedAlgorithm, setSelectedAlgorithm] = useState("bubbleSort");
    const currentEvent = steps[currentStep];
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Button disabled states
    const isPreviousDisabled = currentStep === 0;

    const isNextDisabled = steps.length === 0 || currentStep >= steps.length - 1;

    const isPlayDisabled = steps.length === 0 || isPlaying || currentStep >= steps.length - 1;

    const isPauseDisabled = !isPlaying;



    function handleAlgorithmChange(newAlgorithm) {

        setSelectedAlgorithm(newAlgorithm);
        
        console.log("Selected Algorithm:", selectedAlgorithm);

        setIsPlaying(false);

        setSteps([]);

        setCurrentStep(0);
    }

    // Create array and generate Bubble Sort events
    
    function handleArrayCreate(values, target) {

        setIsPlaying(false);

        if (values.length === 0) {
            setSteps([]);
            setCurrentStep(0);
            return "";
        }

        // Two Sum II requires sorted input.
        if (
            selectedAlgorithm === "twoSum" &&
            !values.every((value, index) =>
                index === 0 || values[index - 1] <= value
            )
        ) {
            setSteps([]);
            setCurrentStep(0);
            return "Two Sum requires an array sorted in ascending order.";
        }

        const generateSteps = algorithms[selectedAlgorithm];

        if (!generateSteps) {
            return "Algorithm not found.";
        }

        const requiresTarget =
            selectedAlgorithm === "linearSearch" ||
            selectedAlgorithm === "binarySearch" ||
            selectedAlgorithm === "twoSum";

        const generatedSteps = requiresTarget
            ? generateSteps(values, target)
            : generateSteps(values);

        if (!Array.isArray(generatedSteps)) {
            setSteps([]);
            setCurrentStep(0);
            return generatedSteps?.error || "Unable to generate steps.";
        }

        setSteps(generatedSteps);
        setCurrentStep(0);

        return "";
    }



    // Move to next step
    function handleNext() {

        if (steps.length === 0) return;

        setCurrentStep(prev =>
            Math.min(prev + 1, steps.length - 1)
        );
    }


    // Move to previous step
    function handlePrevious() {

        if (currentStep > 0) {
            setCurrentStep(prev =>
                Math.max(prev - 1, 0)
            );
        }
    }


    // Reset visualization
    function handleReset() {

        setIsPlaying(false);
        setCurrentStep(0);
    }


    // Start playback
    function handlePlay() {
        setIsPlaying(true);
    }


    // Pause playback
    function handlePause() {
        setIsPlaying(false);
    }


    // Change playback speed
    function handleSpeedChange(speed) {
        setPlaybackSpeed(Number(speed));
    }

    function handleSidebarToggle() {
        if (window.matchMedia("(max-width: 768px)").matches) {
            setIsMobileMenuOpen(prev => !prev);
        } else {
            setIsSidebarCollapsed(prev => !prev);
        }
    }

    function closeMobileMenu() {
        setIsMobileMenuOpen(false);
    }


    // Automatic playback effect
    useEffect(() => {

        // Playback check
        if (!isPlaying) {
            return;
        }

        // Completion check
        if (steps.length === 0 || currentStep >= steps.length - 1) {
            setIsPlaying(false);
            return;
        }

        // Calculate interval based on playback speed
        const interval = 1000 / playbackSpeed;

        // Create timer
        const timer = setInterval(() => {

            setCurrentStep(prev =>
                Math.min(prev + 1, steps.length - 1)
            );

        }, interval);


        // Cleanup previous timer
        return () => {
            clearInterval(timer);
        };

    }, [isPlaying, currentStep, steps.length, playbackSpeed]);


    return (
        <div className="app-shell">

            <Header
                onToggleSidebar={handleSidebarToggle}
                isSidebarOpen={
                    window.matchMedia("(max-width: 768px)").matches
                        ? isMobileMenuOpen
                        : !isSidebarCollapsed
                }
            />

            <div className="app-body">

                <main className="workspace">

                    <ArrayInput selectedAlgorithm={selectedAlgorithm} onArrayCreate={handleArrayCreate} />

                    <VisualizationPanel
                        selectedAlgorithm={selectedAlgorithm}
                        currentEvent={currentEvent}
                        currentStep={currentStep}
                        totalStep={steps.length}
                    />

                    <div className="workspace-bottom">

                        <Controls
                            onNext={handleNext}
                            onPrevious={handlePrevious}
                            onReset={handleReset}
                            onPlay={handlePlay}
                            onPause={handlePause}

                            playbackSpeed={playbackSpeed}
                            onSpeedChange={handleSpeedChange}

                            isPreviousDisabled={isPreviousDisabled}
                            isNextDisabled={isNextDisabled}
                            isPlayDisabled={isPlayDisabled}
                            isPauseDisabled={isPauseDisabled}
                        />

                        <AlgorithmInfo selectedAlgorithm={selectedAlgorithm} />

                    </div>

                </main>

                <Sidebar
                    selectedAlgorithm={selectedAlgorithm}
                    onAlgorithmChange={handleAlgorithmChange}
                    isSidebarCollapsed={isSidebarCollapsed}
                    isMobileMenuOpen={isMobileMenuOpen}
                    onClose={closeMobileMenu}
                />

            </div>

        </div>
    );
}

export default App;
