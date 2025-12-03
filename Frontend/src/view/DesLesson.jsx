import React, {useEffect, useState} from "react";
import axios from "axios";
import {Navigate, useNavigate} from "react-router-dom";


const DesLesson = () => {
    const navigate = useNavigate();
    const token = sessionStorage.getItem("token");
    const [lessons, setLessons] = useState([]);
    const [cheek, setCheek] = useState();
    const id = new URLSearchParams(location.search).get("id");

    const handleLesson = async () => {
        try{
            if (token) {
                const response = await axios.get(`http://localhost:3000/cours/lessoninfo?id=${encodeURIComponent(id)}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    });
                console.log(response.data);
                setLessons(response.data);
            }
        }catch(err){
            console.log(err);
        }
    }
    const handleCheeked = async () => {
        try {
            if (token) {
                const response = await axios.get(`http://localhost:3000/cours/cheek?id=${encodeURIComponent(id)}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    });
                console.log("TPTP"  + response.data);
                setCheek(response.data);
            }
        }catch(err){
            console.log(err);
        }
    }
    const go = () => {
        navigate(`/ShowLessontoUser?id=${encodeURIComponent(id)}`);
    }

    const gofirst = async () => {
        try {
            if (token) {
                await axios.post(`http://localhost:3000/cours/newresult?id=${encodeURIComponent(id)}`,{},
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    })
                navigate(`/ShowLessontoUser?id=${encodeURIComponent(id)}`);
            }
        }catch(err){
            console.log(err);
        }


    }

    useEffect(() => {
        handleLesson();
        handleCheeked();
    },[])

    return (
        <div className={"flex flex-col gap-10 justify-center items-center mx-50"}>
            <p className={"text-5xl font-bold text-cyan-800 py-5"} >{lessons?.name}</p>
            <div className={"flex items-center flex-col bg-cyan-800 rounded-md shadow-2xl "}>
                <p className={"text-xl py-4 font-bold text-white mx-10"}>{lessons.description}</p>
            </div>
            {!cheek && (
                <button onClick={gofirst} className={" border-2 border-cyan-800 cursor-pointer text-cyan-800 font-bold text-xl w-40 h-10 bg-white"}>Zacznij lekcję</button>
            )}
            {cheek && (
                <button onClick={go} className={" border-2 border-cyan-800 cursor-pointer text-cyan-800 font-bold text-xl w-50 h-10 bg-white"}>Kontynuuj lekcję</button>
            )}
        </div>
    )
}
export default DesLesson;