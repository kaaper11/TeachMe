import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import axios from "axios";


const AddLessons = () => {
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
        navigate(`/AllLessons?id=${encodeURIComponent(id)}`);
    }

    useEffect(() => {
        handleShow();
    },[])


    return (
        <div>
            <div className={"grid grid-cols-3 gap-5 mx-30 py-10"}>
            {courses.map((course, index) => (
                <div onClick={() => handleGo(course._id)} key={index} className="transform hover:translate-y-[-2px] cursor-pointer flex flex-col justify-center items-center font-bold border-2 text-cyan-800 border-cyan-800  h-40 rounded-md shadow-2xl">
                    <p>{course.name}</p>
                    <p className={"line-clamp-2 text-center"}>{course.description}</p>
                    <p>{course.learningStyle}</p>
                </div>
            ))}
            </div>
        </div>
    )
}
export default AddLessons;