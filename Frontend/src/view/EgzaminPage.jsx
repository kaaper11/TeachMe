import React, { useState } from "react";
import axios from "axios";

const EgzaminPage = () => {
    const [questions, setQuestions] = useState([]);
    const token = sessionStorage.getItem("token");
    const id = new URLSearchParams(location.search).get("id");


    const addQuestion = () => {
        const newQuestion = { question: '', a: '', b: '', c: '', correct: '' };
        setQuestions([...questions, newQuestion]);
    };

    const handleChange = (index, field, value) => {
        const newQuestions = [...questions];
        newQuestions[index][field] = value;
        setQuestions(newQuestions);
    };

    const handleSave = async () => {
        try {
            const response = await axios.put(`http://localhost:3000/cours/addtest?id=${encodeURIComponent(id)}`, {
                test: questions
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            } );
            console.log("Zapisano:", response.data);
            alert("Egzamin zapisany!");
        } catch (err) {
            console.error(err);
            alert("Błąd przy zapisie egzaminu");
        }
    };

    return (
        <div className={"flex flex-col gap-3 items-center"}>
            <p className={"font-bold text-cyan-800 text-4xl py-5"}>Stwórz egzamin</p>
            <button
                onClick={addQuestion}
                className={"border-2 border-cyan-800 cursor-pointer text-cyan-800 font-bold text-md w-30 h-7 bg-white mb-4"}
            >
                Dodaj pytanie
            </button>

            {questions.map((q, index) => (
                <div className={'grid grid-cols-3 gap-5 border-2 border-cyan-800 p-3 w-[700px]'} key={index}>
                    <div className={"flex flex-col justify-center mx-3"}>
                        <p className={"font-bold text-cyan-800"}>Pytanie:</p>
                        <textarea
                            value={q.question}
                            onChange={(e) => handleChange(index, "question", e.target.value)}
                            className={"border-2 border-cyan-800 h-20 w-full"}
                        />
                    </div>

                    <div className={"flex flex-col justify-center"}>
                        <p className={"font-bold text-cyan-800"}>Poprawna odpowiedź:</p>
                        <input
                            type="text"
                            value={q.correct}
                            onChange={(e) => handleChange(index, "correct", e.target.value)}
                            className={"border-2 border-cyan-800 w-40 p-1"}
                        />
                    </div>

                    <div className={"flex flex-col gap-1 justify-center"}>
                        <div className={"flex flex-row justify-start gap-1"}>
                            <p className={"font-bold text-cyan-800 w-5"}>A:</p>
                            <input
                                type="text"
                                value={q.a}
                                onChange={(e) => handleChange(index, "a", e.target.value)}
                                className={"border-2 border-cyan-800 w-40 p-1"}
                            />
                        </div>
                        <div className={"flex flex-row justify-start gap-1"}>
                            <p className={"font-bold text-cyan-800 w-5"}>B:</p>
                            <input
                                type="text"
                                value={q.b}
                                onChange={(e) => handleChange(index, "b", e.target.value)}
                                className={"border-2 border-cyan-800 w-40 p-1"}
                            />
                        </div>
                        <div className={"flex flex-row justify-start gap-1"}>
                            <p className={"font-bold text-cyan-800 w-5"}>C:</p>
                            <input
                                type="text"
                                value={q.c}
                                onChange={(e) => handleChange(index, "c", e.target.value)}
                                className={"border-2 border-cyan-800 w-40 p-1"}
                            />
                        </div>
                    </div>
                </div>
            ))}

            <button
                onClick={handleSave}
                className={"mt-6 px-6 py-2 bg-cyan-800 text-white rounded hover:bg-cyan-900"}
            >
                💾 Zapisz egzamin
            </button>
        </div>
    );
};

export default EgzaminPage;
