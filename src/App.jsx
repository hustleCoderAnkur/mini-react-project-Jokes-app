import { useEffect, useState } from "react"

function App() {

  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  const fetchData = () => {
    fetch('https://api.freeapi.app/api/v1/public/randomjokes')
      .then(res => res.json())
      .then(result => {
        const jokes = result.data.data

        const randomIndex = Math.floor(Math.random() * jokes.length)
        setData(jokes[randomIndex])
      })
      .catch(err => setError(err.message))
  }

  useEffect(() => {
    fetchData()
  }, [])

  if (error) {
    return <h2>{error}</h2>
  }

  if (!data) {
    return <h2>Loading...</h2>
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 bg-gray-200 px-4">

      <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg text-center max-w-sm w-full border border-gray-200 p-6">

        <h2 className="text-lg font-semibold text-gray-800">
          Random Joke
        </h2>

        <p className="text-sm mt-4 text-gray-600 leading-relaxed">
          {data.content}
        </p>

      </div>

      <button
        onClick={fetchData}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg transition active:scale-95"
      >
        Get New Joke
      </button>

    </div>
  )
}

export default App