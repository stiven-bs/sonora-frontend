window.addEventListener("load", () => {
  const userFullName = document.querySelector("#user-fullname");
  const userName = document.querySelector("#user-name");
  const userEmail = document.querySelector("#user-email");
  const userPass = document.querySelector("#user-pass");
  const formBtn = document.querySelector(".form-btn")
  formBtn.addEventListener("click",async(event)=>{
    event.preventDefault()
    const newUser = {
        email:userEmail.value,
        password:userPass.value,
        username:userName.value,
        displayName:userFullName.value
    }
    const loader = document.querySelector(".loader-wrapper");
    loader.classList.remove("hidden!");
    try{
      const data = await fetch("https://sonora-backend-ueoc.onrender.com/api/auth/register",{
        method:"POST",
        headers:{
            "Content-Type" : "application/json"
        },
        body:JSON.stringify(newUser)
      })
      const user = await data.json()
      if(user.success){
        swal({
        title: "Welcome",
        text:"Your account has been created. Enjoy the music!",
        icon: "success",
        className:"sonora-success"
      }).then((res)=>{
        location.href="login.html"
      })
        
      } else{
         swal({
        title: user.message,
        icon: "error",
        className:"sonora-error"
      })
      }
    } finally{
  loader.classList.add("hidden!");

    }
      
  })
  
});
