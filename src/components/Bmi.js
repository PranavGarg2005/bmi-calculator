import React, { useState } from 'react'
import './Bmi.css'

const Bmi = () => {
    const [weight,setweight] = useState('');
    const [height,setheight] = useState('');
    const [bmi , setbmi] = useState('');
    const [message,setmessage] = useState('');
    let handleresult=()=>{
        if(weight===0 || height===0){
            alert("Please enter a valid weight and height");
        }
        else{
            let bmi = (weight/((height*height)/10000)).toFixed(1);
            setbmi(bmi);
            if(bmi<18.5){
                setmessage("You are underweight");
            }
            else if(bmi>=18.5 && bmi<24.9){
                setmessage("You are healthy");
            }
            else if(bmi>=25 && bmi<29.9){
                setmessage("You are overweight");
            }
            else{
                setmessage("You are obese");
            }
        }
    }
    let reset=()=>{
        setheight('');
        setweight('');
        setmessage('');
        setbmi('');
    }
  return (
    <div className='bmi'>
    <h1>BMI CALCULATOR</h1>
    <div className='input'>
        <input type='number' placeholder='Weight (in kgs)' value={weight} onChange={(e)=>{setweight(e.target.value)}}/>
        <input type='number' placeholder='Height (in cm)' value={height} onChange={(e)=>setheight(e.target.value)}/>
        <button onClick={handleresult}>Calculate BMI</button>
        <button onClick={reset}>Reset</button>
    </div>
    <div className='output'></div>
        <h2>Your BMI is :{bmi}</h2>
        <h3>You are :{message}</h3>
    </div>
  )
}

export default Bmi;
