import React, {createContext, useState} from 'react';
import Toggle from './Toggle';

export const ThemeContext = createContext();
const Theme =  ()=>{
    const [theme, setTheme] = useState('light');
    return(
        <>
        
        <ThemeContext.Provider value ={{theme, setTheme}}>
        <div> Home</div>
<Toggle></Toggle>
        </ThemeContext.Provider>
        </>
    )
}
export default Theme;