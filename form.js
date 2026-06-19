var Name = document.getElementById("input1")
var email = document.getElementById("input2")
var password = document.getElementById("input3")
var Cpass = document.getElementById("input4")
var address = document.getElementById("input5")
var contact = document.getElementById("input6")

var submitbtn = document.getElementById("submitbtn")

var check= false


Name.addEventListener("keypress",function(e)
{
    submitbtn.disabled=false
    if(e.keyCode!=13)
    {
         check = false

    }
   if(e.keyCode==13 && check==false)
   {
    check=true
    var res = validator()
    if(res == true)
    {
        Submit()
    }
   }
})
email.addEventListener("keypress",function(e)
{
    submitbtn.disabled=false
    if(e.keyCode==13 && check==false)
    {
      check=true
     var res = validator()
      if(res==true)
      {
          Submit()
      }
    }
})
password.addEventListener("keypress",function(e)
{
    submitbtn.disabled=false
    if(e.keyCode==13 && check==false)
    {
      check=true
       var res = validator()
      if(res==true)
      {
          Submit()
      }
    }
})
Cpass.addEventListener("keypress",function(e)
{
    submitbtn.disabled=false
    if(e.keyCode==13 && check==false)
    {
      check=true
       var res = validator()
      if(res==true)
      {
          Submit()
      }
    }   
})
address.addEventListener("keypress",function(e)
{
    submitbtn.disabled=false
    if(e.keyCode==13 && check==false)
    {
      check=true
       var res = validator()
      if(res==true)
      {
          Submit()
      }
    }
})
contact.addEventListener("keypress",function(e)
{
    submitbtn.disabled=false
    if(e.keyCode==13 && check==false)
    {
      check=true
       var res = validator()
      if(res==true)
      {
          Submit()
      }
    }
})

function validator()
{
    if(Name.value=="")
    {
        Name.focus()
        showToast("Please Enter your Name")
        return false
    }
    else if(email.value=="")
    {
        email.focus()
        showToast("Please Enter your email")
        return false
    }
    else if(password.value=="")
    {
        password.focus()
        showToast("Please Enter your password")
        return false
    }
    else if(Cpass.value=="")
    {
        Cpass.focus()
        showToast("Please Enter your Cpass")
          return false
    }
    else if(password.value != Cpass.value)
    {
              showToast("not matched")
    }      
    else if(address.value=="")
    {
        address.focus()
        showToast("Please Enter your address")
        return false
    }
    else if(contact.value=="")
    {
        contact.focus()
        showToast("Please Enter your contact")
        return false
    }
    else{
     return true
    }

}



function Submit()
{
    res = validator()
    if(res==true)
    {
        showToast("Submitted")
      Name.value=""
      email.value=""
      password.value=""
      Cpass.value=""
      address.value=""
      contact.value=""

    }        
    
}



function showToast(message)
{
    Toastify({
    text:message,
    duration:3000,
    position:"right",
        style: {
            color:"black",
            background: "linear-gradient(to right, #5e5eec, #fffefe)",
        },
    }).showToast();

    setTimeout(function () {
        submitbtn.disabled = false
        check = false
    }, 3000)
}

