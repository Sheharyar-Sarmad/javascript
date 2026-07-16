



a = 1

console.log(a )
console.log(a +1 )
console.log(a +2)
console.log(a +3)
console.log(a +4 )
console.log(a + 5)


{
    let a =1
    for (let i = 0; i < 1000; i++) {
    console.log(i)
        
    }
}
// for  loop
{
    let obj = {
     name: "Sheharyar",
     role: "Programmer & Web developer",
     company: "Microsoft" 
    }



for (const key in obj) {
    {
        const element = obj[key];
        console.log(key , element )
        
    }
}
}

// forin lop 
{
    
let cv ={
    name: "Sheharyar",
    role: "Programmer & Web developer",
    cast: "Rajpoot",
     color: "Brownish",
    education: "9th"
}

for (const key in cv) {
   {
        const element = cv[key];
        console.log(key , element)
        
    }
}
}

// forof loop

{
    for (const name of "Sheharyar") {
    console.log(name)
        
    }
}


// forof loop practice

for (const cv of "I am a beginner web developer and  i will be going to learn many other languages") {
    console.log(cv)
    
}
