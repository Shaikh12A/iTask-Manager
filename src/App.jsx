import { useState ,useEffect } from 'react'
import Navbar from './components/Navbar'
import {v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")//input text
  const [todos, setTodos] = useState([])//holds all the todos
  const [finished, setfinished] = useState(true)

  useEffect(() => {
    let todoString =localStorage.getItem("todos")
    if(todoString){
     let todos =JSON.parse(localStorage.getItem("todos"))
     setTodos(todos)
    }
  }, [])
  

  const saveToLS=(params) => {
    localStorage.setItem("todos",JSON.stringify(todos))
  }

  const toggleFinished=(e)=>{
     setfinished(!finished)
  }
  
  const handleEdit = (e, id) =>{
   let t= todos.filter(i=>i.id===id)
      setTodo(t[0].todo)
      let newTodos = todos.filter(item=>{
    return item.id != id
   });
   setTodos(newTodos)
   saveToLS()
  }
  const handleDelete = (e , id) =>{
   let newTodos = todos.filter(item=>{
    return item.id != id
   });
   setTodos(newTodos)
   saveToLS()
  }
  const handleAdd = (e , id) =>{
    setTodos([...todos,{id:uuidv4(),todo,isCompleted: false}])
    setTodo("")
    saveToLS()
  }
   const handleChange = (e) =>{
    setTodo(e.target.value)
    
  }
  const handleCheckbox = (e) => {
   let id= e.target.name;
   let index = todos.findIndex(item=>{
    return item.id === id;
   })
   let newTodos = [...todos];
   newTodos[index].isCompleted = !newTodos[index].isCompleted;
   setTodos(newTodos)
   saveToLS()
  }
  

  return (
    <>
      <Navbar />
      <div className="md:container mx-3 md:mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] md:w-1/2">
      <h1 className="font-bold text-center text-3xl">iTask-Manage your To-Do's at one place</h1>
        <div className="addtodo my-5 flex flex-col gap-3">
          <h2 className='text-lg font-bold'>Add a Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className='w-full rounded-full px-5 py-1' />
          <button onClick={handleAdd} disabled={todo.length<=2} className='bg-violet-800 hover:bg-violet-950 disabled:bg-violet-700 p-2 py-1 text-sm font-bold text-white rounded-md '>Save</button>
        </div>
        <input className='my-3' onChange={toggleFinished} type="checkbox" checked={finished} />Show Finished
        <div className="h-[0.26px] bg-slate-600 my-2"></div>
        <div className="text-lg font-bold"><h2>Your Todos</h2></div>
        <div className="todos">
          {todos.length===0 && <div className='m-5'>No Todos to display</div>}
          {todos.map(item=>{  

           return(finished || !item.isCompleted) && <div key={item.id} className="todo flex w-full my-3 justify-between">
             <div className='flex gap-5'>
            <input onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} name={item.id} id="" />
                <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
                </div>
                <div className="buttons flex h-full">
                  <button onClick={(e)=>{handleEdit(e,item.id)}} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'>Edit</button>
                  <button onClick={(e)=>{handleDelete(e,item.id)}} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'>Delete</button>
                </div>
           </div>
           })}
        </div>
      </div>
    </>
  )
}

export default App
