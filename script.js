let box = document.querySelector("#box");
let btn = document.querySelector("button");
let h1 = document.querySelector("h1");
let body = document.querySelector("body");
let arr = [
    {
        name:"Hanzla",
        primary:'black',
        secondary:'blue'
    },
    {
        name:"Raza",
        primary:'white',
        secondary:'green'
    },
    {
        name:"Hamad",
        primary:'brown',
        secondary:'yellow'
    },
    {
        name:"Basit",
        primary:'red',
        secondary:'pink'
    },
    {
        name:"Aliyan",
        primary:'orange',
        secondary:'crimson'
    }
];

btn.addEventListener('click', function(){
    let c1 =Math.floor(Math.random()*arr.length)
    let obj = arr[c1];

    // Set button color
    box.style.backgroundColor = obj.primary;

    // Set body color
    body.style.backgroundColor = obj.secondary;

    // Set box text
    h1.innerText = obj.name;
})