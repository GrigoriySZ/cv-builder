import { createContext, useContext, useEffect, useReducer,  } from "react";

const CVContext = createContext();

const loadFormStorage = () => {
    try {
        const savedDate = localStorage.getItem('cv_data');
        if (savedDate) return JSON.parse(savedDate);
    } catch (e) {
        console.error('Ошибка чтения localStorage', e);
    }

    return {
        personalInfo: {fullName: '', email: '', phone: '', position: '', about: ''}, 
        experience: [{id: 1, company: '', role: '', years: '', description: ''}],
        education: [{id: 1, institution: '', degree: '', years: ''}],
        skills: '',
        theme: 'classic'
    };
};

const initialState = loadFormStorage();

function CVReducer(state, action) {
    switch (action.type) {
        // PERSONAL INFO
        case 'UPDATE_PERSONAL':
            return {
                ...state,
                personalInfo: {
                    ...state.personalInfo,
                    [action.payload.key]: action.payload.value,
                }
            };
        
        // EXPERIENCE ACTIONS
        case 'ADD_EXPERIENCE': 
            return {
                ...state,
                experience: [
                    ...state.experience,
                    {
                        id: Date.now(), 
                        company: '', 
                        role: '', 
                        years: '',
                        description: ''
                    }
                ]
            };

        case 'UPDATE_EXPERIENCE': 
            return {
                ...state,
                experience: state.experience.map((exp) => exp.id === action.payload.id
                    ? {...exp, [action.payload.field]: action.payload.value}
                    : exp
                )
            };
        
        case 'REMOVE_EXPERIENCE': 
            return {
                ...state, 
                experience: state.experience.filter((exp) => exp.id !== action.payload)
            };
        
        // EDUCATION ACTIONS
        case 'ADD_EDUCATION': 
            return {
                ...state,
                education: [
                    ...state.education,
                    {
                        id: Date.now(), 
                        institution: '', 
                        degree: '', 
                        years: ''
                    }
                ]
            };

        case 'UPDATE_EDUCATION': 
            return {
                ...state,
                education: state.education.map((edu) => edu.id === action.payload.id
                    ? {...edu, [action.payload.field]: action.payload.value}
                    : edu
                )
            };
        
        case 'REMOVE_EDUCATION': 
            return {
                ...state, 
                education: state.education.filter((edu) => edu.id !== action.payload)
            };
        
        // SKILLS
        case 'UPDATE_SKILLS': 
            return {
                ...state, 
                skills: action.payload
            };
        
        // THEME
        case 'SET_THEME': 
            return {
                ...state, 
                theme: action.payload
            };
        
        default: 
            return state;
    };
};

export function CVProvider( { children } ) {
    const [state, dispatch] = useReducer(CVReducer, initialState);

    useEffect(() => {
        localStorage.setItem('cv_data', JSON.stringify(state));
    }, [state])

    return (
        <CVContext.Provider value={{state, dispatch}}>
            { children }
        </CVContext.Provider>
    );
};

export function useCV(){
    const context = useContext(CVContext);
    if (!context) {
        throw new Error('useCV должен использоваться внутри CVProvider');
    };
    return context;
};