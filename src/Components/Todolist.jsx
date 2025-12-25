import react, { useEffect } from "react"
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import "./todolist.css"
import { useState} from "react";
export default function Todolist()
{
    const[inputtodo,setinputtodo]=useState("")
    const[apidata,setapidata]=useState([])
    const handleinput=(e)=>{
        setinputtodo(e.target.value)
    }
    useEffect(()=>{
        handleapiget()
    },[])
    const handleapiget = async()=>{
        let data =await fetch("http://localhost:3000/todoList")
        let data1 =await data.json()
        setapidata(data1)

    }
    return(
        <>
        <div>
            <h1 className="he1">Todolist</h1>
            <input onChange={handleinput} placeholder="Enter your todo" />
            <button className="btn_sub"> Submit</button>
            <ol>
                {apidata.map((da)=>(
                    <li>{da.task}...<FaEdit className="editicon"size={20}/><MdDelete className="deleteicon"size={20}/></li>
                ))}
                <li>Do Exercise Regularly -<FaEdit className="editicon"size={20}/><MdDelete className="deleteicon"size={20}/></li>
                <li>Take Healthy Food</li>
                <li>Avoid scial Media</li>
                <li>Go to bed Early</li>
                <br></br>
                {inputtodo}
            </ol>
        </div>
        </>
    )
}
