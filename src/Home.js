import React from "react";
import { createContext,useContext,useEffect,useState } from "react";
function Home()
{
    const submitHandler=(e) =>
    {
        e.preventDefault();
        if(!text.trim()) return;
        AudioDestinationNode(text);
        setText("");
    };
    return(
        <div style={{padding:"20px"}}>
            <h2>TODO App</h2>
            <form onSubmit={submitHandler}>
                <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add todo"
                />
                <button>Add</button>
                </form>
        </div>
    );
}