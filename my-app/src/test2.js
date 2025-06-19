
const mul = (a,b) =>{
//let multiplicant = a;
let sum = 0;
for( let i = 0; i<b;i++){
    sum=sum+a;
}
console.log(sum);
return sum;

}

_____________________________________________________

const obj = {

    a: "foo",
  
    b: function () {
  
      console.log(this.a);
  
    },
  
  };
   
  const c = obj.b;
   
  obj.b();
  
  c();
   
  obj.b() // foo
  c() // returns function(){}
   
______________________________________________________________________

  obji={...obj};
   
  obj2 = JSON.parse(JSON.stringify(obj1))
   
  a,b
   
  a*b
   
  5,4

  ______________________________________________________________
   
  const x = 10;
   
  function foo() {
  
    console.log(x);
  
    const x = 20;
  
  }
   
  foo();
   
