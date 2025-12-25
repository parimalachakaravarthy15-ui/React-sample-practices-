import React, { useState } from "react";

export default function One()
{
    const arrayname=["one","two","three","four"];
    
    return(<div>
        <h1>display the array list</h1>
        {arrayname.map((data)=>(
            <li>{data}</li>
        ))

        }
    </div>)
}