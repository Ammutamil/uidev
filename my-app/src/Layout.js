import React, { useState, useEffect, Link } from 'react';
import './Layout.css';
import axios from 'axios';
const Layout = () => {
    const [data, setData] = useState();
    const mockData = [{ "id": 1, "product": { "id": "abc-1", "name": "bat", "description": "This is bat", "rating": "1", "ratingName": "1", "comments": "This is bat" } },
    { "id": 2, "product": { "id": "abc-2", "name": "ball", "description": "This is ball", "rating": "1", "ratingName": "5", "comments": "This is ball" } }
    ]
    let url = '';
    useEffect(() => {
        if (url) {
            axios.get('').then((res) => {
                setData(res);
            })
        }
        else {
            setData(mockData);
        }
    }, [])
    return (
        <>
            <header>Home Page</header>
            <nav><span className ='navLink'>
                <span className='nav'>Home</span>
                <span className='nav'> about us</span>
                <span className='nav'> Contact</span>
                </span></nav>
            <div className ='ccontainer'>
                {mockData.map((item) => {
                    return (
                        <>
                        <div className='flexContainer'>
                            <div className='box div1'>{item.id}</div>
                            <div className='box div2'>{item.product.id}</div>
                            <div className='box div3'>{item.product.name}</div>
                            <div className='box div4'>{item.product.description}</div>
                            <div className='box div5'>{item.product.rating}</div>
                            <div className='box div6'>{item.product.ratingName}</div>
                            <div className='box div7'>{item.product.comments}</div>
                            </div>
                        </>
                    )
                })}

            </div>
        </>
    )


}
export default Layout; 