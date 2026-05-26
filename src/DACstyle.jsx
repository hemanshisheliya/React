import React, { useState } from 'react'

function DACstyle() {
    const [cardStyle,setCardStyle]=useState({border:'1px solid #cccccc3b', width:'200px', boxShadow:'1px 2px 3px 0px #cccccc57',margin:'10px'})

    const [textColor,setTextColor]=useState('black')

    const updateTheme=(bgColor,textColor)=>{
        // console.log(bgColor,textColor);
        setCardStyle({...cardStyle,backgroundColor:bgColor})
        setTextColor(textColor)
    }

    const [grid, setGrid]=useState(true)
     
  return (
    <>
      <h1 style={{color:'red'}}>Dynamic and Conditional Inline Style</h1> 
      <button onClick={()=>updateTheme('gray','white')}>Gray Theme</button>
      <button onClick={()=>updateTheme('white','black')}>Default Theme</button>
      <button onClick={()=>setGrid(!grid)}>Grid button</button>
      <div style={{display:grid?'flex':'block', flexWrap:'wrap'}}>
        <div style={cardStyle}>
            <img src="FinTrack.png" alt="FinTrack" style={{width:'200px'}}/>
       
            <div style={{padding:'5px',color:textColor}}>
                <h4>Sheliya Hemanshi</h4>
                <p>Fronted developer</p>
            </div>    
        </div>

        <div style={cardStyle}>
            <img src="FinTrack.png" alt="FinTrack" style={{width:'200px'}}/>
       
            <div style={{padding:'5px',color:textColor}}>
                <h4>Sheliya Hemanshi</h4>
                <p>Fronted developer</p>
            </div>    
        </div>
        <div style={cardStyle}>
            <img src="FinTrack.png" alt="FinTrack" style={{width:'200px'}}/>
       
            <div style={{padding:'5px',color:textColor}}>
                <h4>Sheliya Hemanshi</h4>
                <p>Fronted developer</p>
            </div>    
        </div>

        <div style={cardStyle}>
            <img src="FinTrack.png" alt="FinTrack" style={{width:'200px'}}/>
       
            <div style={{padding:'5px',color:textColor}}>
                <h4>Sheliya Hemanshi</h4>
                <p>Fronted developer</p>
            </div>    
        </div>

        <div style={cardStyle}>
            <img src="FinTrack.png" alt="FinTrack" style={{width:'200px'}}/>
       
            <div style={{padding:'5px',color:textColor}}>
                <h4>Sheliya Hemanshi</h4>
                <p>Fronted developer</p>
            </div>    
        </div>

        <div style={cardStyle}>
            <img src="FinTrack.png" alt="FinTrack" style={{width:'200px'}}/>
       
            <div style={{padding:'5px',color:textColor}}>
                <h4>Sheliya Hemanshi</h4>
                <p>Fronted developer</p>
            </div>    
        </div>

        <div style={cardStyle}>
            <img src="FinTrack.png" alt="FinTrack" style={{width:'200px'}}/>
       
            <div style={{padding:'5px',color:textColor}}>
                <h4>Sheliya Hemanshi</h4>
                <p>Fronted developer</p>
            </div>    
        </div>

        <div style={cardStyle}>
            <img src="FinTrack.png" alt="FinTrack" style={{width:'200px'}}/>
       
            <div style={{padding:'5px',color:textColor}}>
                <h4>Sheliya Hemanshi</h4>
                <p>Fronted developer</p>
            </div>    
        </div>

    </div> 
    </>
  )
}

export default DACstyle
