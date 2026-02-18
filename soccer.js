window.onload = domReady;

function domReady() {

    //HTML elements
    let soccerBall = document.getElementById("soccer-ball");
    let centerShoot = document.getElementById("center-shoot-btn");
    let leftShoot = document.getElementById("left-shoot-btn");
    let rightShoot = document.getElementById("right-shoot-btn");
    let bottomLeftShoot = document.getElementById("bottom-left-shoot-btn");
    let bottomRightShoot = document.getElementById("bottom-right-shoot-btn")
    let bottomCenterShoot = document.getElementById("bottom-center-shoot-btn");
    let goalKeeper = document.getElementById("goalkeeper");
    let goalNet = document.getElementById("goal-net");
    let feedback = document.getElementById("feedback_h1");
    let kicksCounter = document.getElementById("kicks-counter");
    let goalsCounter = document.getElementById("goals-counter");
    let resetBtn = document.getElementById("reset-btn");
    let goalkeeperQuestion = document.getElementById("goalkeeper-question");
    let yesBtn = document.getElementById("yes-btn");
    let noBtn = document.getElementById("no-btn");
    let celebration = document.getElementById("celebration");
    let selectionMessage = document.getElementById("selection-message");
    let messageOverlay = document.getElementById("message-overlay");
    let closeMessageBtn = document.getElementById("close-message-btn");
    
    // Game state
    let kicks = 0;
    let goals = 0;
    let gameActive = true;
    
    feedback.innerText = "¡Tira Ahora!"


//right shoot
    rightShoot.addEventListener("click", function () {
        if (!gameActive) return;
        
        incrementKicks();
        soccerBall.classList.remove("center-shoot", "left-shoot", "right-shoot","bottom-left-shoot","bottom-right-shoot","bottom-center-shoot");

        goalKeeperRandomJump();

        void soccerBall.offsetHeight;
        soccerBall.classList.add("right-shoot");
    });

    //center shoot
    centerShoot.addEventListener("click", function () {
        if (!gameActive) return;
        
        incrementKicks();
        soccerBall.classList.remove("center-shoot", "left-shoot", "right-shoot","bottom-left-shoot","bottom-right-shoot", "bottom-center-shoot"); //clear any animation classes before adding the animation

        goalKeeperRandomJump(); //keeper will pick a random direction
        void soccerBall.offsetHeight; //restart a CSS animation or transition
        soccerBall.classList.add("center-shoot");
    });

    //left shoot
    leftShoot.addEventListener("click", function () {
        if (!gameActive) return;
        
        incrementKicks();
        soccerBall.classList.remove("center-shoot", "left-shoot", "right-shoot","bottom-left-shoot","bottom-right-shoot","bottom-center-shoot");

        goalKeeperRandomJump();
        void soccerBall.offsetHeight;
        soccerBall.classList.add("left-shoot");
    });

    bottomLeftShoot.addEventListener("click", function() {
        if (!gameActive) return;
        
        incrementKicks();
        soccerBall.classList.remove("center-shoot", "left-shoot", "right-shoot","bottom-left-shoot","bottom-right-shoot","bottom-center-shoot");
        goalKeeperRandomJump();
        void soccerBall.offsetHeight;
        soccerBall.classList.add("bottom-left-shoot");
    });

    bottomCenterShoot.addEventListener("click", function() {
        if (!gameActive) return;
        
        incrementKicks();
        soccerBall.classList.remove("center-shoot", "left-shoot", "right-shoot","bottom-left-shoot","bottom-right-shoot","bottom-center-shoot");
        goalKeeperRandomJump();
        void soccerBall.offsetHeight;
        soccerBall.classList.add("bottom-center-shoot");
    });

    bottomRightShoot.addEventListener("click", function() {
        if (!gameActive) return;
        
        incrementKicks();
        soccerBall.classList.remove("center-shoot", "left-shoot", "right-shoot","bottom-left-shoot","bottom-right-shoot");
        goalKeeperRandomJump();
        void soccerBall.offsetHeight;
        soccerBall.classList.add("bottom-right-shoot");
    });

//keeper random jump , will call this function on any shoot
    function goalKeeperRandomJump() {
        let jumpDirectionArray = ["goalkeeper-jump-left", "goalkeeper-jump-right", "goalkeeper-jump-center","goalkeeper-jump-bottom-left","goalkeeper-jump-bottom-right","goalkeeper-jump-bottom-center"]
        let randomJump = jumpDirectionArray[Math.floor(Math.random() * jumpDirectionArray.length)];
        goalKeeper.classList.remove("goalkeeper-jump-left", "goalkeeper-jump-right", "goalkeeper-jump-center","goalkeeper-jump-bottom-left","goalkeeper-jump-bottom-right","goalkeeper-jump-bottom-center");
        void goalKeeper.offsetHeight;
        goalKeeper.classList.add(randomJump);
        console.log(randomJump);
    }


    function checkCollision() {
         // Get the current positions and sizes of the ball, goalkeeper, and goal net
        let ball = soccerBall.getBoundingClientRect();
        let keeper = goalKeeper.getBoundingClientRect();
        let goal = goalNet.getBoundingClientRect();

         // Check if the ball and the goalkeeper are over eachother then it is a save
        if (
            ball.left < keeper.right &&
            ball.right > keeper.left &&
            ball.top < keeper.bottom &&
            ball.bottom > keeper.top
        ) {
            feedback.classList.add("saved-font")
            feedback.innerText = "Paradón";
            goalKeeper.classList.add("happy-face");
        } else if (// Check if the ball hits the goal net  the its a goal
            ball.left < goal.right &&
            ball.right > goal.left &&
            ball.top < goal.bottom &&
            ball.bottom > goal.top
        ) {
            feedback.classList.add("goal-font")
            goalKeeper.classList.remove("happy-face");
            feedback.innerText = "GOL!";
            goals++;
            goalsCounter.innerText = goals;
        } else { //might happen on smaller screens if the ball went outside the net
            console.log("Missed!");
            feedback.innerText = "Missed!";
        }
        
        // Check if game is over after collision is checked
        if (kicks >= 5) {
            endGame();
        }
    }

    // Helper functions
    function incrementKicks() {
        kicks++;
        kicksCounter.innerText = kicks;
    }

    function endGame() {
        gameActive = false;
        disableButtons();
        
        setTimeout(function() {
            let percentage = Math.round((goals / 5) * 100);
            let message = "";
            
            if (goals === 5) {
                message = "🏆 PERFECTO! 5 goles! o eres muy bueno o Pepi muy malo, Eres un campeón!!! 🏆";
            } else if (goals >= 4) {
                message = `🌟 Increíble! ${goals}/5 goles (${percentage}%)! Excelente tirador! 🌟`;
            } else if (goals >= 3) {
                message = `⚽ Buen trabajo! ${goals}/5 goles (${percentage}%)! Sigue practicando! ⚽`;
            } else if (goals >= 1) {
                message = `👍 No está mal! ${goals}/5 goles (${percentage}%). ¡Inténtalo de nuevo! 👍`;
            } else {
                message = `😅 ${goals}/5 goles. ¡El portero Pepi ganó esta vez! ¡Inténtalo de nuevo! 😅`;
            }
            
            feedback.innerText = message;
            
            // Show goalkeeper question after a delay
            setTimeout(function() {
                goalkeeperQuestion.style.display = "block";
            }, 1500);
        }, 1500);
    }

    function disableButtons() {
        leftShoot.disabled = true;
        centerShoot.disabled = true;
        rightShoot.disabled = true;
        bottomLeftShoot.disabled = true;
        bottomCenterShoot.disabled = true;
        bottomRightShoot.disabled = true;
    }

    function enableButtons() {
        leftShoot.disabled = false;
        centerShoot.disabled = false;
        rightShoot.disabled = false;
        bottomLeftShoot.disabled = false;
        bottomCenterShoot.disabled = false;
        bottomRightShoot.disabled = false;
    }

    // Yes button - Celebration!
    yesBtn.addEventListener("click", function() {
        goalkeeperQuestion.style.display = "none";
        feedback.innerText = "🎉 ¡Bienvenido al equipo! 🎉";
        feedback.style.fontSize = "36px";
        
        startCelebration();
        
        // Show selection message after celebration
        setTimeout(function() {
            messageOverlay.style.display = "block";
            selectionMessage.style.display = "block";
        }, 3500);
    });
    
    // No button
    noBtn.addEventListener("click", function() {
        goalkeeperQuestion.style.display = "none";
        feedback.innerText = "NO ME jodas, VUELVE A INTENTARLO! 😊";
        setTimeout(function() {
            resetBtn.style.display = "block";
        }, 1000);
    });
    
    // Celebration function
    function startCelebration() {
        celebration.style.display = "block";
        
        // Create flash overlay
        let flash = document.createElement("div");
        flash.className = "flash-overlay";
        celebration.appendChild(flash);
        
        // Create confetti
        for (let i = 0; i < 50; i++) {
            setTimeout(function() {
                let confetti = document.createElement("div");
                confetti.className = "confetti";
                confetti.style.left = Math.random() * 100 + "%";
                confetti.style.top = "-10px";
                confetti.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
                confetti.style.animationDelay = Math.random() * 0.5 + "s";
                celebration.appendChild(confetti);
                
                setTimeout(function() {
                    confetti.remove();
                }, 3000);
            }, i * 50);
        }
        
        // Create fireworks
        for (let i = 0; i < 5; i++) {
            setTimeout(function() {
                createFirework();
            }, i * 400);
        }
        
        // Clean up celebration
        setTimeout(function() {
            celebration.innerHTML = "";
            celebration.style.display = "none";
        }, 3500);
    }
    
    function createFirework() {
        let x = Math.random() * 80 + 10; // 10-90%
        let y = Math.random() * 60 + 10; // 10-70%
        
        for (let i = 0; i < 12; i++) {
            let firework = document.createElement("div");
            firework.className = "firework";
            firework.style.left = x + "%";
            firework.style.top = y + "%";
            firework.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
            
            let angle = (i / 12) * Math.PI * 2;
            let distance = 100 + Math.random() * 50;
            firework.style.setProperty("--x", Math.cos(angle) * distance + "px");
            firework.style.setProperty("--y", Math.sin(angle) * distance + "px");
            
            celebration.appendChild(firework);
            
            setTimeout(function() {
                firework.remove();
            }, 1000);
        }
    }
    
    // Close message button
    closeMessageBtn.addEventListener("click", function() {
        selectionMessage.style.display = "none";
        messageOverlay.style.display = "none";
        resetBtn.style.display = "block";
    });
    
    // Reset button
    resetBtn.addEventListener("click", function() {
        kicks = 0;
        goals = 0;
        gameActive = true;
        kicksCounter.innerText = "0";
        goalsCounter.innerText = "0";
        feedback.innerText = "¡Tira Ahora!";
        feedback.style.fontSize = "";
        feedback.classList.remove("goal-font", "saved-font");
        resetBtn.style.display = "none";
        goalkeeperQuestion.style.display = "none";
        selectionMessage.style.display = "none";
        messageOverlay.style.display = "none";
        enableButtons();
        
        // Reset animations
        soccerBall.classList.remove("center-shoot", "left-shoot", "right-shoot","bottom-left-shoot","bottom-right-shoot","bottom-center-shoot");
        goalKeeper.classList.remove("goalkeeper-jump-left", "goalkeeper-jump-right", "goalkeeper-jump-center","goalkeeper-jump-bottom-left","goalkeeper-jump-bottom-right","goalkeeper-jump-bottom-center", "happy-face");
    });

    //checks collision once the animation ended
    soccerBall.addEventListener("animationend", function () {
        checkCollision();
    })
    
    //display shooting when the ball is going to the net
    soccerBall.addEventListener("animationstart", function () {
        feedback.classList.remove("goal-font", "saved-font")
        feedback.innerHTML = "tirando"
    })

}
