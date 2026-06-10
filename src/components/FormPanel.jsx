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

    return (
        <div>
            <h2>Заполните данные</h2>
            <section className="form-section">
                <h3>Личная информация</h3>
                {/*  personalInfo: {fullName: '', email: '', phone: '', position: ''},  */}
                <div className="form-group">
                    
                    <label>ФИО</label>
                    <input
                        type='text'
                        placeholder="Иванов Иван Иванович"
                        value={state.personalInfo.fullName}
                        onChange={(e) => handlePersonalChange('fullName', e.target.value)}
                    />
                </div>
                <div className="form-group">
                    
                    <label>Электронная почта</label>
                    <input
                        type='email'
                        placeholder="my-email@example.com"
                        value={state.personalInfo.email}
                        onChange={(e) => handlePersonalChange('email', e.target.value)}
                    />
                </div>
                <div className="form-group">
                    
                    <label>Номер телефона</label>
                    <input
                        type='tel'
                        placeholder="+7 (000) 000-00-00"
                        value={state.personalInfo.phone}
                        onChange={(e) => handlePersonalChange('phone', e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label>Должность</label>
                    <input
                        type='text'
                        placeholder="Разработчик"
                        value={state.personalInfo.phone}
                        onChange={(e) => handlePersonalChange('phone', e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label>О себе</label>
                    <textarea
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
        </div>
    );
};

export default FormPanel;