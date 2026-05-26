import React, { useState } from 'react'
import './App.css'
import { todoStore } from './state/todoStore'

function App() {

  const [todo, setTodo]=useState("")

  // const addTodo = todoStore((state) => state.addTodo)
  // const todos = todoStore((state) => state.todos)
  const todoState = todoStore()

  const randomId =():number => {
    const min = 1000;
    const max = 9999;
    return Math.round(Math.random() * (max-min) +1) + min;
  }

  const handleTodo=(event:React.FormEvent)=>{
      event.preventDefault()
      if(todo.length>0){
        todoState.addTodo({
        id:randomId(),
        todo:todo,
        isDone:false
      })
      setTodo('')
      }   
  }

  return (
    <>
      <div className='h-screen w-screen flex     justify-center items-center '>
          <div className='w-[600px] p-3 rounded-md shadow-lg bg-[#242424]'>
              <h1 className='font-bold text-3xl'>Todo</h1>
              <p>Add your daily task</p>

              <form onSubmit={handleTodo}>
                <div className='mt-5'>
                  <input type="text" 
                    className='w-full h-10 p-2 rounded-lg bg-[#282828] border-red-400 border outline-red-400 ' placeholder='Enter your to-do' 
                    onChange={(e)=>setTodo(e.target.value)} 
                    value={todo}
                   />
                </div>
              </form>
              <div className='mt-5'>
                  {
                    todoState.todos.length>0 && todoState.todos.map((item)=> 
                    <div key={item.id} className='w-full rounded-lg border border-green-300 mb-2 flex justify-between items-center p-2 '>
                        <h2 className={`${item.isDone? "line-through":""}`}>{item.todo}</h2>
                        <div>
                          <input type="checkbox" 
                          onChange={(e)=>todoState.toggleTodo(item.id, e.target.checked)} checked={item.isDone}/>
                        </div>
                    </div>
                  )}
              </div>
          </div>  
      </div>
    </>
  )
}

export default App
