import {useState} from "react";
import axios from "axios";
import "./App.css";
function App(){
  const[text,setText]=useState("Sanjith Hegde");
  const[video,setvideo]=useState([]);

  const getVideo=async()=>
  {
    const res= await axios.post("http://localhost:5000/mood",
    {text:text});
    setvideo(res.data);
  };
  return(
    <div className="app">
    <h1> Mood Based Video Recommender </h1>
    <input placeholder="How is Your Mood Today "
    onChange={(e)=>setText(e.target.value)}/>
    <button onclick={getVideo}>Predict</button>
    <div className="video" >
      <iframe width="1013" height="570" src="https://www.youtube.com/embed/ldouKXyJQZM" title="OGGY&#39;S NEW HOME 😱 Oggy and the Cockroaches  - Full Episodes HD" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  )
}
export default App;