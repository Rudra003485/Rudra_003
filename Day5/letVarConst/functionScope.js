function fun(){
    var a =20;
    let b = "abc";
    const pi = 3.14;
    console.log("inside function: ",a);
    console.log("inside function: ",b);
    console.log("inside function: ",pi);
}
fun();
console.log("outside function a: ", a);