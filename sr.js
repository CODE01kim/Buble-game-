let getrandom = document.querySelector("#number")
let c_time = document.querySelector("#timer")
let score = document.querySelector("#score")
let change_score = document.querySelector(".fit")
let change_game_method = document.querySelector("#game-option")
let buble = document.querySelector(".pbottom")


let make_new_game;
let value = 0;
time = 60;
let hitn;


    function makebuble() {

        let culter = " ";
        for (var i = 1; i <= 200; i++) {
            var rn = Math.floor(Math.random() * 10)
            culter += `<div class="round">${rn}</div>`
        }
        buble.innerHTML = culter;
    }



function hitnumber() {
    hitn = Math.floor(Math.random() * 10)
    getrandom.textContent = hitn;


}

function timers() {
    let kim = setInterval(function () {
        if (time > 0) {
            time--;
            c_time.textContent = time;
        } else {
            buble.innerHTML = ` <div class= "kamil">
            <h2 id="RGA">restart game </h2>
            <h2>game over</h2>
            <h2 id="newScore">high score</h2>  
            </div> 
         
            `
       
            make_new_game = document.querySelector("#RGA")
            //    make_new_game.addEventListener("click",fullnewgame())
            //  newscore=document.querySelector("#newscore")
            make_new_game.addEventListener("click", function () {
                console.log(make_new_game)
                fullnewgame()
            })
            clearInterval(kim)
        }
    }, 1000

    )
    // console.log(kim)

}


function clickedbottom() {
    buble.addEventListener("click", function (elem) {
        let number = Number((elem.target.innerHTML))
        // console.log(number)
        if (number === hitn) {
            increasscore();
            hitnumber();
            makebuble();
        }

    })



}

function increasscore() {
    value += 10;
    score.textContent = value;
    // if(score> highScore){
    //     localStorage.setItem("highScore ",highScore.toString)
    // }
}



function fullnewgame() {
    time = 60;
    value = 0;
    c_time.textContent = time;
    score.textContent = 0;
    timers();
    hitnumber();
    makebuble();


}


timers()
hitnumber()
makebuble()
clickedbottom()


