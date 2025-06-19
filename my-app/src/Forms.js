//Text input
// dropdown
// radio
// datepicker
//Checkbox
// comment box
//upload file

import React, { useState } from 'react';

const Forms = () => {
    const [name, setName] = useState('');
    const [dropdownvalue, setDropdownValue] = useState('Select from here');
    const [rollNo, setRollNo] = useState('');
    const [radioValue, setRadioValue] = useState('')
    const handleChange = (event) => {
        console.log('event.target.value', event.target.value);
        setName(event.target.value);
    }

    const handleChangedropdown = (event) => {
        console.log('dropdownvalue', dropdownvalue);
        console.log('event.target.value', event.target.value)
        setDropdownValue(event.target.value)
    }
    console.log('name', name)
    console.log('name', radioValue)
    return (
        <>
            <form>
                {/* text */}
                <label>Name</label>
                <input type='text' value={name} onChange={handleChange}></input>
                {/* dropdown */}
                <label>Gender</label>
                <select value={dropdownvalue} onChange={handleChangedropdown}>
                    <option value='Male'>Male</option>
                    <option value='Female'>Female</option>
                    <option value='other'>oher</option></select>
                {/* text */}
                <label>Roll No</label>
                <input type='text' value={rollNo} onChange={(e) => { setRollNo(e.target.value) }}></input>
                {/* radio */}
                <label>Available for Interview</label>
                <input type='radio' value="Yes" name='radiovalue' checked={radioValue === "Yes"} onChange={(e) => { setRadioValue(e.target.value) }} />Yes
                <input type='radio' value="No" name='radiovalue' checked={radioValue === "No"} onChange={(e) => { setRadioValue(e.target.value) }} />No

            </form>
        </>
    )
}
export default Forms;