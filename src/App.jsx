import { useState } from 'react'
import facebook from "./assets/facebook.png"
import pic1 from "./assets/pic1.jpg";
import post from "./assets/post.jpg";
import gulplaza from "./assets/gulplaza.jpg";
import nathiya from "./assets/nathiya.jpg";
import petrol from "./assets/petrol.jpg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faThumbsUp } from '@fortawesome/free-solid-svg-icons'
import { faComment } from '@fortawesome/free-solid-svg-icons'
import { faShare } from '@fortawesome/free-solid-svg-icons'
import './App.css'
import './main.scss'

function App() {
  const [count, setCount] = useState(0)

const posts = [
  {
    id: 1,
    name: "Bilawal Khan",
    time: new Date().toLocaleTimeString(),
    desc: "The Battle of Marqa-e-Haq was a significant Islamic event where truth and falsehood were clearly distinguished.",
    image: post
  },
  {
    id: 2,
    name: "Madni Bhai",
    time: new Date().toLocaleTimeString(),
    desc: " Gul Plaza incident refers to a tragic event in Karachi where a fire broke out in the market causing heavy loss and damage to shops.",
    image: gulplaza
  },
  {
    id: 3,
    name: "Hatesh Lakhani",
    time: new Date().toLocaleTimeString(),
    desc: "Petrol prices in Pakistan have a direct impact on daily life, affecting transport, food prices, and overall inflation.",
    image: petrol
  },
  {
    id: 4,
    name: "Mansoor Ali",
    time: new Date().toLocaleTimeString(),
    desc: "Nathia Gali is a beautiful hill station known for its green mountains, cool weather, and peaceful environment for tourists.",
    image: nathiya
  }
];

  return (
   <>



  <div id="wrapper">
    
    <img id='logo' src={facebook} alt="" />
  {posts.map((item) => (
    <div className="container" key={item.id}>

      <div className="header">
        <img id="dp" src={pic1} alt="" />

        <div className="user-info">
          <b id="username">{item.name}</b>
          <p id="time">{item.time}</p>
        </div>
      </div>

      <hr />

      <p id="desc">{item.desc}</p>

      <img id="post1" src={item.image} alt="" />

      <div className="btns">
        <button><FontAwesomeIcon icon={faThumbsUp} /> Like</button>
        <button><FontAwesomeIcon icon={faComment} /> Comment</button>
        <button><FontAwesomeIcon icon={faShare} /> Share</button>
      </div>

    </div>
  ))}
</div>
   </>
  )
}

export default App
