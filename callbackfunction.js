function display(result){
  console.log(result);
}
function add(a,b,callback){
    const result=a+b;
    callback(result);
}
add(5,10,display);