document.querySelector('form').addEventListener('submit',(event)=>{
    event.preventDefault();
    let  name=document.getElementById('name').value.trim()
    let  email=document.getElementById('email').value.trim()
    let  password=document.getElementById('password').value.trim()
    let  confirmPass=document.getElementById('confirmPassword').value.trim()
    let Err_name=document.getElementById('name-err');
    let Err_email=document.getElementById('email-err');
    let Err_pass=document.getElementById('password-err');
    let Err_cPass=document.getElementById('cPassword-err')
    
    //regex patterns//

    const namePattern=/^[A-Za-z\s]+$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordPattern = /^.{8,}$/;
    

    //------------------------
    
    Err_name.innerText="";
    Err_email.innerText="";
    Err_pass.innerText=""; Err_cPass.innerText=""
    Err_cPass.innerText=""
    let Err_flag=true;
    
    if(!namePattern.test(name)){
        Err_name.innerText="Enter your name";
        Err_flag=false;
    }
    if(!emailPattern.test(email)){
        Err_email.innerText="Enter your Email properly";
        Err_flag=false;
    }
if (password === "") {
    Err_pass.innerText = "Enter your password";
    Err_flag = false;
} else if (!passwordPattern.test(password)) {
    Err_pass.innerText = "Minimum Length (e.g., 8 characters)";
    Err_flag = false;
}

// confirm password check
if (confirmPass === "") {
    Err_cPass.innerText = "Enter confirm password";
    Err_flag = false;
} else if (password !== confirmPass) {
    Err_cPass.innerText = "Confirm password must be same as password";
    Err_flag = false;
}

        if(confirmPass!==""&&password===confirmPass){
            Err_cPass.innerText=""
         
        }
        
        
        if(Err_flag){

            fetch("http://localhost:3000/userSignup",{body:JSON.stringify({name, email, password}),
            method:"POST",
            headers:{"Content-Type":"application/json"}
            }).then((res)=>res.json())
            .then((data)=>{
                if(data.success){
                    alert(data.message);
                    window.location.href="/login"
                }else{
                    alert(data.message);
                    window.location.href="/userSignup"
                    
                }
            })
            

                Err_cPass.innerText=""
                console.log('clinte side validation successfully...')  
                let  msg=document.getElementById('backendMsg').value
                if(msg!==""){
                    alert(msg)
                }
            }
            
            
        })
        
        
  