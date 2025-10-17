
document.querySelector('form').addEventListener('submit',(evnt)=>{
    evnt.preventDefault();
    let email=document.getElementById('email').value.trim();
    let password=document.getElementById('password').value.trim();
    
    let Err_email=document.getElementById('email-err');
    let Err_pass=document.getElementById('password-err')

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordPattern = /^.{8,}$/;
     Err_email.innerText=""
     Err_pass.innerText=""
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
        fetch("http://localhost:3000/admin/login",{body:JSON.stringify({email,password}),
        method:"POST",
        headers:{"Content-Type":"application/json"}})
        .then((res)=>res.json())
        .then((data)=>{
            
            if(data.success){
                alert(data.message)
                window.location.href="/admin/userManage"
            }else{
                if(data.field){
                    Err_pass.innerText=data.message;
                }else{
                    Err_email.innerText=data.message
                }
            }
            
        })
       
       
    }

    

})