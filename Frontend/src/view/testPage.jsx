import { useState } from "react";
import {Navigate, useNavigate} from "react-router-dom";


const TestPage = () => {
    const [count, setCount] = useState(1);
    const [selected, setSelected] = useState(null);
    const [sluchowiece, setSluchowiece] = useState(0);
    const [wzrokowiec, setwzrokowiec] = useState(0);
    const [kinestetyk, setKinestetyk] = useState(0);

    const navigate = useNavigate();

    const tab = {
        a1: {
            pytanie: "Kilka dni temu poznałeś nową osobę. Dziś najlepiej pamiętasz",
            a: "jej imię lub/ i nazwisko.",
            b: "jej twarz.",
            c: "to, co razem robiliście lub czułeś będąc w jej towarzystwie.",
        },
        a2: {
            pytanie: "Gdy uczysz się czegoś nowego, to najchętniej",
            a: "notujesz, wykonujesz rysunki, konstruujesz, poruszasz się, odgrywasz role.",
            b: "słuchasz prezentacji, dyskutujesz na dany temat, zadajesz pytania.",
            c: "czytasz tekst podany w dowolny sposób, oglądasz ilustracje, wykresy.",
        },
        a3: {
            pytanie: "Najchętniej czytasz",
            a: "książki zawierające historyczne informacje lub dużo dialogów.",
            b: "książki z akcją, o uczuciach i emocjach bohaterów.",
            c: "książki, które zawierają opisy, porady pomagające Ci wyobrazić sobie dane sytuacje.",
        },
        a4: {
            pytanie: "W wolnym czasie, mając wiele możliwości, najchętniej",
            a: "czytasz książkę lub przeglądasz czasopismo.",
            b: "uprawiasz sport, grasz w grę wymagającą ruchu, spacerujesz, piszesz, rysujesz.",
            c: "słuchasz muzyki, książki nagranej na płytę, rozmowy w radiu.",
        },
        a5: {
            pytanie: "Będąc na dworcu, chcąc coś zrozumieć lub się czegoś nauczyć",
            a: "nie przeszkadza Ci przebywanie w poczekalni z dużą ilością osób.",
            b: "nie przeszkadza Ci dochodząca muzyka, rozmowy innych lub inne dźwięki.",
            c: "nie przeszkadza Ci to, że inni chodzą przed Tobą, wstają, siadają.",
        },
        a6: {
            pytanie: "Gdy z kimś rozmawiasz",
            a: "patrzysz na twarz rozmówcy i tego samego oczekujesz od niego.",
            b: "patrzysz na twarz rozmówcy, obserwujesz jego reakcje, lubisz być blisko.",
            c: "spoglądasz krótko na rozmówcę, po czym nie masz potrzeby dalszej obserwacji.",
        },
        a7: {
            pytanie: " Czasem",
            a: "nie potrafisz usiedzieć „w miejscu”, wiercisz się, nie lubisz bezczynności.",
            b: "nucisz jakąś muzykę, mówisz do siebie, lubisz wokół siebie bodźce słuchowe.",
            c: "zwracasz uwagę na kolory, kształty, wzory i odcienie.",
        },
        a8: {
            pytanie: "Gdy ktoś Cię czegoś uczy, nie lubisz wówczas",
            a: "czytania zadanej treści, bez żadnych słownych wyjaśnień czy dyskusji.",
            b: "słuchania go tylko, bez wykorzystania żadnych pomocy wizualnych.",
            c: "braku możliwości robienia notatek, rysowania, pisania czy doświadczeń.",
        },
        a9: {
            pytanie: "Gdybyś miał zapamiętać nowe słowo w języku angielskim, zrobiłbyś to najlepiej:",
            a: "zapisując je",
            b: "„widząc je”",
            c: "„słysząc je”",
        },
        a10: {
            pytanie: "Masz w pracy zrealizować jakąś część łatwego wg Ciebie projektu, współpracując przy tym w zespole. Projekt jest zaplanowany i zorganizowany przez Twojego szefa w specjalnej karcie projektu. Przed realizacją:",
            a: "wolisz poświęcić czas na kilkukrotne przeczytanie projektu ze zrozumieniem i poukładania go (ze względu na łatwość) jedynie \"w głowie\".",
            b: "wolisz (mimo, że projekt jest łatwy) rozpisać sobie na kartce papieru proces jego realizacji, to rozwiewa wówczas większość wątpliwości.",
            c: "wolisz zadać wiele pytań szefowi, „przegadać” w zespole: „za i przeciw”, podział zadań, zagrożenia.",
        },
        a11: {
            pytanie: "Podczas szkolenia, prowadzący na piśmie zadał wszystkim takie samo zadanie, jednak do samodzielnego wykonania. W trakcie realizacji tego zadania masz wątpliwości. Wolisz wówczas:",
            a: "od razu zadać prowadzącemu szkolenie pytania, które pozwolą rozwiać wątpliwości.",
            b: "ponownie przeanalizować i przeczytać zadanie ze wszsytkimi warunkami",
            c: "„przegadać” problem z sąsiadem, ewentualnie podpatrzeć jak on to zinterpretował.",
        },
        a12: {
            pytanie: "Kupiłeś (na prośbę nastoletniego dziecka) do domu kino domowe najnowszej generacji. Podłączając sprzęt (kolumny, kable, wzmacniacz) wolisz:",
            a: "„przegadać” z dzieckiem każde zdanie z instrukcji.",
            b: "w skupieniu i spokoju przeczytać instrukcję.",
            c: "podłączyć sprzęt na zasadzie „prób i błędów”.",
        },
    };

    const handleNext = () => {
        if (selected === "a"){
            setSluchowiece(sluchowiece + 1 );
        }
        if (selected === "b"){
            setwzrokowiec(wzrokowiec + 1);
        }
        if (selected === "c"){
            setKinestetyk(kinestetyk + 1);
        }

        if (count === 12){
            const aa = {sluchowiece, wzrokowiec, kinestetyk};
            const aaJson = JSON.stringify(aa);
            sessionStorage.setItem('dane', aaJson);
            navigate("/resultPage")
        }

        if (selected === null){
            setCount(count);
        }else {
            setSelected(null);
            setCount((prev) => (prev === 12 ? 1 : prev + 1));
        }

    };

    return (
        <div className="flex justify-center items-center bg-gradient-to-t from-blue-300 to-white h-screen">
            <div className="flex flex-col items-center h-160 w-330 shadow-2xl relative py-2">
                <img
                    className="hidden md:flex rounded-md relative h-160 w-330"
                    src="/background.jpg"
                />
                <div className="flex flex-col w-full absolute text-center gap-10">
                    <div className="flex justify-center flex-col text-cyan-800 font-bold border-b h-35">
                        <p className="text-xl">Question {count}/12</p>
                        <p className= {count === 11 || count === 12 || count === 10  ? "text-2xl" : "text-4xl"}>{tab[`a${count}`].pytanie}</p>
                    </div>

                    <div className="flex flex-col gap-6 justify-center items-center">
                        <div
                            onClick={() => setSelected("a")}
                            className={`flex items-center flex-row px-5 rounded-2xl w-full md:w-155 h-25 shadow-2xl cursor-pointer relative text-cyan-800 hover:text-white ${
                                selected === "a" ? "bg-gray-300" : "bg-white hover:bg-cyan-800"
                            }`}
                        >
                            <div className="rounded-4xl shadow-xl border-2 w-12 h-12 flex justify-center items-center text-3xl font-bold bg-blue-300 text-white">
                                A
                            </div>
                            <p className="text-lg font-bold px-2">{tab[`a${count}`].a}</p>
                        </div>

                        <div
                            onClick={() => setSelected("b")}
                            className={`flex items-center flex-row px-5 rounded-2xl w-full md:w-155 h-25 shadow-2xl cursor-pointer relative text-cyan-800 hover:text-white ${
                                selected === "b" ? "bg-gray-300" : "bg-white hover:bg-cyan-800"
                            }`}
                        >
                            <div className="rounded-4xl shadow-xl border-2 w-12 h-12 flex justify-center items-center text-3xl font-bold bg-blue-300 text-white">
                                B
                            </div>
                            <p className="text-lg font-bold px-2">{tab[`a${count}`].b}</p>
                        </div>

                        <div
                            onClick={() => setSelected("c")}
                            className={`flex items-center flex-row px-5 rounded-2xl w-full md:w-155 h-25 shadow-2xl cursor-pointer relative text-cyan-800 hover:text-white ${
                                selected === "c" ? "bg-gray-300 hover:text-cyan-800" : "bg-white hover:bg-cyan-800"
                            }`}
                        >
                            <div className="rounded-4xl shadow-xl border-2 w-12 h-12 flex justify-center items-center text-3xl font-bold bg-blue-300 text-white">
                                C
                            </div>
                            <p className="text-lg font-bold px-2">{tab[`a${count}`].c}</p>
                        </div>

                        <button
                            onClick={handleNext}
                            className="bg-blue-300 border-3 border-blue-300 w-35 h-12 rounded-lg hover:bg-white shadow-2xl cursor-pointer text-lg font-bold text-cyan-800"
                        >
                            Dalej
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TestPage;