import { useState } from "react";
import axios from "axios";
import {Navigate, useNavigate} from "react-router-dom";

const ResultPage = () => {
    const wynik = JSON.parse(sessionStorage.getItem("dane"));
    const token = sessionStorage.getItem("token");
    let vac;
    const navigate = useNavigate();

    if (wynik.kinestetyk > wynik.sluchowiece && wynik.kinestetyk > wynik.wzrokowiec) {
        vac = 'kinestetyk';
    }else if (wynik.wzrokowiec > wynik.sluchowiece && wynik.wzrokowiec > wynik.kinestetyk) {
        vac = 'wzrokowiec';
    }else {
        vac = 'słuchowiec';
    }

    const handleVac = async () => {
        try {
            if (token) {
                const response = await axios.put("http://localhost:3000/users/what", {
                    vac: vac
                },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    })
            }
            navigate("/MainPage")
        }catch (e) {
            console.error(e);
        }
    }



    return (
        <div className="flex justify-center items-center bg-gradient-to-t from-blue-300 to-white h-screen">
            <div className="flex flex-col items-center h-160 w-330 shadow-2xl relative py-2">
                <img
                    className="hidden md:flex rounded-md relative h-160 w-330"
                    src="/background.jpg"
                />
                <div className="absolute inset-0 flex flex-col  justify-center items-center absolute  gap-20">
                    <p className={"text-6xl text-cyan-800 font-bold"}>Jesteś {vac}!</p>
                    <p className={"text-center text-cyan-800 font-bold text-3xl"}>Wszytskie treści nauki zostaną dostosowane pod Ciebie.<br /> Oczywiście zawsze możesz to zmienić.</p>
                    <button type={"button"} onClick={handleVac}
                            className={"h-15 w-50 text-2xl bg-cyan-800 rounded-sm text-white hover:cursor-pointer font-bold hover:bg-white hover:border-4 hover:border-cyan-800 hover:text-cyan-800"}>Dalej
                    </button>
                </div>
            </div>
        </div>
    )
}
export default ResultPage;