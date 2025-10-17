

document.querySelector('form').addEventListener('submit',(evnt)=>{
    evnt.preventDefault();
    let email=document.getElementById('email').value.trim();
    let password=document.getElementById('password').value.trim();
    
    let Err_email=document.getElementById('email-err');
    let Err_pass=document.getElementById('password-err')
    
    Err_email.innerText = "";
Err_pass.innerText = "";

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordPattern = /^.{8,}$/;
    let Err_flag=true
    if(!emailPattern.test(email)){
        Err_email.innerText="Enter your Email"
        Err_flag=false;
    }
    if(!passwordPattern.test(password)){
        if(password===""){
        Err_pass.innerText="Enter your password"
        Err_flag=false;
        }else if(password!==""&&!passwordPattern.test(password)){
            Err_pass.innerText="Minimum Length (e.g., 8 characters)"
            Err_flag=false
        }
    }
    
    if(Err_flag){
        
        fetch("http://localhost:3000/login",{body:JSON.stringify({email, password}),
        headers:{"Content-Type":"application/json"},
        method:"POST"
    }).then((res)=>res.json())
    .then((data)=>{
        if(data.success){
            alert(data.message)
            window.location.href="/"
        }else{
            alert(data.message)
        }
    }).catch((err)=>{
        if(err){
            alert(err.message)
            window.location.href="/login"
        }
    })
             
        let  msg=document.getElementById('backendMsg').value
                if(msg!==""){
                    alert(msg)
                }
            
        }
        
        
    })
    
