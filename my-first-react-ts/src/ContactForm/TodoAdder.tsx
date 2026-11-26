import { useState, type JSX } from "react";
interface Todo{
    id:number,
    text:string
}
function TodoAdder():JSX.Element{
    const[add, setAdd]=useState<string>('')
    
    const addList=(e:React.MouseEvent<HTMLButtonElement>):void=>
    {(e.currentTarget.textContent)}
    const [list, setList]=useState<Todo>({
        id:'',
        text:''
    })
    const handleChange=(e:React.ChangeEvent<HTMLInputElement>):
    void=>{setList({...list,[e.target.name]:e.target.value})

    }
 





return(
    <li>
        <input type="add" value={add} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>
        setAdd(e.target.value)}/>
    <ol name="id" value={list.id} onChange={handleChange}/>
    <ol name="text" value={list.text} onChange={handleChange}/>
   
   <button onClick={addList}>enter</button>
   </li>
     
    )
}
    export default TodoAdder


