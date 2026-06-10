import React from "react";

function ExperienceInput({ experience, dispatch }) {

    // experience: [{id: 1, company: '', role: '', years: '', description: ''}]

    const handleExpChange = (field, value) => {
        dispatch({
            type: 'UPDATE_EXPERIENCE',
            payload: {
                id: experience.id,
                field,
                value
            }
        });
    };

    return (
        <div className="exp-item">

            <div className="form-group">
                <label>Компания</label>
                <input
                    type='text'
                    placeholder='Очень большая компания' 
                    value={experience.company}
                    onChange={(e) => handleExpChange('company', e.target.value)}
                />
            </div>
            <div className="form-group">
                <label>Должность</label>
                <input
                    type='text'
                    placeholder="Главный специалист"
                    value={experience.role}
                    onChange={(e) => handleExpChange('role', e.target.value)}
                />
            </div>
            <div className="form-group">
                <label>Время работы</label>
                <input
                    type='text'
                    placeholder="2020-2024"
                    value={experience.years}
                    onChange={(e) => handleExpChange('years', e.target.value)}
                />
            </div>
            <div className="form-group">
                <label>Ваши обязанность</label>
                <textarea
                    type='text'
                    placeholder="Опишите область вашей ответственности для вашей должности"
                    value={experience.description}
                    onChange={(e) => handleExpChange('description', e.target.value)}
                    rows={3}
                ></textarea>
            </div>
            <button
                className="remove-btn"
                onClick={() => dispatch({type: 'REMOVE_EXPERIENCE', payload: experience.id})}
            >
                &times; Удалить запись
            </button>
        </div>
    );
};

export default ExperienceInput;