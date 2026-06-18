let mypromise = new Promise((resolve,reject)=>{
  let success=true;
  if(success){
    resolve("login success");
  }
  else{
    reject("login failed");
  }
});
mypromise.then(result=>console.log(result)).catch(error=>console.log(error));