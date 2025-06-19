import React, {useContext} from 'react';
import {ThemeContext} from './Theme'
const Toggle = () => {
    const {theme,setTheme} = useContext(ThemeContext);
    const handleClick = () => {
        if(theme == 'light')
{setTheme('dark');}
        else{
            setTheme('light');
        }
    }
    console.log('theme',theme)
return(
    <>
    <div>Toggle</div>
    <button onClick={handleClick}>Click To Toggle</button>
    <div>{theme}</div>
    </>
)
}
export default Toggle;