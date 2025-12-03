import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const NavBar = () => {
    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [error, setError] = useState("");
    const [query, setQuery] = useState("");
    const token = sessionStorage.getItem("token");
    const navigate = useNavigate();

    const fetchData = async () => {
        try {
            if (token) {
                const response = await axios.get("http://localhost:3000/users/name", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                console.log(response.data);
                setName(response.data.firstName + " " + response.data.lastName);
                setRole(response.data.role);
            }
        } catch (err) {
            setError(err.response?.data?.message || "Błąd podczas pobierania danych użytkownika");
        }
    };

    const handleLogout = async () => {
        navigate("/");
    };

    const params = new URLSearchParams(window.location.search);

    useEffect(() => {
        const googleToken = params.get("token");
        if (googleToken) {
            sessionStorage.setItem("token", googleToken);
            window.history.replaceState({}, document.title, "/MainPage");
        }
        fetchData();
    }, []);

    const handleAdmin = () => {
        navigate("/AdminPage");
    };

    const toMain = () => {
        navigate("/MainPage");
    };
    const handleModeration = () => {
        navigate("/ModPage");
    }


    return (
        <div>
            <nav className=" mx-auto flex flex-row items-center justify-between h-15 bg-blue-300">

                <a className="font-bold text-2xl text-white pl-4 cursor-pointer"  onClick={toMain}>
                    TeachMe
                </a>


                <div className="flex justify-center items-center flex-row gap-4 md:gap-9 lg:gap-15 pr-4">
                    {role === "Administrator" && (
                        <a className="text-white font-bold cursor-pointer" onClick={handleAdmin}>
                            Admin
                        </a>
                    )}
                    {role === "mod" && (
                        <a className="text-white font-bold cursor-pointer" onClick={handleModeration}>
                            Moderate
                        </a>
                    )}

                    <a onClick={handleLogout} className="text-sm font-bold text-white md:text-lg cursor-pointer">
                        Logout
                    </a>
                    <p className="text-sm font-bold text-white md:text-lg">{name}</p>
                </div>
            </nav>
            <div className="flex justify-center items-center h-10 w-10 bg-gray-300 md:hidden rounded-b-md shadow-2xl cursor-pointer">
                <img src="./public/lupa2.webp" alt="Lupa" />
            </div>
        </div>
    );
};

export default NavBar;
