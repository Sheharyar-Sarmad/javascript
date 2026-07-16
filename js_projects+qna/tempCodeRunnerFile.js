let ismember = document.getElementById('member').checked;
let cart = 10000;

if(ismember && cart > 10000){
    console.log("→ 25% off");
}
else if(ismember && cart < 10000){
    console.log("→ 15% off");
}
else if(!ismember && cart > 10000){
    console.log("→ 10% off")
}
else{
    console.log("→ 5% off");
}