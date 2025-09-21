let icons = document.getElementById('icons')
let items = document.getElementById('items')
let images = document.getElementById('images')
let box = document.querySelectorAll('box')
function animation () {
    let he = 10
    

        let ViewPoint = icons.getBoundingClientRect()
        let ViewPoint1 = items.getBoundingClientRect()
    let ViewPoint2 = images.getBoundingClientRect()
    let checkViewPoint = ViewPoint.top < he && ViewPoint.bottom > 10
    let checkViewPointa = ViewPoint1.top < window.innerHeight && ViewPoint1.bottom > 10
    let checkViewPointimages = ViewPoint2.top < he && ViewPoint2.bottom > 10
if(!icons){
    console.log('Id Is find')
    return
}
if(checkViewPoint || checkViewPointa || checkViewPointimages ){
    icons.classList.add('show')
    items.classList.add('add')
    images.classList.add('adds')
      
}else{
    icons.classList.remove('show')
    items.classList.remove('add')
    images.classList.remove('adds')
     
}
}
let box1 = document.querySelectorAll('.box1');
function animationSeconds(){
box1.forEach((e)=>{
    let views = e.getBoundingClientRect()
    let checks = views.top < innerHeight && views.bottom > 10
    if(!box1){
        console.log('id is not diffine')
return
    }
    if(checks){
        e.classList.add('adds')
    }
    else{
        e.classList.remove('adds')
    }
})
}
animationSeconds()
let second = document.querySelectorAll('.second');
function animationthird(){
second.forEach((e)=>{
    let views = e.getBoundingClientRect()
    let checks = views.top < innerHeight && views.bottom > 10
    if(!box1){
        console.log('id is not diffine')
return
    }
    if(checks){
        e.classList.add('ani')
    }
    else{
        e.classList.remove('ani')
    }
})
}
animationthird()
let and = document.querySelectorAll('.and');
function animationfourth(){
and.forEach((e)=>{
    let views = e.getBoundingClientRect()
    let checks = views.top < innerHeight && views.bottom > 10
    if(!box1){
        console.log('id is not diffine')
return
    }
    if(checks){
        e.classList.add('aniamate')
    }
    else{
        e.classList.remove('aniamate')
    }
})
}
animationfourth()
window.addEventListener('scroll' , animationSeconds)
window.addEventListener('load' , animationSeconds)
window.addEventListener('scroll' , animationfourth)
window.addEventListener('load' , animationfourth)
window.addEventListener('scroll' , animation)
window.addEventListener('load' , animation)
window.addEventListener('scroll' , animationthird)
window.addEventListener('load' , animationthird)
animation()