import React from "react";
import { useCV } from "../context/CVContext";

function PreviewPanel() {
    const {state, dispatch} = useCV();

    const previewRef = useRef(null);

    const { personalInfo, experience, education, skills, theme } = state;

    const handleSetTheme = () => {
        dispatch({
            type: 'SET_THEME',
            payload: {
                theme: 'classic' ? 'modern' : 'classic'
            }
        });
    };

    const skillsArray = skills.split(',').map((skill) => 
        skill.trim().filter((skill) => skill.length > 0)
    );

    return (
        <div className="preview-panel">
            {/* THEME CHANGER */}

            {/* ^^^ THEME CHANGER */}

            {/* PREVIEW PANEL */}
            <h2>Резюме</h2>
            {/*  PERSONAL INFO */}
            <section className="preview-section">
                <h3>Личная информация</h3>
                {/* FULLNAME */}
                <div className="preview-result name">
                    {personalInfo.fullname ? 
                        personalInfo.fullname :
                        "Имя не указано"
                    }
                </div>
                
                {/* POSITION */}
                {personalInfo.position && 
                    <div className="preview-group">
                        Должность: 
                        <span className="preview-result">
                            {personalInfo.position}
                        </span>
                    </div>
                }

                {/* CONTACTS */}
                {personalInfo.email || personalInfo.phone && 
                    <div className="preview-group contacts">
                        {personalInfo.email && <p className="preview-row"> 
                            Электронная почта:
                                <span className="preview-result">
                                    {personalInfo.email}
                                </span>
                            </p>
                        }
                        {personalInfo.phone && 
                        <p className="preview-row"> 
                            Номер телефона:
                                <span className="preview-result">
                                    {personalInfo.phone}
                                </span>
                            </p>
                        }    
                    </div>
                }

                {/* ABOUT */}
                {personalInfo.about && 
                    <div className="preview-group">
                        О себе: 
                        <span className="preview-result">
                            {personalInfo.about}
                        </span>
                    </div>
                }
            </section>
            
            {/* EDUCATION */}
            {education.some((el) => el.company || el.role) && (
                <section className="preview-section">
                    <h3>Образование</h3>
                    <ol className="preview-list">
                        {education.map((edu) => (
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
            )}

            {/* EXPERIENCE */}
            {experience.some((el) => el.institution || el.degree) && (
                <section className="preview-section">
                    <h3>Опыт работы</h3>
                    <ol className="preview-list">
                        {experience.map((exp) => (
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
            )}

            {/* SKILLS */}
            {skillsArray.length > 0 && (
                <section className="preview-section">
                    <h3>Навыки</h3>
                    <div>
                        {skillsArray.map((skill, index) => (
                            <div key={index} className="preview-result skill">
                                {skill}
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default PreviewPanel;