import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-50 p-6 text-slate-900">
      <p className="text-center text-2xl font-semibold text-sky-700">강해은의 웹 서비스</p>
      <h1 className="text-center text-4xl font-bold">React + Vite + Tailwind CSS</h1>
      <p className="text-center text-slate-600">
        <code className="font-mono">src/App.jsx</code> 파일을 수정해 시작하세요.
      </p>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="rounded-lg bg-sky-700 px-5 py-2.5 font-medium text-white hover:bg-sky-800"
      >
        클릭 횟수: {count}
      </button>
    </main>
  )
}

export default App
