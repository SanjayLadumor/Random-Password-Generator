const img = document.querySelector(".box .input img");
const btn = document.querySelector(".box .button button");
const input = document.querySelector(".box .input input");
const copy = document.querySelector(".box .input img");
const body = document.querySelector("body");
const alertcontainer = document.querySelector(".alertcontainer")

function createpassword() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
    let password = "";
    for (let i = 0; i < 12; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    let passvalue = password
    input.value = passvalue;
}

btn.addEventListener("click", () => {
    createpassword();
});

function copypassword(){
    let inputvalue = input.value;
    navigator.clipboard.writeText(inputvalue);
}

function showalert() {
    alertcontainer.innerHTML = input.value + "  Copied";
    if (input.value != "") {
        copypassword();
        alertcontainer.classList.remove("active");
        setTimeout(() => {
            alertcontainer.classList.add("active");
        }, 1000);
    }
    else{
    }
}

copy.addEventListener("click", () => {
    console.log(input.value);
    showalert();
    if (input.value === "") {
        alert("Nothing to Copy");
    }
})