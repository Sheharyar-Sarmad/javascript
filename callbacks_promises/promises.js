console.log('this is a promise');
let prom1 = new Promise((resolve, reject)=>{
    let b = Math.random();
    if(b<10000){
        reject("No the random number is not supporting you");
    }else{
         setTimeout(() => {
        console.log("Yes I am done");
        resolve("Sheharyar");
    }, 3000);
    }
});

prom1.then((a)=>{
    console.log(a);    
}).catch((err)=>{
   console.log(err);
});