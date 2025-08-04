import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col items-center justify-center text-white">
      <div className="flex gap-8 mb-8">
        <a 
          href="https://vitejs.dev" 
          target="_blank"
          className="group"
        >
          <img 
            src={viteLogo} 
            className="h-24 p-6 transition-all duration-300 hover:drop-shadow-[0_0_2em_#646cffaa] group-hover:scale-110" 
            alt="Vite logo" 
          />
        </a>
        <a 
          href="https://react.dev" 
          target="_blank"
          className="group"
        >
          <img 
            src={reactLogo} 
            className="h-24 p-6 react-logo transition-all duration-300 hover:drop-shadow-[0_0_2em_#61dafbaa] group-hover:scale-110" 
            alt="React logo" 
          />
        </a>
      </div>
      
      <h1 className="text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
        Vite + React + Tailwind CSS v3
      </h1>
      <div className="mb-4 p-4 bg-green-500 text-white rounded-lg">
        ✅ Tailwind CSS가 정상적으로 작동 중입니다!
      </div>
      
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-8 border border-gray-700 shadow-xl">
        <button 
          onClick={() => setCount((count) => count + 1)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 transform hover:scale-105 active:scale-95 mb-4"
        >
          count is {count}
        </button>
        <p className="text-gray-300">
          Edit <code className="bg-gray-700 px-2 py-1 rounded text-blue-300">src/App.tsx</code> and save to test HMR
        </p>
      </div>
      
      <p className="text-gray-400 mt-8 text-center max-w-md">
        Click on the Vite and React logos to learn more
      </p>
    </div>
  )
}

export default App
