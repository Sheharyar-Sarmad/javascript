console.log("Harry is a hacker");

console.log("Sheharyar is a hecker");

setTimeout(() => {
    console.log("I am inside settimeout");
}, 0);


setTimeout(() => {
    console.log("I am inside settimeout 2");
}, 0);

console.log("The end");

setTimeout(() => { 
const callback = (arg)=>{
    console.log(arg);
}
const scriptLoad = (src , callback) =>{
   let sc = document.createElement("script");
   sc.src = src;                         
   sc.onload = () => callback("Sheharyar");
   document.head.append(sc);
}
scriptLoad("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js", callback);
}, 5000);