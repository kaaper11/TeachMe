import React, {useEffect, useState} from "react";
import axios from "axios";
import {Navigate, useNavigate} from "react-router-dom";

const MainPage = () => {

    const [courses, setCourses] = useState([]);
    const token = sessionStorage.getItem("token");
    const navigate = useNavigate();

    const handleShow = async () => {
        try{
            if(token){
                const response = await axios.get("http://localhost:3000/cours/show", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                })
                console.log(response.data);
                setCourses(response.data);
            }
        }catch(err){
            console.log(err)
        }
    }
    const handleGo = (id) => {
        navigate(`/About?id=${encodeURIComponent(id)}`);
    }

    useEffect(() => {
        handleShow();
    },[])

    return (
        <div className={"flex flex-col justify-center items-center"}>
            <p className={"font-bold text-5xl text-cyan-800 py-10"}>Dostępne kursy</p>
            <div className={"grid grid-cols-3 gap-5 mx-10 py-10"}>
                {courses.map((course, index) => (
                    <div onClick={() => handleGo(course._id)} key={index} className="transform hover:translate-y-[-2px] cursor-pointer flex flex-col justify-center items-center w-100  border-2 text-cyan-800 border-cyan-800  h-40 rounded-md shadow-2xl">
                        <p className={"text-2xl font-bold"}>{course.name}</p>
                        <p className={"line-clamp-2 text-center"}>{course.description}</p>
                        <p>{course.learningStyle}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default MainPage;