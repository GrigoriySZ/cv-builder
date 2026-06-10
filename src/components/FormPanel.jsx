import React from "react";
import { useCV } from "../context/CVContext";
import ExperienceInput from "./ExperienceInput";
import EducationInput from "./EducationInput";


function FormPanel() {
    const {state, dispatch} = useCV();

    const handlePersonalChange = (key, value) => {
        dispatch({
            type: 'UPDATE_PERSONAL',
            payload: { key, value }
        });
    }

    const handleSkillsChange = (value) => {
        dispatch({
            type: 'UPDATE_SKILLS',
            payload: value
        })
    }

    return (
        <div>
            <h2>Заполните данные</h2>
            <section className="form-section">
                <h3>Личная информация</h3>
                <div className="form-group">
                    <label htmlFor="fullname-input">ФИО</label>
                    <input
                        id='fullname-input'
                        type='text'
                        placeholder="Иванов Иван Иванович"
                        value={state.personalInfo.fullName}
                        onChange={(e) => handlePersonalChange('fullName', e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email-input">Электронная почта</label>
                    <input
                        id="email-input"
                        type='email'
                        placeholder="my-email@example.com"
                        value={state.personalInfo.email}
                        onChange={(e) => handlePersonalChange('email', e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="phone-input">Номер телефона</label>
                    <input
                        id='phone-input'
                        type='tel'
                        placeholder="+7 (000) 000-00-00"
                        value={state.personalInfo.phone}
                        onChange={(e) => handlePersonalChange('phone', e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="role-input">Должность</label>
                    <input
                        id="role-input"
                        type='text'
                        placeholder="Разработчик"
                        value={state.personalInfo.role}
                        onChange={(e) => handlePersonalChange('phone', e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="about-input">О себе</label>
                    <textarea
                        id="about-input"
                        placeholder="Пара слов о себе..."
                        value={state.personalInfo.about}
                        onChange={(e) => handlePersonalChange('about', e.target.value)}
                        rows={5}
                    ></textarea>
                </div>
            </section>

            {/* ОПЫТ РАБОТЫ */}
            <section>
                <h3>Опыт работы</h3>
                {state.experience.map((exp) => (
                    <ExperienceInput 
                        key={exp.id}
                        experience={exp}
                        dispatch={dispatch}
                    />
                ))}
            </section>
            <button 
                className="add-btn"
                onClick={() => dispatch({type: 'ADD_EXPERIENCE'})}    
            >
                + Добавить место работы
            </button>

            {/* ОБРАЗОВАНИЕ */}
            <section>
                <h3>Образование</h3>
                {state.education.map((edu) => (
                    <EducationInput 
                        key={edu.id}
                        education={edu}
                        dispatch={dispatch}
                    />
                ))}
            </section>
            <button 
                className="add-btn"
                onClick={() => dispatch({type: 'ADD_EDUCATION'})}    
            >
                + Добавить образование
            </button>

            {/* НАВЫКИ */}
            <section>
                <h3>Навыки</h3>
                <label htmlFor="skills-input"></label>
                    <textarea
                        placeholder='Перечислите ваши навыки и технологии через ","...'
                        value={state.skills}
                        onChange={(e) => handleSkillsChange(e.target.value)}
                        rows={4}
                    ></textarea>
            </section>
        </div>
    );
};

export default FormPanel;