


let isstatus = document.querySelector("h5");
let add = document.querySelector("#add-friend");
let remove = document.querySelector("#remove");
let check = 0;

add.addEventListener("click", function () {
    if (check === 0) {
        isstatus.innerHTML = "Friends";
        isstatus.style.color = 'green';
        remove.innerHTML = "Remove Friend";
        remove.style.display = 'inline-block';  
        remove.style.opacity = '1';
        remove.style.transform = 'scale(1)';
        add.style.display = 'none'; 
        console.log("Added friend");
        alert("You want to add this person in your friends lists");
        check = 1;
    }
});

remove.addEventListener("click", function () {
    console.log("Remove clicked");
    if (check === 1) {
        isstatus.innerHTML = "Stranger";
        isstatus.style.color = 'red';
        remove.style.display = 'none';
        alert("You want to delete this person from your friends lists");
        add.style.display = 'inline-block';
        add.style.opacity = '1';
        add.style.transform = 'scale(1)';
        check = 0;
    }
});





console.log("helo");