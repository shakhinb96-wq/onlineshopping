let heart = document.getElementsByClassName("heart");
let cardtittle=document.querySelectorAll(".card-title")
let favListModal=document.querySelector("#favListmodal")
let favlist=document.querySelector("#favList")
let cardimgtop=document.querySelectorAll(".card-img-top")
let Countf=document.querySelector("#countf")
let count=0

for (let i = 0; i < heart.length; i++) { 
   let index=i

   heart[i].addEventListener("click", function() { 
      this.classList.toggle("like"); 

      favListModal.classList.remove("favanimation")
      void favListModal.offsetWidth
      favListModal.classList.add("favanimation")
      
      if(this.classList.contains("like")){
         count++
         Createli(index)
      }else{
         let li = favlist.querySelector(`li[data-index="${index}"]`)
         if(li){
            li.remove()
         }
         count--
         if(count < 1){
            count = 0
         }
      }

      /* Countf.innerHTML=count !!добавили в окошко элэмент!!
      let li=document.createElement("li")
      let span=document.createElement("span") 
      span.innerText=count
      li.append(span)
      favlist.append(li) */
     
      Countf.innerText=count

      function Createli(index){
         let li=document.createElement("li")
         let span=document.createElement("span")
         let img=document.createElement("img")

         li.setAttribute("data-index",index)

         img.src=cardimgtop[index].src

         if(cardtittle[index]){
            span.innerText = cardtittle[index].innerText
         }

         li.append(img)
         li.append(span)
         favlist.append(li)
      }

   });
}