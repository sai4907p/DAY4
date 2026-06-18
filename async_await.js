function fetchdata(){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      resolve("data fetched");
    },2000);
  });
}
async function getData(){
  console.log("fetching data...");
  const result=await fetchdata();
  console.log(result);
}
getData();
