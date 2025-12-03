import React, { useState, useRef, useEffect } from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import axios from "axios";

const LesPage = () => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const token = sessionStorage.getItem("token");
    const id = new URLSearchParams(location.search).get("id");


    const handleAdd = async () => {

        try {
            if(token){
                const response = await axios.post(`http://localhost:3000/cours/addlesson?id=${encodeURIComponent(id)}`, {
                        name,
                        description,
                    }, {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                )
            }

        }catch(err){
            console.log(err)
        }
    }


    return(
        <div className={"flex justify-center flex-col gap-5 items-center"}>
            <p className={"text-5xl text-center font-bold text-cyan-800 py-10"}>Dodaj nową lekcję</p>
            <div className={"flex flex-row items-center gap-2"}>
                <label className={"font-bold text-xl font-bold text-cyan-800 py-10"}>Nazwa lekcji:</label>
                <input value={name} onChange={(e) => setName(e.target.value)} className={" border-2 border-cyan-800"} type="text"/>
            </div>
            <div className={"flex flex-row items-center gap-7"}>
                <label className={"font-bold text-xl font-bold text-cyan-800 py-10"}>Opis lekcji:</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} className={"w-200 h-40 border-2 border-cyan-800"} type="text"/>
            </div>
            <button onClick={handleAdd} className={"border-2 border-cyan-800 cursor-pointer text-cyan-800 font-bold text-xl w-40 h-10 bg-white"}>Dodaj kurs</button>
        </div>
    )
}
export default LesPage;