const displayMsg=(msg,id,colorname)=>{
    document.getElementById(id).innerHTML=msg
    document.getElementById(id).style.color=colorname
}

const firstName =()=>{
    const firstName = document.getElementById('fname').value
    if(firstName==""){
        displayMsg('First Name is mandatory','fnamemsg','red')
        return false
    }
    else if(!firstName.match(/^([a-zA-Z])+$/)){
        displayMsg('First Name should be in alphabets','fnamemsg','red')
    }
    else if(firstName.length<3){
        displayMsg('First Name must be more than two characters','fnamemsg','red')
        return false
    }
    else{
        displayMsg('Valid First name','fnamemsg','green')
        return true
    }
}

const lastName =()=>{
    const lastName = document.getElementById('lname').value
    if(lastName==""){
        displayMsg('Last Name is mandatory','lnamemsg','red')
        return false
    }
    else if(!lastName.match(/^([a-zA-Z])+$/)){
        displayMsg('Last Name should be in alphabets','lnamemsg','red')
    }else if (lastName.length<3){
        displayMsg('Last Name must be more tha 3s characters','lnamemsg','red')
        return false
    }
    else {
        displayMsg('Valid Last name','lnamemsg','green')
    }
}


const emailInput =()=>{
    const email = document.getElementById('email').value
    if(email==""){
        displayMsg('Email is mandatory','emailmsg','red')
        return false
    }
    else if(!email.match(/^([a-z0-9])[a-z0-9\-\_\#]+\@+([a-z])+\.+([a-z])+$/)){
        displayMsg("Email is not in format",'emailmsg','red')
        return false
    }
    
    else{
        displayMsg("Valid Email","emailmsg",'green')
        return true
    }
}
const pwdInput=()=>{
    const pwd = document.getElementById('pwd').value
    if(pwd==""){
        displayMsg("Password cannot be empty", 'pwdmsg', 'red')
        return false
    }
    else if(!pwd.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[#@?$]).{8,50}$/)){
        displayMsg('weak password and password must be 8 character and should include uppercase.lowercase,number and special character','pwdmsg','red')
        return false
        
    }
    else{
        displayMsg("Strong Password", 'pwdmsg','green')
        return true
    }
}
const pswdInput=()=>{
    const pwd = document.getElementById('pwd').value
    const pswd = document.getElementById('pswd').value
    if(pswd==""){
        displayMsg("Please Confirm Your Password",'pswdmsg','red')
        return false
    }
    else if(pswd!==pwd){
        displayMsg("Password doesn't match",'pswdmsg','red')
        return false
    }
    else{
        displayMsg('Password Created Successfuully','pswdmsg','green')
        return true
    }
}
const validform=()=>{
    if(firstName()&&lastName()&&emailInput()&&pwdInput()&&pswdInput()){
        return true
    }
    else{
        return false
    }
}
