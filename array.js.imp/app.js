


// array is just like strings but it is more useable and imp term in java script (js) 


let arr = [1,2,3,4,5];
     //  (index 0,1,2,3,4 )   "this means that index of array starts from 0"
           
     let index = [0,1,2,3,4,5] // and so on
      


//    this means that we can change the value of array by changing its value like that 


arr[0] ="556660";

console.log(arr);
console.log(arr.length);



console.log(arr[4]);
console.log(arr[3]);
console.log(arr[0]);
console.log(arr[2]);


//this is string we cant change its value like that thats why its not so efficient 

let a= "Harry";

a[0] = "K";
console.log(a);

//now this is example of array function we can change its value so easily and efficiently 
{
    
let arr= "Harry";

arr[0] = "K";
console.log(arr,typeof arr);

}

// !imp 
    // typeofarray is object //


    console.log(arr.toString());
    console.log(arr.join(" stfings "));


    
//!imp

// pop function in array is also very imp and so useable. this means that pop function used to take out the value of the array , we have to give the value of element which we have to take out from the array. pop and join are related to each other 

{
     let j =[1,2,3,4,5,6,7,8,9,10];
     j.Pop();
     console.log(j);
}