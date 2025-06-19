import React, { useState, useEffect } from 'react';
import './ToDo.css';
const ToDo = () => {
    const [item, setItem] = useState('');
    const [listItem, setListItem] = useState([]);
    let max = 50;
    const handleOnChange = (event) => {
        setItem(event.target.value);
    }

    const handleSubmit = () => {
        if (item) {
            const itemID = Math.floor(Math.random() * max);
            setListItem([...listItem, { itemID: itemID, itemname: item, completed: true }]);
            setItem('');
        }
    }
    useEffect(() => {

    }, [listItem])
    console.log(listItem)
    const handleDelete = (id) => {

        const list = listItem;
        const updateListItem = list.filter((val) => {
            return (val.itemID !== id);
        })
        setListItem(updateListItem);

    }
    return (
        <>
            <h1 className='header'>TODO APP</h1>
            <input label='Add item here' placeholder='Add item here' className='input-data' onChange={handleOnChange}></input>
            <div>

                <button onClick={handleSubmit}>Add</button></div>
            <div>{listItem.map((data) => {
                return <div>{data.itemname}<span><button onClick={() => handleDelete(data.itemID)}>delete</button>
                    <button>Complete</button>
                </span>
                </div>
                // return<li>{data.itemname}</li>

            })}</div>
        </>

    )
}

export default ToDo;