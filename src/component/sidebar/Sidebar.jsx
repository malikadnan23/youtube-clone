import './sidebar.css'
import sports from '../../assets/sports.png'
import automobiles from '../../assets/automobiles.png'
import entertainment from '../../assets/entertainment.png'
import blogs from '../../assets/blogs.png'
import news from '../../assets/news.png'
import jack from '../../assets/jack.png'
import simon from '../../assets/simon.png'
import megan from '../../assets/megan.png'
import tom from '../../assets/tom.png'
import tech from '../../assets/tech.png'
import music from '../../assets/music.png'
import home from '../../assets/home.png'

const sidebardata = [
  {
    id: 1,
    title: "Home",
    image: home,
  },
  {
    id: 2,
    title: "Trending",
    image: news,
  },
  {
    id: 3,
    title: "Music",
    image: music,
  },
  {
    id: 4,
    title: "Sports",
    image: sports,
  },
  {
    id: 5,
    title: "Gaming",
    image: tech,
  },
  {
    id: 6,
    title: "Entertainment",
    image: entertainment,
  },
  {
    id: 7,
    title: "Automobiles",
    image: automobiles,
  },
  {
    id: 8,
    title: "Blogs",
    image: blogs,
    },
  
];
const Sublist = [{
    id: 1,
    title: "jack",
    image:jack,

},
{
    id: 2,
    title: "Tom",
    image:tom,

    },
{
    id: 3,
    title: "Megan",
    image:megan,

    },
{
    id: 4,
    title: "Simon",
    image:simon,

}
]
const Sidebar = ({sidebar}) => {
  return (
      <div className={`sidebar ${sidebar?"":'small-sidebar'}`}>
          <div className="shortcut-links">
              {
                  sidebardata.map((item) => (
                      <div className='sidelink' key={item.id}>
                          <img src={item.image} alt="" />
                          <p >{item.title }</p>
                          
                      </div>
                  ))
             }

          </div>
          <div className="subscribedlist">
              <h3>Subscribed</h3>
              {Sublist.map((sub)=>(
                  <div className="sublink" key={sub.id}>
                      <img src={sub.image} alt="" />
                      <p>{sub.title }</p>
                </div>
              ))}
      </div>
    </div>
  )
}

export default Sidebar
