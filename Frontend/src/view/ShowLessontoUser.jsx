import React, {useEffect, useState} from "react";
import axios from "axios";
import {Navigate, useNavigate} from "react-router-dom";

const ShowLessontoUser = () => {
    const token = sessionStorage.getItem("token");
    const id = new URLSearchParams(location.search).get("id");
    const [content, setContent] = useState("");
    const navigate = useNavigate();


    const handleContent = async () => {
        try {
            if(token){
                const response = await axios.get(`http://localhost:3000/cours/vaclesson?id=${encodeURIComponent(id)}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                })
                setContent(response.data);
            }
        }catch(err){
            console.log(err);
        }
    }
    useEffect(() => {
        handleContent();
    },[])

    const handleGo = async () => {
        navigate(`/TestAfterLesson?id=${encodeURIComponent(id)}`);
    }

    return (
        <div className={"flex flex-col items-center p-5 gap-5 text-cyan-800  text-center"}>
            <div className={"flex border-2 shadow-2xl shadow-blue-300 rounded-md text-xl"}>
                <div
                dangerouslySetInnerHTML={{ __html: content }}
                className="prose max-w-full"
                />
            </div>
            <button onClick={handleGo}
                className={"border-2 border-cyan-800 cursor-pointer text-cyan-800 font-bold text-md w-40 h-15 bg-white mb-4"}
            >
                Przejdź do testu
            </button>
        </div>
    )
}
export default ShowLessontoUser