import video from '../../assets/video.mp4';
import like from '../../assets/like.png';
import dislike from '../../assets/dislike.png';
import share from '../../assets/share.png';
import save from '../../assets/save.png';
import jack from '../../assets/jack.png';
import simon from '../../assets/simon.png';
import tom from '../../assets/tom.png';
import megan from '../../assets/megan.png';
import './playvideo.css'

const commentdata = [
  {
    id: 1,
    image: jack,
    name: "Jacky",
    text: "Very good video!",
  },
  {
    id: 2,
    image: simon,
    name: "Simon",
    text: "This tutorial helped me a lot.",
  },
  {
    id: 3,
    image: megan,
    name: "Megan",
    text: "Amazing explanation and easy to understand.",
  },
  {
    id: 4,
    image: tom,
    name: "Tom",
    text: "Keep uploading videos like this!",
  },
  {
    id: 5,
    image: jack,
    name: "Alex",
    text: "One of the best tech videos I have watched.",
  },
  {
    id: 6,
    image: simon,
    name: "Daniel",
    text: "Your editing and explanation are awesome.",
  },
  {
    id: 7,
    image: megan,
    name: "Sophia",
    text: "Really informative content. Thanks!",
  },
  {
    id: 8,
    image: tom,
    name: "Michael",
    text: "Waiting for the next tutorial already.",
  },
];

const Playvideo = () => {
  return (
    <div className='video'>
          <video src={video} controls autoPlay muted></video>
          <h2>Women in seashore</h2>
          <div className="info">
                  <span>1255 views &bull; 2 days ago</span>
              <div className='pngs'>
                   <span> <img src={like} alt="" /> <sub>22</sub>  </span>
                   <span> <img src={dislike} alt="" /> <sub>22</sub>  </span>
                   <span> <img src={share} alt="" /> <sub>share</sub>  </span>
                   <span> <img src={save} alt="" /> <sub>Save</sub>  </span>
              </div>

          </div>
          <hr />
          <div className="publisher">
              <img src={jack} alt="" />
              <div>
                  <p>GreatStack</p>
                  <span>1M Subscribers</span>
              </div>
              <button>subscribe</button>
          </div>

          <div className="description">
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente nulla nihil labore?</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto cupiditate corporis voluptatem!</p>
             
        <hr style={{marginBottom:"12px"}} />
        {commentdata.map((comment) => (
                      <div className='comments'>
                      <img src={comment.image} alt="" />
                      <div className="details">
                              <h6>{comment.name}</h6>
                              <h6>{comment.text}</h6>
                      </div>
                      </div>
                  ))
                  }
              
          </div>
    </div>
  )
}

export default Playvideo
