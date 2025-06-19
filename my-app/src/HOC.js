
import React from '.react';

const app = () =>{
    return(
        <HOC inputComp ={inputComp}></HOC>
    )
}

export const inputComp =(props) =>{
return<><div>{props}</div></>

}

const HOC = (inputComp) =>{

    console.log('Performing addintion');
return(
    <>
    <inputComp values={a}
    ></inputComp>
    <div>HOC component</div>
</>
)
   


}

export default HOC;