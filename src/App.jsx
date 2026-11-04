import { useEffect, useState } from "react"
import Footer from "./components/Footer"
import Main from "./components/Main"
import SideBar from "./components/SideBar"

function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)

  function handleToggleModal() {
    setShowModal(prev => !prev)
  }

  useEffect(() => {
    async function fetchAPIData() {
      const NASA_KEY = import.meta.env.VITE_NASA_API_KEY || "DEMO_KEY"

      const today = new Date().toDateString()
      const localKey = `NASA-${today}`

      const cachedData = localStorage.getItem(localKey)

      if (cachedData) {
        try {
          const parsed = JSON.parse(cachedData)
          const rawItem = Array.isArray(parsed) ? parsed[0] : parsed
          if (rawItem && (rawItem.title || rawItem.url || rawItem.hdurl)) {
            const normalizedData = {
              ...rawItem,
              title: typeof rawItem.title === "object" ? rawItem.title?.rendered : (rawItem.title || "NASA Astronomy Picture"),
              explanation: rawItem.explanation || (typeof rawItem.content === "object" ? rawItem.content?.rendered : rawItem.content) || "",
              url: rawItem.hdurl || rawItem.url,
              hdurl: rawItem.hdurl || rawItem.url,
              media_type: rawItem.media_type || "image",
              date: rawItem.date || today,
            }
            setData(normalizedData)
            console.log("Fetched from cache today")
            setLoading(false)
            return
          }
        } catch (err) {
          console.error("Failed to parse cached NASA data:", err)
          localStorage.removeItem(localKey)
        }
      }

      let apiData = null

      // Try primary endpoint (science.nasa.gov WordPress REST API)
      try {
        const res = await fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=${NASA_KEY}`)
        if (res.ok) {
          apiData = await res.json()
        }
      } catch (err) {
        console.warn("science.nasa.gov fetch failed, trying api.nasa.gov fallback...", err.message)
      }

      // If primary endpoint failed, fall back to official api.nasa.gov gateway
      if (!apiData) {
        try {
          const res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${NASA_KEY}`)
          if (res.ok) {
            apiData = await res.json()
          } else {
            throw new Error(`HTTP Error: ${res.status}`)
          }
        } catch (err) {
          console.error("NASA API Error:", err.message)
          setLoading(false)
          return
        }
      }

      try {
        const rawItem = Array.isArray(apiData) ? apiData[0] : apiData

        if (!rawItem) {
          throw new Error("No APOD data found in response")
        }

        const normalizedData = {
          ...rawItem,
          title: typeof rawItem.title === "object" ? rawItem.title?.rendered : (rawItem.title || "NASA Astronomy Picture"),
          explanation: rawItem.explanation || (typeof rawItem.content === "object" ? rawItem.content?.rendered : rawItem.content) || "",
          url: rawItem.hdurl || rawItem.url,
          hdurl: rawItem.hdurl || rawItem.url,
          media_type: rawItem.media_type || "image",
          date: rawItem.date || today,
        }

        localStorage.setItem(localKey, JSON.stringify(normalizedData))
        setData(normalizedData)

        console.log("Fetched from NASA API")
      } catch (err) {
        console.error("NASA API Error:", err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchAPIData()
  }, [])

  return (
    <>
      {loading ? (
        <div className="loadingState">
          <i className="fa-solid fa-gear"></i>
          <p>Loading NASA Astronomy Picture of the Day...</p>
        </div>
      ) : data ? (
        <>
          <Main data={data} />

          {showModal && (
            <SideBar
              data={data}
              handleToggleModal={handleToggleModal}
            />
          )}

          <Footer
            data={data}
            handleToggleModal={handleToggleModal}
          />
        </>
      ) : (
        <div className="loadingState">
          <p>Unable to load NASA data. Please try again.</p>
        </div>
      )}
    </>
  )
}

export default App
