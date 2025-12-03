import { useState } from "react";
import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import ResultPage from "./view/resultPage.jsx";
import TestPage from "./view/testPage.jsx";
import LoginPage from "./view/loginPage.jsx";
import RegisterPage from "./view/registerPage.jsx";
import MainPage from "./view/MainPage.jsx";
import NavBar from "./view/NavBar.jsx";
import AdminPage from "./view/AdminPage.jsx";
import AddCours from "./view/AddCours.jsx";
import AddLessons from "./view/AddLessons.jsx";
import OneCourse from "./view/OneCourse.jsx";
import AllLessons from "./view/AlllLessons.jsx";
import LesPage from "./view/LesPage.jsx";
import KinestetykAdd from "./view/KinestetykAdd.jsx";
import WzrokowiecAdd from "./view/WzrokowiecAdd.jsx";
import SluchowiecAdd from "./view/SluchowiecAdd.jsx";
import About from "./view/About.jsx";
import DesLesson from "./view/DesLesson.jsx";
import ShowLessontoUser from "./view/ShowLessontoUser.jsx";
import EgzaminPage from "./view/EgzaminPage.jsx";
import TestAfterLesson from "./view/TestAfterLesson.jsx";


function Lay() {
    const location = useLocation();
    const hide = ["/", "/registerPage", "/testPage", "/resultPage"];
    const navHide = hide.includes(location.pathname);

    return (
        <div>
            {!navHide && <NavBar />}
            <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route path="/testPage" element={<TestPage />}  />
                <Route path="/resultPage" element={<ResultPage />} />
                <Route path="/MainPage" element={<MainPage />} />
                <Route path="/registerPage" element={<RegisterPage />} />
                <Route path="/AdminPage" element={<AdminPage />} />
                <Route path="/AddCours" element={<AddCours />} />
                <Route path="/AddLessons" element={<AddLessons />} />
                <Route path="/OneCourse" element={<OneCourse />} />
                <Route path="/AllLessons" element={<AllLessons />} />
                <Route path="/LesPage" element={<LesPage />} />
                <Route path={"/WzrokowiecAdd"} element={<WzrokowiecAdd />} />
                <Route path={"/KinestetykAdd"} element={<KinestetykAdd/>} />
                <Route path={"/SluchowiecAdd"} element={<SluchowiecAdd/>} />
                <Route path={"/About"} element={<About />} />
                <Route path="/DesLesson" element={<DesLesson />} />
                <Route path={"/ShowLessontoUser"} element={<ShowLessontoUser/>} />
                <Route path={'/EgzaminPage'} element={<EgzaminPage />} />
                <Route path={'/TestAfterLesson'} element={<TestAfterLesson />} />
            </Routes>
        </div>
    );
}

export default function App() {
    return (
        <div>
            <Router>
                <Lay />
            </Router>
        </div>
    )
}

