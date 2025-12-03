import React, { useState, useRef, useEffect } from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import axios from "axios";


const AlllLessons = () => {
    const [lessons, setLessons] = useState([]);
    const token = sessionStorage.getItem("token");
    const id = new URLSearchParams(location.search).get("id");
    const navigate = useNavigate();



    const hadleLessons = async () => {
        try {
            if (token) {
                const response = await axios.get(`http://localhost:3000/cours/showlessons?id=${encodeURIComponent(id)}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                console.log( response.data.lessons);
                setLessons(response.data);
            }
        }catch(err){
            console.log(err)
        }
    }
    const handleGo = () => {
        navigate(`/LesPage?id=${encodeURIComponent(id)}`);
    }
    const kine = (id) => {
        navigate(`/KinestetykAdd?id=${encodeURIComponent(id)}`);
    }
    const wzrok = (id) => {
        navigate(`/WzrokowiecAdd?id=${encodeURIComponent(id)}`);
    }
    const sluch = (id) => {
        navigate(`/SluchowiecAdd?id=${encodeURIComponent(id)}`);
    }
    const egzamin = (id) => {
        navigate(`/EgzaminPage?id=${encodeURIComponent(id)}`);
    }

    useEffect(() => {
        hadleLessons();
    },[])

    return (
        <div className={"flex flex-col justify-center items-center py-5"}>
            <button onClick={handleGo} className={"border-2 border-cyan-800 cursor-pointer text-cyan-800 font-bold text-xl w-40 h-10 bg-white"}>Dodaj lekcje</button>
            {lessons?.lessons?.length === 0 ? <p className={"text-2xl text-cyan-800 font-bold"}>Brak lekcji w tym kursie</p> : null}
           <div className={"grid grid-cols-3 py-5 gap-10"}>
                {lessons?.lessons?.length > 0 &&
                lessons.lessons.map((lesson, index) => (
                    <div className={"text-cyan-800 grid grid-cols-3 items-center px-2 py-5 rounded-md border-1 border-cyan-800 shadow-2xl w-100 h-40 "}>
                        <div>
                            <p className={"text-2xl font-bold"}>Lekcja {index+1}</p>
                            <p className={"text-lg line-clamp-2"}>{lesson.name}</p>
                        </div>

                        <button onClick={() => egzamin(lesson._id)} className={"border-2 border-cyan-800 cursor-pointer text-cyan-800 font-bold text-md w-30 h-7 bg-white"}>Test</button>

                        <div className={"flex flex-col gap-3 items-center"}>
                            <button onClick={() => wzrok(lesson._id)} className={"border-2 border-cyan-800 cursor-pointer text-cyan-800 font-bold text-md w-30 h-7 bg-white"}>Dodaj treść</button>

                        </div>
                    </div>

                ))}
           </div>
        </div>
    )
}
export default AlllLessons;