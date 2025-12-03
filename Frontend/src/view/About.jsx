import React, {useEffect, useState} from "react";
import axios from "axios";
import {Navigate, useNavigate} from "react-router-dom";

const About = () => {
    const navigate = useNavigate();
    const token = sessionStorage.getItem("token");
    const [cours, setCours] = useState([]);
    const [lessons, setLessons] = useState([]);
    const [results, setResults] = useState([]);
    const [tabik, setTabik] = useState([]);
    const id = new URLSearchParams(location.search).get("id");

    const handleShow = async () => {
        try {
            if (token) {
                const response = await axios.get(`http://localhost:3000/cours/about?id=${encodeURIComponent(id)}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                })
                setCours(response.data);
            }
        }catch(err){
            console.log(err);
        }
    }
    const handleLesson = async () => {
        try{
            if (token) {
                const response = await axios.get(`http://localhost:3000/cours/showlessons?id=${encodeURIComponent(id)}`,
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

    const handleRes = async () => {
        try {
            if (token) {
                const response = await axios.get(`http://localhost:3000/cours/getres`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                })
                console.log(response.data);
                setResults(response.data);
            }
        }catch(err){
            console.log(err);
        }
    }

    const goToLesson = async (ab) => {
        navigate(`/DesLesson?id=${encodeURIComponent(ab)}`);
    }

    useEffect(() => {
        handleLesson();
        handleRes();
        handleShow();
    },[])

    useEffect(() => {
        if (results?.length > 0 || results) {
            const newTabik = []
            newTabik.push(1)
            for(let x in results){
                for(let y in lessons.lessons){
                    if (results[x].lesson === lessons.lessons[y]._id){
                        if (results[x].passed){
                            newTabik.push(1);
                        }else{
                            newTabik.push(0);
                        }
                    }
                }
            }
            console.log("toto", newTabik);
            newTabik.push(0);
            setTabik(newTabik);
        }
    },[results])

    return (
        <div className={"flex items-center flex-col justify-center"}>
            <p className={"text-5xl font-bold text-cyan-800 py-5"} >{cours.name}</p>
            <div className={"flex items-center flex-col bg-cyan-800 rounded-md shadow-2xl "}>
              <p className={"text-xl py-4 font-bold text-white mx-10"}>{cours.description}</p>
            </div>
            <div className={"grid grid-cols-3 gap-10 py-10"}>
                {lessons?.lessons?.length > 0 &&
                    lessons.lessons.map((lesson, index) => (
                        <div onClick={() => goToLesson(lesson._id)} className={
                            tabik[index] === 1
                           ? "opacity-100 pointer-events-auto cursor-pointer text-cyan-800 grid grid-cols-2 items-center px-2 py-5 rounded-md border-1 border-cyan-800 shadow-2xl w-100 h-40 "
                                : "opacity-40 pointer-events-none cursor-pointer text-cyan-800 grid grid-cols-2 items-center px-2 py-5 rounded-md border-1 border-cyan-800 shadow-2xl w-100 h-40 "
                        }>
                            <div>
                                <p className={"text-xl font-bold"}>Lekcja {index+1}</p>
                                <p className={"text-md line-clamp-2"}>{lesson.name}</p>
                                {Number(tabik[index]) === 0 && <p className={"text-xs"}>Ukończ poprzednią lekcję by tu zajrzeć</p>}
                            </div>
                            <div>
                                <p className={"line-clamp-3 text-sm"}>{lesson.description}</p>
                            </div>

                        </div>

                    ))}
            </div>
        </div>
    )
}
export default About;