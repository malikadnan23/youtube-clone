import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./component/Navbar/Navbar"
import Home from "./pages/home/Home"
import Video from "./pages/video/Video"
import { useState } from "react"

const App = () => {

  const [sidebar,setsidebar] = useState(true)

  return (
    <div>
      <Navbar setsidebar={setsidebar} />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home sidebar={sidebar}/>} />
          <Route path="/video/:categoryId/:videoId" element={<Video/>} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
