import React, { useState, useRef, useEffect } from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import axios from "axios";

const OneCourse = () => {
    const [name, setName] = useState("");
    const token = sessionStorage.getItem("token");
    const [description, setDescription] = useState("");
    const [learningStyle, setLearningStyle] = useState("");
    const [content, setContent] = useState("<p>Wpisz treść lekcji tutaj...</p>");
    const editorRef = useRef(null);
    const navigate = useNavigate();

    const id = new URLSearchParams(location.search).get("id");

    useEffect(() => {
        if (editorRef.current) {
            editorRef.current.innerHTML = content;
        }
    }, []);

    const handleInput = () => {
        setContent(editorRef.current.innerHTML);
    };

    const handleCommand = (cmd, value = null) => {
        // odtwórz fokus na edytorze
        editorRef.current.focus();
        document.execCommand(cmd, false, value);
        // aktualizuj stan, by podgląd się odświeżył
        setContent(editorRef.current.innerHTML);
    };

    const handleSave = async () => {
        const html = editorRef.current.innerHTML;
        setContent(html);

        try{
            if(token){
                const response = await axios.post(`http://localhost:3000/cours/addlesson?id=${encodeURIComponent(id)}` , {
                    name,
                    description,
                    learningStyle,
                    content
                }, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                } )
            }
        }catch(err){
            console.log(err);
        }
        console.log("Zapisano HTML:", html);
        alert("Lekcja zapisana!" );
    };

    return (
        <div className="flex flex-col justify-center py-10 font-bold items-center text-cyan-800">
            <p className="text-4xl mb-6">Dodaj nową lekcję do kursu</p>

            {/* Nazwa lekcji */}
            <div className="flex flex-row items-center gap-2">
                <label className="font-bold text-xl text-cyan-800 py-10">
                    Nazwa Lekcji:
                </label>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border-2 border-cyan-800 px-2 py-1"
                    type="text"
                    placeholder="np. Wprowadzenie do HTML"
                />
            </div>

            {/* Opis lekcji */}
            <div className="flex flex-row items-center gap-7">
                <label className="font-bold text-xl text-cyan-800 py-10">
                    Opis Lekcji:
                </label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-96 h-32 border-2 border-cyan-800 p-2"
                    placeholder="Krótki opis lekcji..."
                />
            </div>
            <div className={"flex flex-row items-center gap-7"}>
                <label className={"font-bold text-xl font-bold text-cyan-800 py-10"}>Dla kogo:</label>
                <select value={learningStyle} onChange={(e) => setLearningStyle(e.target.value)} className={"font-bold text-cyan-800 border-2 border-cyan-800"}>
                    <option>Wybierz typ</option>
                    <option className={"border-2 border-cyan-800"} value="kinestetyk">Kinestetyk</option>
                    <option className={"border-2 border-cyan-800"} value="wzrokowiec">Wzrokowiec</option>
                    <option className={"border-2 border-cyan-800"} value="sluchowiec">Słuchowiec</option>
                </select>
            </div>

            {/* Edytor */}
            <div className="flex flex-col items-start w-[700px] gap-2">
                <label className="font-bold text-xl text-cyan-800 py-5">
                    Zawartość lekcji:
                </label>

                {/* Toolbar */}
                <div className="flex gap-2 mb-2 flex-wrap">
                    <button onMouseDown={(e) => e.preventDefault()} onClick={() => handleCommand("bold")} className="px-2 py-1 bg-cyan-800 text-white rounded">B</button>
                    <button onMouseDown={(e) => e.preventDefault()} onClick={() => handleCommand("italic")} className="px-2 py-1 bg-cyan-800 text-white rounded">I</button>
                    <button onMouseDown={(e) => e.preventDefault()} onClick={() => handleCommand("underline")} className="px-2 py-1 bg-cyan-800 text-white rounded">U</button>
                    <button onMouseDown={(e) => e.preventDefault()} onClick={() => handleCommand("insertUnorderedList")} className="px-2 py-1 bg-cyan-800 text-white rounded">• Lista</button>
                    <button onMouseDown={(e) => e.preventDefault()} onClick={() => handleCommand("insertOrderedList")} className="px-2 py-1 bg-cyan-800 text-white rounded">1. Lista</button>
                    <button onMouseDown={(e) => e.preventDefault()} onClick={() => handleCommand("formatBlock", "H2")} className="px-2 py-1 bg-cyan-800 text-white rounded">H2</button>
                    <button onMouseDown={(e) => e.preventDefault()} onClick={() => handleCommand("formatBlock", "H3")} className="px-2 py-1 bg-cyan-800 text-white rounded">H3</button>
                    <button
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                            const url = prompt("Wpisz adres URL:");
                            if (url) handleCommand("createLink", url);
                        }}
                        className="px-2 py-1 bg-cyan-800 text-white rounded"
                    >
                        🔗 Link
                    </button>
                    <button
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                            const img = prompt("Adres obrazka:");
                            if (img) handleCommand("insertImage", img);
                        }}
                        className="px-2 py-1 bg-cyan-800 text-white rounded"
                    >
                        🖼️ Obraz
                    </button>
                    <button
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                            let url = prompt("Wklej link do filmu z YouTube:");
                            if (!url) return;
                            url = url
                                .replace("watch?v=", "embed/")
                                .replace("youtu.be/", "www.youtube.com/embed/");
                            const iframe = `<iframe width="560" height="315" src="${url}" frameborder="0" allowfullscreen></iframe>`;
                            editorRef.current.focus();
                            document.execCommand("insertHTML", false, iframe);
                            setContent(editorRef.current.innerHTML);
                        }}
                        className="px-2 py-1 bg-cyan-800 text-white rounded"
                    >
                        🎥 Wideo
                    </button>
                </div>

                {/* Edytowalne pole */}
                <div
                    ref={editorRef}
                    onInput={handleInput}
                    contentEditable
                    suppressContentEditableWarning
                    className="w-full min-h-[200px] border-2 border-cyan-800 rounded p-3 bg-white text-black focus:outline-cyan-400"
                ></div>
            </div>

            {/* Zapis */}
            <button
                onClick={handleSave}
                className="mt-8 bg-cyan-800 hover:bg-cyan-900 text-white px-6 py-3 rounded-lg"
            >
                💾 Zapisz lekcję
            </button>

            {/* Podgląd */}
            <div className="w-[700px] mt-10 border-t-2 border-cyan-800 pt-5">
                <h3 className="text-2xl mb-2">Podgląd lekcji:</h3>
                <div
                    className="p-3 bg-white border border-cyan-800 rounded text-black"
                    dangerouslySetInnerHTML={{ __html: content }}
                />
            </div>
        </div>
    );
};

export default OneCourse;
