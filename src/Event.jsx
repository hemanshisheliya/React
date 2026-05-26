function Event() {
    const fruit=(name)=>{
        alert(name)
    }
  return (
    <div>
      <button onClick={()=>fruit("Apple")}>Apple</button>
      <br/>
      <br/>  
      <button onClick={()=>fruit("Banana")}>Banana</button>
    </div>
  )
}

export default Event
