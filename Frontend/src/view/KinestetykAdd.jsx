import React, { useState, useRef, useEffect } from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import axios from "axios";

const KinestetykAdd = () => {
    const [content, setContent] = useState("<p>Wpisz treść tutaj...</p>");
    const token = sessionStorage.getItem("token");
    const id = new URLSearchParams(location.search).get("id");



    const insertAtCursor = (text) => {
        const textarea = document.getElementById("html-editor");
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const before = textarea.value.substring(0, start);
        const after = textarea.value.substring(end);
        textarea.value = before + text + after;
        setContent(textarea.value);
        // przesuwamy kursor za wstawiony tekst
        textarea.selectionStart = textarea.selectionEnd = start + text.length;
        textarea.focus();
    };

    const handleSave = async () => {
        try {
            if(token){
                const response = await axios.post(`http://localhost:3000/cours/contentkine?id=${encodeURIComponent(id)}` , {
                    content
                }, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                } )
                alert("Zapisano lekcje!")
            }
        }catch(err) {
            console.log(err);
        }
    }


    return (
        <div className="flex flex-col items-center p-5 gap-5">
            <h2 className="text-3xl font-bold text-cyan-800">Dodaj lekcje dla kinestetyka</h2>

            {/* Toolbar */}
            <div className="flex gap-2">
                <button onClick={() => insertAtCursor("<b></b>")} className="px-2 py-1 bg-cyan-800 text-white rounded">B</button>
                <button onClick={() => insertAtCursor("<i></i>")} className="px-2 py-1 bg-cyan-800 text-white rounded">I</button>
                <button onClick={() => insertAtCursor("<u></u>")} className="px-2 py-1 bg-cyan-800 text-white rounded">U</button>
                <button onClick={() => insertAtCursor("<img src=''/>")} className="px-2 py-1 bg-cyan-800 text-white rounded">🖼️ Obraz</button>
                <button onClick={() => insertAtCursor("<a href=''></a>")} className="px-2 py-1 bg-cyan-800 text-white rounded">🔗 Link</button>
                <button onClick={() => insertAtCursor("<iframe src='' width='560' height='315'></iframe>")} className="px-2 py-1 bg-cyan-800 text-white rounded">🎥 Wideo</button>
                <button
                    onClick={() => {
                        const url = prompt("Wklej link do pliku PDF:");
                        if (url) {
                            insertAtCursor(`<iframe src="${url}" width="600" height="400"></iframe>`);
                        }
                    }}
                    className="px-2 py-1 bg-cyan-800 text-white rounded"
                >
                    📄 Dodaj PDF
                </button>

            </div>

            {/* Edytor textarea */}
            <textarea
                id="html-editor"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={10}
                cols={80}
                className="border-2 border-cyan-800 rounded p-2 font-mono text-black"
            ></textarea>

            {/* Podgląd */}
            <div className="w-[700px] mt-6 p-3 border-2 border-gray-400 rounded bg-gray-50">
                <h3 className="font-bold mb-2 text-cyan-800">Podgląd:</h3>
                <div dangerouslySetInnerHTML={{ __html: content }}></div>
            </div>
            <button
                onClick={handleSave}
                className="mt-8 bg-cyan-800 hover:bg-cyan-900 text-white px-6 py-3 rounded-lg"
            >
                💾 Zapisz lekcję
            </button>
        </div>
    );
}
export default KinestetykAdd;