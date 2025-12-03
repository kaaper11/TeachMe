import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import axios from "axios";

const AddCours = () => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [success, setSuccess] = useState(false);
    const token = sessionStorage.getItem("token");


    const handleAdd = async () => {

        try {
            if(token){
                const response = await axios.post('http://localhost:3000/cours/addcourse', {
                    name,
                    description,
                }, {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                    )
                setSuccess(true);
            }

        }catch(err){
            console.log(err)
        }
    }





    return (
        <div className={"flex justify-center flex-col gap-5 items-center"}>
                <p className={"text-5xl text-center font-bold text-cyan-800 py-10"}>Dodaj nowy kurs</p>
                <div className={"flex flex-row items-center gap-2"}>
                    <label className={"font-bold text-xl font-bold text-cyan-800 py-10"}>Nazwa kursu:</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} className={" border-2 border-cyan-800"} type="text"/>
                </div>
                <div className={"flex flex-row items-center gap-7"}>
                    <label className={"font-bold text-xl font-bold text-cyan-800 py-10"}>Opis kursu:</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} className={"w-200 h-40 border-2 border-cyan-800"} type="text"/>
                </div>
            <button onClick={handleAdd} className={"border-2 border-cyan-800 cursor-pointer text-cyan-800 font-bold text-xl w-40 h-10 bg-white"}>Dodaj kurs</button>
            {success && (<p className={"text-green-700 text-xl"}>Dodano kurs</p>)}
        </div>
    )
}
export default AddCours;