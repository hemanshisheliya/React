function User(){
    const name="Sheliya";
    let x=10;
    let y=20;
    const userObj={
        name:"Sheliya",
        email:"sheliya@gamil.com",
        age:21
    }
    const userArray=['sheliya','hemanshi','shelu']
    let path="https://tse2.mm.bing.net/th/id/OIP.7cRYFyLoDEDh4sRtM73vvwHaDg?rs=1&pid=ImgDetMain&o=7&rm=3"


    function fruit(){
        return "Apple" 
    }

    function sum(a,b){
        return a+b
    }

    function opration(a,b,op){
        if(op=="+"){
            return a+b
        }else if(op=="-"){
            return a-b
        }else if(op=="*"){
            return a*b
        }else if(op=="/"){
            return a/b
        }else{
            return "Opration is not correct or defined"
        }
    }
 

  return <>
        <h1>{name}</h1>  
        <div>{name?name:"user not found"}</div>
        {x+y}
        <div> {fruit()}</div>
        <div>{sum(70,20)}</div>
        <div>{opration(12,4,"*")}</div>
        <div>{userObj.email}</div>
        <div>{userArray[1]}</div>
        <div><input type="text" value={name} /></div>
        <hr/>
        <div>
        {/* <img src="https://tse2.mm.bing.net/th/id/OIP.7cRYFyLoDEDh4sRtM73vvwHaDg?rs=1&pid=ImgDetMain&o=7&rm=3" alt="photo" /> */}
        <img src={path} alt="path" />
        </div>
        <ul>
            <li>Invent new traffic lights</li>
            <li>Rehearse a movie scene</li>
            <li>Improve the spectrum technology</li>
        </ul>

        <button onClick={callFun}>Click me!</button>
    </>
}

function callFun(){
    alert("function called")
}

export default User;