let main=document.querySelector("#main");
let cursor=document.querySelector("#cursor");
let image=document.querySelector("#image");

main.addEventListener("mousemove",(dets)=>{

    // console.log(dets);
    //opar cursor select kiya is leiyy gsap mein  "" mein nayi likha
    gsap.to(cursor,{


        x:dets.x,
        y:dets.y,
        //search gsap easing in google
        ease:"back.out",
        duration:0.6,
    });
});

image.addEventListener("mouseenter", ()=>{
    // console.log("heyyyy");
    cursor.innerHTML="View More";

    gsap.to(cursor,{
     scale:4,
    });
});
image.addEventListener("mouseleave", ()=>{
     cursor.innerHTML=" ";
      gsap.to(cursor,{
     scale:2,
    });

});