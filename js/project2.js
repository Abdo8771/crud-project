// window.alert("helo")
// document.getElementById("name").innerHTML="kkkkkkkkkk";
// console.log("dddd")




// var x=30
// document.getElementById("one").innerHTML=x;
// document.getElementById("one").innerHTML+=(" , ")
// document.getElementById("one").innerHTML+=typeof(x);
// var x="boda";
// document.getElementById("two").innerHTML=x
// document.getElementById("two").innerHTML+=(" ' ")
// document.getElementById("two").innerHTML+=typeof(x)




// var x=window.prompt("ennter numer")
// document.getElementById("num").innerHTML=window.prompt("ennter numer")




//  var x= Number(window.prompt("num1"));
// var y=Number(window.prompt("num2"));
// var z=x+y;
// document.getElementById("num").innerHTML=z;



//  var x=window.prompt("num1")
//  var y=window.prompt("num1")
//  document.getElementById("num").innerHTML=x>y




// var x=window.prompt("your age")
//  if (x>=18) {
//    console.log("adult");

//  }
// elseif()
// {

// }
//  else
//  {
//     console.log("baby");
//  }





// var degree = window.prompt("enteryor degree ")
// switch (true) {
//     case degree>=90:
//         console.log("Exlant");
//         break;
//     case degree >= 80:
//         console.log("very good");
//         break;
//     case degree >= 70:
//         console.log("good");
//         break;
//     case degree >= 60:
//         console.log("bad");
//         break;
//      default:
//         console.log("faild");
//         break;

// }





// function add()
// {
//     var x=document.getElementById('input').value
//     document.getElementById('text').innerHTML+=x
//     document.getElementById('text').innerText+='\n'
// }





// var cartona=""
// for(i=1999;i<=2025;i++)
//   {
//     cartona+="<option>" + i +"</option>"
//   }
//   document.getElementById("op").innerHTML=cartona





// var i=1
// while (i<10) {
// document.getElementById("text").innerHTML+="tttt"
//   i++
// }


// do {
//   var num=window.prompt("enter n")
//   console.log(num);

// } while (num!=0);



// function sum(num1,num2) {

// return num1 + num2
// }

// console.log(sum(1,2));
// console.log(sum(100,2));




// --------------object-----------

// var x = {
//     name:"pandol",
//     price:300,
//     isAdult:true,
//     pabel:{
//         name:"paramol",
//         price:200,
//         isAdult:true
//     }
//  }
// console.log(x.pabel.name);





// ------------array-----------

// var nameStu=["Ahmed","Mohamed","Abdo",x]
// // for (let index = 0; index < nameStu.length; index++) {
// //     console.log(nameStu[3])

// // }
// console.log(nameStu[3])




// ------array of object--------
// var Compony = [{ name: "Ahmed", Phone: "015394661", Adress: "cario" },{ name: "moha", Phone: "015394661", Adress: "cario"},{ name: "abdo", Phone: "015394661", Adress: "cario"}]
// for (let index = 0; index< Compony.length; index++) {
//   console.log(Compony[index]);


// var cartona=""
// var Compony = [{ name: "Ahmed", Phone: "015394661", Adress: "cario" }, { name: "moha", Phone: "015394661", Adress: "cario" }, { name: "abdo", Phone: "015394661", Adress: "cario" }]
// for (let index = 0; index <Compony.length; index++) {
//   // console.log("helo i'm  "+ Compony[index].name+"  work in company")
//   cartona +=
//   "<p> my name : " + Compony[index].name + "</p>"
//   +"<p> My Adress : " + Compony[index].Adress + "</p>"
//   +"<hr>" 
// }
// document.getElementById("text").innerHTML=cartona
 






// FN=document.getElementById("fName")
// LN=document.getElementById("lName")
// function add() {
//    FNV=FN.value
//    LNV=LN.value
//     document.getElementById("message").innerHTML+="helo "+FNV+" "+LNV
    
// }
// function clearValue() {
//     var FN = document.getElementById("fName")
//     var LN = document.getElementById("lName")
//     FN.value=""
//     LN.value=" "
// }




