function reset() {
    document.getElementById("red").style.backgroundColor = "white";
    document.getElementById("blue").style.backgroundColor = "white";
    document.getElementById("green").style.backgroundColor = "white";
    document.getElementById("yellow").style.backgroundColor = "white";
    document.getElementById("random").style.backgroundColor = "white";
}

function red() {
    reset()
    document.body.style.backgroundColor = "red"
    document.getElementById("red").style.backgroundColor = "red";
}

function blue() {
    reset()
    document.body.style.backgroundColor = "blue";
    document.getElementById("blue").style.backgroundColor = "blue";
}

function green() {
    reset()
    document.body.style.backgroundColor = "green";
    document.getElementById("green").style.backgroundColor = "green";
}

function yellow() {
    reset()
    document.body.style.backgroundColor = "yellow";
    document.getElementById("yellow").style.backgroundColor = "yellow";
}

function random() {
    reset()
    let colors = ["red","blue","green","yellow","purple","orange","pink","brown","black","gray","cyan","magenta","lime","teal","navy","maroon","olive","gold","silver","beige","coral","crimson","indigo","ivory","khaki","lavender","plum","salmon","tan","turquoise","violet","wheat","chocolate","orchid","tomato","sienna","peru","mintcream","aliceblue","antiquewhite","aquamarine","azure","bisque","blanchedalmond","blueviolet","burlywood","cadetblue","chartreuse","darkblue","darkcyan"];
    let random = document.body.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
    document.getElementById("random").style.backgroundColor = random;
}