import React from "react";

function EducationInput({ education, dispatch }) {

    // education: [{id: 1, institution: '', degree: '', years: ''}]

    const handleEduChange = (field, value) => {
        dispatch({
            type: 'UPDATE_EDUCATION',
            payload: {
                id: education.id,
                field,
                value
            }
        });
    };

    return (
        <div className="edu-item">
            
            <div className="form-group">
                <label>Учебное заведение</label>
                <input
                    type='text'
                    placeholder="Московский государственный университет (МГУ)"
                    value={education.institution}
                    onChange={(e) => handleEduChange('institution', e.target.value)}
                />
            </div>
            <div className="form-group">
                <label>Степерь и специальность</label>
                <input
                    type='text'
                    placeholder="Бакалавр. Строительство"
                    value={education.degree}
                    onChange={(e) => handleEduChange('degree', e.target.value)}
                />
            </div>
            <div className="form-group">
                <label>Период обучения</label>
                <input
                    type='text'
                    placeholder="2020-2024"
                    value={education.years}
                    onChange={(e) => handleEduChange('years', e.target.value)}
                />
            </div>
            <button
                className="remove-btn"
                onClick={() => dispatch({type: 'REMOVE_EDUCATION', payload: education.id})}
            >
        &times; Удалить запись
            </button>
        </div>
    );
}

export default EducationInput;