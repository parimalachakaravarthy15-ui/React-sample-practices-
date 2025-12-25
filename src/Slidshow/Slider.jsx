import react, { useEffect, useState } from "react"
import img1 from "../assets/image/movie1.jpg"
import img2 from "../assets/image/movie2.jpg"
import img3 from "../assets/image/movie3.jpg"
import img4 from "../assets/image/movie4.jpg"
export default function Slider(){
    const images=[img1,img2,img3,img4]
    const name=["movie1","movie2","movie3","movie4"]
    const[change,setchange]=useState(0)

    useEffect(()=>{
        const time = setInterval(() => {
            setchange(change => (change+1) % images.length)
        }, 3000);
        return()=>clearInterval(time)
    },[images.length])
    return(
        <div className="container">
            <img src={images[change]} alt={name[change]}/>
            
        </div>
    )
}