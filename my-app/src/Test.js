import React, {useState, useEffect} from 'react';
import axios from 'axios';
const Test = () => {

    const [result, setResult] = useState();

    useEffect(()=>{
        axios.get('https://fake-json-api.mock.beeceptor.com/users').then((res)=>{
            // maskEmail();
            setResult(res.data);

        })
    },[]);

    const maskEmail = (mail) =>{
        const part1 = mail.split('@');
        console.log(part1);
        const name = part1[0];
        const nameLength = name.length - 2;
        console.log('name',name);
        const hide = '*'.repeat(nameLength);
        const hiddenEmail = `${name[0]}${hide}${name[name.length-1]}@${part1[1]}`;
        console.log('hiddenEmail',hiddenEmail)

        return hiddenEmail ;
    }
console.log('result',result);
    return(
        <>
        <div>Fetching data from API</div>
        <div>{
            result && result.map((res) => {
            return    (
            <><li>{res.id}</li>
            <li>{res.name}</li>
            <li>{maskEmail(res.email)}</li>
            </>)
            })
        }
        </div>
        </>
    )

}

export default Test;