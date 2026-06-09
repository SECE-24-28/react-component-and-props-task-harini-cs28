import {useState} from "react";
export default function TextPass(){
    const[showpassword,setShowpassword]=useState(false);
    function ToggleChange(){
        setShowpassword(!showpassword);
    }

    return(
    <div>
        <input type={showpassword ? "text":"password"} />
        <button onClick={ToggleChange}> {showpassword ? "hide" : "show" } Password </button>
    </div>
    );
}