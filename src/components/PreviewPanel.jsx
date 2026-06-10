import React from "react";
import { useCV } from "../context/CVContext";

function PreviewPanel() {
    const {state, dispatch} = useCV();

    const handleSetTheme = () => {
        dispatch({
            type: 'SET_THEME',
            payload: {
                theme: 'classic' ? 'modern' : 'classic'
            }
        });
    };

    return (
        <div>
            <h2>Резюме</h2>
            {/* ЛИЧНАЯ ИНФОРМАЦИЯ */}
            <section className="preview-section">
                <h3>Личная информация</h3>
                {/* ИМЯ */}
                <div className="preview-group">
                    ФИО: 
                    <span className="preview-result">
                        {state.personalInfo.fullname.trim() !== '' ? 
                            state.personalInfo.fullname :
                            "Имя не указано"
                        }
                    </span>
                </div>
                {/* ПОЧТА */}
                <div className="preview-group">
                    Электронная почта: 
                    <span className="preview-result">
                        {state.personalInfo.email}
                    </span>
                </div>
                {/* ТЕЛЕФОН */}
                <div className="preview-group">
                    Номер телефона: 
                    <span className="preview-result">
                        {state.personalInfo.phone}
                    </span>
                </div>
                {/* ДОЛЖНОСТЬ */}
                <div className="preview-group">
                    Должность: 
                    <span className="preview-result">
                        {state.personalInfo.phone}
                    </span>
                </div>
                {/* О СЕБЕ */}
                <div className="preview-group">
                    О себе: 
                    <span className="preview-result">
                        {state.personalInfo.about}
                    </span>
                </div>
            </section>

            {/* ОПЫТ РАБОТЫ */}
            <section className="preview-section">
                <h3>Опыт работы</h3>
                <ol className="preview-list">
                    {state.experience.map((exp) => (
                        <li className="list-item" key={exp.id}>
                            {/* КОМПАНИЯ */}
                            <div className="preview-group">
                                Компания: 
                                <span className="preview-result">
                                    {exp.company}
                                </span>
                            </div>
                            {/* ДОЛЖНОСТЬ */}
                            <div className="preview-group">
                                Должность: 
                                <span className="preview-result">
                                    {exp.role}
                                </span>
                            </div>
                            {/* ПЕРИОД РАБОТЫ */}
                            <div className="preview-group">
                                Период работы: 
                                <span className="preview-result">
                                    {exp.years}
                                </span>
                            </div>
                            {/* ОБЯЗАННОСТИ */}
                            <div className="preview-group">
                                Ваши обязанность: 
                                <span className="preview-result">
                                    {exp.description}
                                </span>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            {/* ОБРАЗОВАНИЕ */}
            <section className="preview-section">
                <h3>Образование</h3>
                <ol className="preview-list">
                    {state.education.map((edu) => (
                        <li className="list-item" key={edu.id}>
                            {/* УЧЕБНОЕ ЗАВЕДЕНИЕ */}
                            <div className="preview-group">
                                Учебное заведение: 
                                <span className="preview-result">
                                    {edu.institution}
                                </span>
                            </div>
                            {/* СТЕПЕНЬ И СПЕЦИАЛЬНОСТЬ */}
                            <div className="preview-group">
                                Степень и специальность: 
                                <span className="preview-result">
                                    {edu.degree}
                                </span>
                            </div>
                            {/* ПЕРИОД ОБУЧЕНИЯ */}
                            <div className="preview-group">
                                Период обучения: 
                                <span className="preview-result">
                                    {edu.years}
                                </span>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

        </div>
    );
};

export default PreviewPanel;