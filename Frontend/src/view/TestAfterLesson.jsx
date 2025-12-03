import React, {useEffect, useState} from "react";
import axios from "axios";
import {Navigate, useNavigate} from "react-router-dom";


const TestAfterLesson = () => {
    const [points, setPoints] = useState(0);
    const [finished, setFinished] = useState(false);
    const [test, setTest] = useState([]);
    const [user, setUser] = useState('');
    const [answers, setAnswers] = useState({});
    const [info, setInfo] = useState();
    const token = sessionStorage.getItem("token");
    const id = new URLSearchParams(location.search).get("id");
    const navigate = useNavigate();



    const handlename = async () => {
        try{
            if(token){
                const response = await axios.get(`http://localhost:3000/users/name`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    })
                setUser(response.data.vac);
            }

        }catch(err){
            console.log(err);
        }
    }


    const hadleTest = async () => {
        if (token) {
            const response = await axios.get(`http://localhost:3000/cours/gettest?id=${encodeURIComponent(id)}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            console.log(response.data.test);
            setTest(response.data.test);
        }
    }
    useEffect(() => {
        hadleTest();
        handlename();
    },[])

    const aaa = async () => {
        let pts = 0;

        for (let x in answers) {

            if (answers[x] === test[x].correct) {
                pts++;

            }
        }

        setPoints(pts);
        setFinished(true);

        try{
            if(token){
                const response = await axios.put(`http://localhost:3000/cours/updateresult?id=${encodeURIComponent(id)}`, {
                    points: pts, length: test.length
                },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    })
            }

        }catch(err){
            console.log(err);
        }

        try{
            if(token){
                const response = await axios.get(`http://localhost:3000/cours/cheek?id=${encodeURIComponent(id)}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    })
                console.log(response.data.failed);
                setInfo(response.data.failed);
            }

        }catch(err){
            console.log(err);
        }
    }

    const goBack = () => {
        navigate(-1)
    }

    const kine = async () => {
        try{
            if(token){
                const response = await axios.put('http://localhost:3000/cours/editvac',{
                    jaki: 'kinestetyk'
                },{
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                    )
                sessionStorage.setItem("token", response.data.token);
                navigate(-1)
            }
        }catch(err){
            console.log(err);
        }
    }

    const sluch = async () => {
        try{
            if(token){
                const response = await axios.put('http://localhost:3000/cours/editvac',{
                        jaki: 'słuchowiec'
                    },{
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                )
                sessionStorage.setItem("token", response.data.token);
                navigate(-1)
            }
        }catch(err){
            console.log(err);
        }
    }

    const wzrok = async () => {
        try{
            if(token){
                const response = await axios.put('http://localhost:3000/cours/editvac',{
                        jaki: 'wzrokowiec'
                    },{
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                )
                sessionStorage.setItem("token", response.data.token);
                navigate(-1)
            }
        }catch(err){
            console.log(err);
        }
    }

    return (
        <div className={"flex flex-col gap-3 items-center"}>

            {!finished && (
                <div className={"flex flex-col gap-3 items-center"}>
                    <div className={"flex flex-col gap-5 py-5"}>
                        {test.map((item, index) => (
                            <div className={"flex-col h-30 w-200 flex gap-6 border-2 border-cyan-800 shadow-2xl text-cyan-800"} key={index}>
                                <p className={"text-center text-xl "}>{index+1 + '. ' + item.question}</p>
                                <div className={"flex flex-row gap-20 items-center justify-center text-sm"}>
                                    <div className={"flex flex-col gap-2"}>
                                        <p>A. {item.a}</p>
                                        <input name={`q-${index}`} value={item.a} type={'radio'}onChange={(e) => setAnswers({...answers, [index]: e.target.value})}/>
                                    </div>
                                    <div className={"flex flex-col gap-2"}>
                                        <p>B. {item.b}</p>
                                        <input name={`q-${index}`} value={item.b} type={'radio'} onChange={(e) => setAnswers({...answers, [index]: e.target.value})}/>
                                    </div>
                                    <div className={"flex flex-col gap-2"}>
                                        <p>C. {item.c}</p>
                                        <input name={`q-${index}`} value={item.c} type={'radio'} onChange={(e) => setAnswers({...answers, [index]: e.target.value})}/>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button onClick={aaa} className={"border-2 border-cyan-800 cursor-pointer text-cyan-800 font-bold text-xl w-40 h-10 bg-white"}>Sprawdź</button>
                </div>
            )}
            {finished && (
                <div className="flex flex-col justify-center items-center">
                    {points > test.length * 0.7 ? (
                        <div className={"flex flex-col gap-3 items-center text-cyan-800 py-5"}>
                            <p className={"text-3xl"}>Gratulacje! Dobrze przerobiłeś lekcję </p>
                            <p className={"text-4xl font-bold"}>Wynik: {points}/{test.length}</p>
                            <button onClick={() => navigate(-3)} className={"border-2 border-cyan-800 cursor-pointer text-cyan-800 font-bold text-xl w-50 h-10 bg-white"}>Powrót do kursu</button>
                        </div>
                    ) : (
                        <div className={"flex flex-col gap-3 items-center text-cyan-800 py-5"}>
                            <p className={"text-3xl"}>Niestety nie udało się zdać testu ;( wróć do lekcji i jeszcze raz powtórz materiał, a nstępnie powtórz test</p>
                            <p className={"text-4xl font-bold"}>Wynik: {points}/{test.length}</p>
                            {info % 3 === 0 && (
                                <div className={"flex flex-col gap-2 text-lg"}>
                                    <p>Oblałeś test już parę razy chcesz zmienic typ nauki?</p>
                                    <div className={"flex flex-row gap-2 items-center justify-center "}>
                                        {user !== 'kinestetyk' && (
                                            <a onClick={kine} className={"hover:font-bold cursor-pointer"}>kinestetyk</a>
                                        )}
                                        {user !== 'wzrokowiec' && (
                                            <a onClick={wzrok} className={"hover:font-bold cursor-pointer"}>wzrokowiec</a>
                                        )}
                                        {user !== 'słuchowiec' && (
                                            <a onClick={sluch} className={"hover:font-bold cursor-pointer"}>słuchowiec</a>
                                        )}
                                    </div>
                                </div>
                            )}
                            <button onClick={goBack} className={"border-2 border-cyan-800 cursor-pointer text-cyan-800 font-bold text-xl w-40 h-10 bg-white"}>Wróc do lekcji</button>
                        </div>
                    )}
                </div>
            )}


        </div>
    )
}
export default TestAfterLesson;