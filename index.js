$(function(){
function initpage(){
  var data=getdata();
  for(let i=0;i<data.length;i++){
   if(data[i].done=="undone")
          {
            var things=data[i].title
var newnode=`  <li class="node" ><div class="tip"></div>
  <div class="checkbox"><label class="container">
  <input  type="checkbox" class="judge">
  <div class="checkmark"></div> </label></div>
<p class="bodyfont">${things}</p>
        </li>`
$("#inglist").append(newnode)
          }
          else if(data[i].done=="done"){
            var things=data[i].title
var newnode=`  <li class="node" ><div class="tip"></div>
  <div class="checkbox"><label class="container">
  <input  type="checkbox" class="judge">
  <div class="checkmark"></div> </label></div>
<p class="bodyfont">${things}</p>
        </li>`
$("#edlist").append(newnode);
          }
  }
  
$("#edlist").find("li").css('background', 'rgba(0,0,0,0.1)').find('.tip').css('background', "green")
$("#edlist").find("li").find(".judge").prop("checked",true)
$("#edlist").find("li").find('.judge').prop('disabled', true);  
}
function clearstorage(){
localStorage.clear();
}
function getdata(){var data=localStorage.getItem("todolist");
if(data!=null){
  data=JSON.parse(data);
  return data;
}
else{
  return [];
}
}
function savedata(data){
 localStorage.setItem("todolist",JSON.stringify(data));
}
initpage();
$(".input").on("keydown",function(e){

if(e.key=="Enter"){
  var data=getdata();
var things=$(this).val()
var newnode=`  <li class="node" ><div class="tip"></div>
  <div class="checkbox"><label class="container">
  <input  type="checkbox" class="judge">
  <div class="checkmark"></div> </label></div>
<p class="bodyfont">${things}</p>
        </li>`
$("#inglist").append(newnode)
var count=Number($("#ingcount").text())
count++;
$("#ingcount").text(count)
data.push({title: $(this).val(), done:"undone"})
console.log(data);
savedata(data);
}
})

$("#inglist").on("change",".judge",function(){
    var data=getdata();
    var count=Number($("#ingcount").text())
    count--;
    $("#ingcount").text(count)
    if($(this).is(":checked")){
var $row = $(this).closest('li');   
$row.appendTo('#edlist');   
         var count1=Number($("#edcount").text())
         count1++;
$("#edcount").text(count1)
   for(let i=0;i<data.length;i++){
  
    
     if(data[i].title==$row.find("p").text())
      {
          console.log("1");
        data[i].done="done"
        savedata(data);
      }  
     }


$row.css('background', 'rgba(0,0,0,0.1)'); 
$row.find('.tip').css('background', "green");
$row.find('.judge').prop('disabled', true);      
}
console.log(data);

})
$("#test").on("click",function(){

  localStorage.clear();
})



})
