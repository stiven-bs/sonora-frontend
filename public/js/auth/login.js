// alex@sonora.demo
import { saveTokenInLocalStorage,getTokenFromLocalStorage,isLogin,getCurrentUserInfos } from "../func/util.js";

window.addEventListener("load", () => {
    

  const userEmail = document.querySelector("#user-email");
  const userPass = document.querySelector("#user-pass");

  const formBtn = document.querySelector(".form-btn")
 formBtn.addEventListener("click",async(event)=>{
    const userInfo = {
        email:userEmail.value,
        password:userPass.value
    }
    event.preventDefault()
     const loader = document.querySelector(".loader-wrapper");
    loader.classList.remove("hidden!");
    try{
      const data = await fetch("https://sonora-backend-ueoc.onrender.com/api/auth/login",{
          method:"POST",
          headers:{
              "Content-Type":"application/json"
          },
          body:JSON.stringify(userInfo)
      })
      const user = await data.json()
      if(user.success){
          saveTokenInLocalStorage(user.token)
          swal({
          title: "Welcome Back!",
          text:"You have successfully logged in.",
          icon: "success",
          className:"sonora-success"
        }).then((res)=>{
          location.href="index.html"
        })
      } else{
           swal({
          title: "Invalid Infos!",
          text:user.message,
          icon: "error",
          className:"sonora-error"
        })
      }

    } finally{
    loader.classList.add("hidden!");

    }
    
 })
  
  
});
