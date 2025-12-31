'use strict';

const box = document.getElementById('box');

let transX = 0;
let transY = 0;
let rotate = 0;
let scale = 1;
let skew = 0;

function updateTransform(){
    box.style.transform = `translate(${transX}px, ${transY}px)
        rotate(${rotate}deg)
        scale(${scale})
        skewX(${skew}deg)`;
}
function vEltolas(event){
    transX = event.target.value;
    updateTransform();
}
function fEltolas(event){
    transY = event.target.value;
    updateTransform();
}
function forgatas(event){
    rotate = event.target.value;
    updateTransform();
}
function meretezes(event){
    scale = event.target.value;
    updateTransform();
}
function ferdites(event){
    skew = event.target.value;
    updateTransform();
}
function reset(){
    const result = confirm("Are you sure you want to reset?");
    if(result){
        transX = 0;
        transY = 0;
        rotate = 0;
        scale = 1;
        skew = 0;
        updateTransform();

        document.getElementById("veltolas").value = "";
        document.getElementById("feltolas").value = "";
        document.getElementById("forgatas").value = "";
        document.getElementById("meretezes").value = "";
        document.getElementById("ferdites").value = "";
    }
}

