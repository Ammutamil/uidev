
function outer () {
    let a =1;

    return function inner(){
        console.log(a++);
    }
}

const val  = outer ();

val();

function x(){
	for(var i=1;i<=5;i++){
  	setTimeout(function(){
    	console.log(i);
    }, i*1000);
  }
}
x();
5
function x(){
	for(let i=1;i<=5;i++){
  	setTimeout(function(){
    	console.log(i);
    }, i*1000);
  }
}
x();

function hello() {
    console.log("1");
    setTimeout(() => {console.log("2");})
    console.log("3");}
    hello();

    //1
    //3

    console.log({} == {}); /true
    console.log({} === {}); //true

    function x(){
        for(var i=1;i<=5;i++){
          setTimeout(function(){
            console.log(i);
        }, i*1000);
      }
    }
    x();
    
    
     
     
    5
    5
    5
    5
     
     
    function x(){
        for(let i=1;i<=5;i++){
          setTimeout(function(){
            console.log(i);
        }, i*1000);
      }
    }
    x();
    
    
     
    1
    2
    3
    4
    5
     
    console.log(a);
    
    var a = 10;
     
    undefined
     
    const { a = 5, b = 10 } = { a: 0 };
    
    console.log(a, b);
     
    0,10
     
    Shadowing
     
    function hello() {console.log("1");setTimeout(() => {console.log("2");})console.log("3");}hello();
     
    1
    3
    2
     
    console.log({} == {});console.log({} === {});
     
    //true
    //true
     
    find the second largest element in array
     
    let arr =[1,2,4,5,3,4,5,6,7,8,7,8,7,8,6,4,3,9,6,8,5,8,9,9,4,5]
     