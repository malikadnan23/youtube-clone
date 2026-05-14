import Feed from '../../component/feed/Feed'
import Sidebar from '../../component/sidebar/Sidebar'
import './home.css'

const Home = ({sidebar}) => {
  return (
    <>
      <Sidebar sidebar={sidebar} />
      <div className={`container ${sidebar ? "" : "large-container"}`}>
        <Feed/>
      </div>
    </>
  )
}

export default Home
