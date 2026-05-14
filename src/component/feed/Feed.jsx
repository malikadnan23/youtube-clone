import thumbnail1 from '../../assets/thumbnail1.png'
import thumbnail2 from '../../assets/thumbnail2.png'
import thumbnail3 from '../../assets/thumbnail3.png'
import thumbnail4 from '../../assets/thumbnail4.png'
import thumbnail5 from '../../assets/thumbnail5.png'
import thumbnail6 from '../../assets/thumbnail6.png'
import thumbnail7 from '../../assets/thumbnail7.png'
import thumbnail8 from '../../assets/thumbnail8.png'
import './feed.css'

const videodata = [
  {
    id: 1,
    image: thumbnail1,
    title: "Best channel to watch tech videos",
    channel: "GreatStack",
    details: "12K views • 2 days ago",
  },
  {
    id: 2,
    image: thumbnail2,
    title: "Learn React JS in one complete course",
    channel: "Code Master",
    details: "45K views • 1 week ago",
  },
  {
    id: 3,
    image: thumbnail3,
    title: "Top 10 VS Code extensions for developers",
    channel: "Dev World",
    details: "18K views • 5 days ago",
  },
  {
    id: 4,
    image: thumbnail4,
    title: "Build a modern portfolio website",
    channel: "Frontend Hub",
    details: "27K views • 3 days ago",
  },
  {
    id: 5,
    image: thumbnail5,
    title: "JavaScript tips every beginner should know",
    channel: "JS Simplified",
    details: "39K views • 6 days ago",
  },
  {
    id: 6,
    image: thumbnail6,
    title: "Next JS full course for beginners",
    channel: "Tech Academy",
    details: "52K views • 1 month ago",
  },
  {
    id: 7,
    image: thumbnail7,
    title: "Create amazing UI animations with Framer Motion",
    channel: "UI Factory",
    details: "21K views • 4 days ago",
  },
  {
    id: 8,
    image: thumbnail8,
    title: "How to become a full stack developer",
    channel: "Coding Journey",
    details: "64K views • 2 weeks ago",
  },
];

const Feed = () => {
  return (
    <div className='feed'>    
              {videodata.map((card) => (
                  <div className="card" key={card.id} >  
                      <img src={card.image} alt="" />
                      <div className='details'>
                          <div className="title">
                              <h2>{card.title}</h2>
                              <div className="more">
                                  <p>{card.channel }</p>
                                  <p>{card.details }</p>
                              </div>
                          </div>
                </div>
                      </div>
              ))}
      </div>
    
  )
}

export default Feed