//                               JSON is array of object

var id=1;
var data=[]
if ( localStorage.getItem("allproduct")!=null) {
    

//        to get store data from localStorage after transfer it
     
data=JSON.parse(localStorage.getItem('allproduct'))
storeDate()
}
 var pName = document.getElementById("proName")
 var pPrice = document.getElementById("proPrice")
 var pCat = document.getElementById("ProCat")
 var pDesc  = document.getElementById("proDesc")


function add(){

    if (test_inputs())
   {

    //      it  is Object
       proDef = {

           name: pName.value,
           price: Number(pPrice.value),
           cat: pCat.value,
           Desc: pDesc.value,
    
        }

       data.push(proDef)
       console.log(data)

                // to set store data  in localStorage after transfer it
       localStorage.setItem("allproduct", JSON.stringify(data))

   }
   else
   {
    alert("please set vaild name")
   }
}
 function  clearValue(){
     pName.value=""
     pPrice.value=""
     pCat.value=""
     pDesc.value=""

     
 }
function storeDate(){
 var cartona=""

 
  for (let i = 0; i < data.length; i++) {
      cartona += 
         `
           <tr class="text-cener"> 
            <td>${i}</td>
           <td>${data[i].name}</td> 
          <td>${data[i].price}</td> 
          <td>${data[i].cat}</td>
           <td>${data[i].Desc}</td>
           <td><button class="btn btn-danger" onclick="deleteDate(${i})">Delete</button> </td>
            <td><button class="btn btn-warning" onclick="clickUpdate(${i})">Update</button> </td>
         </tr > `
    
  } 

  document.getElementById("data").innerHTML= cartona
}



 function deleteDate(idd) {
 data.splice( idd , 1)
 localStorage.setItem('allproduct',JSON.stringify(data))
    storeDate() 
 }


 function clickUpdate(idc)
 {
 pName.value=data[idc].name
 pPrice.value=data[idc].price
 pCat.value=data[idc].cat
 pDesc.value=data[idc].Desc
 
     document.getElementById("btn").innerHTML = 
     `<button class="btn btn-warning" onclick="saveUpdate(${idc})">update</button>
     <button class="btn btn-success" onclick="cancelUpdate()">Calcel</button>
      `
      
 }

 function saveUpdate(ids) {
     data[ids].name = pName.value
     data[ids].price = pPrice.value
     data[ids].cat = pCat.value
     data[ids].Desc = pDesc.value
     storeDate()
     document.getElementById("btn").innerHTML =`<button  class="btn btn-info" onclick="add() ; storeDate()">sudmit</button>
    <button class="btn btn-info bg-danger" onclick="clearValue()">Clear</button>`
     localStorage.setItem('allproduct', JSON.stringify(data))
 }  
 function cancelUpdate() {

     document.getElementById("btn").innerHTML =`<button  class="btn btn-info" onclick="add() ; storeDate()">sudmit</button>
    <button class="btn btn-info bg-danger" onclick="clearValue()">Clear</button>`
 }
//  document.getElementById("searchItem")
 function searchItem( term ) {
    //  var term = document.getElementById("searchItem").value
    cartona=""
     for (let i = 0; i <data.length ; i++) {
         if (data[i].name.toLowerCase().includes(term.toLowerCase())==true) {
           cartona+= `<tr>
           <td>${i}</td>
           <td>${data[i].name}</td> 
           <td>${data[i].price}</td> 
           <td>${data[i].cat}</td>
           <td>${data[i].Desc}</td>    
           <td><button class="btn btn-danger" onclick="deleteDate(${i})">Delete</button> </td>
            <td><button class="btn btn-warning" onclick="clickUpdate(${i})">Update</button> </td>          
            </tr>`
            
        }

     }
     document.getElementById("data").innerHTML=cartona
 }
 
function test_inputs()
{
var vaildName=/^[A-Z][a-z]{3,7}$/
    return vaildName.test(pName.value)
}
document.addEventListener("keyup",function(e){
    if(e.code=="Enter")
    {
       add() 
       storeDate()
    
}})