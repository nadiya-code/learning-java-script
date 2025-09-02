/*console.log("Hello, JavaScript!");
age = 25;
console.log("I am " + age + " years old.");
x=null;
y=undefined;

console.log(y);
isFollow = true;
console.log(isFollow);
const love ={
    name: "Sahith",
    year: 2023,
    still_loving:" maybe",
}*/
/*const product ={
    name: "Laptop",
    price: 1000,
    available: true,
    deal_of_the_day: false,
};
const profile ={
    name: "Sahith",
    User_Id:"_mr_venom_devil_king_",
    isFollow: true,
    posts:56,
    followers: 484,
    following: 273,
    bio:"studing in uk,uttaranchal university,native place:ongole,#dare to touch,#royal enfield",
    threads_id: "@_mr_venom_devil_king_",
};
console.log(2+3);
let a=10;
a+=5;
console.log(a);
b="15";

console.log(a==b) ;
if(a!==b){
    console.log("true");
}
for(i=-1;i<=10;i++){
    if(i>0){
        console.log(i ," is postive");
    }else if(i=0){
        console.log(i," is zero");
    }
    else{
        console.log(i," is negative");
}
}
a=5;
a%2==0?"even":"odd";
console.log(a%2==0?"even":"odd");
let day = 3;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day");
}
        number=prompt("Enter a number:");
if(number%5==0){
    console.log(number," is a multiple of 5");
}
    
   score=prompt("Enter your score:");
    if(score>=90 && score<=100){
        console.log("A");
    }
    else if(score>=70 && score<90){
        console.log("B");
    }
    else if(score>=60 && score<70){
        console.log("C");
    }
    else if(score>=50 && score<60){
        console.log("D");
    }   
    else if(score>=0 && score<50){
        console.log("F");
    }
   for(let i=1;i<=5;i++){
    console.log(i);
   }
  for(let i=0;i>=100;i++){
    if(i%2==0){
        console.log(i," is even");
    }
  }
 game_number=1410;
  number=prompt("guess a correct game number between 1 to 2000:");
  do{
   if(number==game_number){
    console.log("Congratulations! You guessed the correct number.");   
    }
    else{
     console.log("incorrect game number")
    number=prompt("Invalid  guss number . Try again");
    
  }}while(number!=game_number);
 str="Hello, World!";
 console.log(str.length);
 console.log(str.toUpperCase());
    console.log(str[1]);

let string=" Hello\tworld!  "; 
console.log(string.trim());
console.log(string.slice(1,3));
str1="i love sahith"
str2=" and sahith loves me"
console.log(str1.concat(str2));
console.log(str1.replace("i","nadiya").concat(str2.replace("me","nadiya")));
console.log(str1.charAt(7));
name=prompt("Enter your name:");
console.log("@" + name + name.length  );
let fruits = ["apple", "banana", "cherry"];
console.log(fruits);
for(let i=0;i<fruits.length;i++){
    console.log(fruits[i]);
}
for(let fruit of fruits){
    console.log(fruit);
}
for(let item in fruits){
    console.log(item);
}
marks=[23,45,67,89,90];
sum=0;
for(let mark of marks){
    sum+=mark;
}
avg=sum/marks.length;
console.log("The average is " + avg);

prices=[250,645,300,900,50];
for(let i=0;i<prices.length;i++){
    prices[i]=prices[i]*0.9;
    console.log(prices[i]);
}
prices.splice(2,2,23,45,86)
console.log(prices)
companies=["bloomberg","microsoft","ola","google","ibm","netflix"];
companies.splice(0,1);
console.log(companies);
companies.splice(2,1,"uber");
console.log(companies);
companies.push("amazon");
function myfunction(){
    console.log("i love sahith");
}
myfunction();

function add(a,b){
    sum=a+b;
    console.log(sum);
}
add(1,2)
const multiply=(a,b)=>{
    return a*b;
}
function countVowels(str){
    let count=0;
    for(const char of str){
        if(char==="a"|| char==="e"|| char==="i"||char==="o"|| char==="u"){
            count++;
        } 
    }
   console.log(count);
}
countVowels("sahith")
const vowelsCount=(str)=>{
    let count=0;
    for(const char of str){
        if(char==="a"|| char==="e"|| char==="i"||char==="o"|| char==="u"){
            count++;
        } 
    }
    console.log(count);
}
vowelsCount("aeiou")
 multi =1
let arr =[1,3,5,9];
arr.forEach( function multiply(value){
     multi *=value; 
    console.log(multi);
})
let arr=[1,2,3,4,5,6,7,8,9,10]
arr.forEach(function square(value){
    console.log(value*value);
})
let Array=[1,2,3,4,5,6,7,8,9,10]
let newArr = Array.map((value)=>{
    console.log(value*value)
})*/
let nums =[14,10,5,21,11,4]
let newArray=[]


newArray = nums.map((value)=>{
    console.log(value*2);
}
)
console.log(newArray);