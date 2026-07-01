let num1 =Number(prompt("Enter First Number"))
let num2 =Number(prompt("Enter Seccond Number"))
let num3 =Number(prompt("Enter Third Number"))

if (num1 >= num2 && num1 >= num3){
    console.log("Largest Number =" + num1)
}
else if (num2 >= num1 && num2 >= num3){
    console.log("Largest Number =" + num2)
}

else{
    console.log("Largest Number =" + num3)
}






