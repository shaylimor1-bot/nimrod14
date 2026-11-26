import { useState, type JSX } from "react";
interface ContactFormData{
    name:string
    email:string
    mesage:string
}
function LoginForm():JSX.Element{

    const[text, setText]=useState<ContactFormData>({
        name:"",
        email:"",
        mesage:""
    })
    const handleChange=(e:React.ChangeEvent<HTMLInputElement>):void=>{
        setText({...text,[e.target.name]:e.target.value})
    }


    


    


    const handleSubmit=(e:React.FormEvent<HTMLFormElement>):void=>{
        e.preventDefault()
    
        if(text.name.length<5){
            alert("not length enaf")
            return
        }
        if(!text.email.includes("@")){
            alert("not right")
            return
        }
        if(text.mesage.length<5){
            alert("too short")
            return
        }
    }

return (
    <>
    <form onSubmit={handleSubmit}>
    <input name="name" value={text.name} placeholder="enter name" onChange={handleChange} />
    <input name="email" value={text.email} placeholder="enter email" onChange={handleChange}/>
    <input name="mesage" value={text.mesage} placeholder="enter mesage" onChange={handleChange}/>
    </form>
    <button type="submit" onClick={handleSubmit}>enter</button>
    </>
)
}
export default LoginForm
