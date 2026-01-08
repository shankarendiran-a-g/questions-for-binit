// script.js - JavaScript file for Garbage Recycling Quiz

let score = 0;
let answered = {};
let mod1Complete = false;
let mod2Complete = false;
let mod3Complete = false;

function startQuiz() {
    document.getElementById('home').style.display = 'none';
    document.getElementById('mod1').style.display = 'block';
}

function check(module, question, correct) {
    let id = module + '-' + question;
    if(answered[id]) return;
    answered[id] = true;
    
    let feedback = document.getElementById('f' + id);
    if(correct) {
        score++;
        feedback.innerHTML = '<div style="background:#d4edda;padding:10px;border-radius:5px;color:#155724;font-weight:bold;">✓ CORRECT!</div>';
    } else {
        feedback.innerHTML = '<div style="background:#f8d7da;padding:10px;border-radius:5px;color:#721c24;font-weight:bold;">✗ INCORRECT</div>';
    }
    
    document.getElementById('score').innerText = score;
    
    let modComplete = Object.values(answered).filter((k,i) => Math.floor(i/5) === module-1).length === 5;
    if(modComplete) {
        if(module === 1) { 
            mod1Complete = true; 
            document.getElementById('btn1').disabled = false; 
            document.getElementById('btn1').style.background = '#27ae60'; 
            document.getElementById('btn1').style.color = 'white'; 
            document.getElementById('btn1').style.cursor = 'pointer'; 
        }
        if(module === 2) { 
            mod2Complete = true; 
            document.getElementById('btn2').disabled = false; 
            document.getElementById('btn2').style.background = '#27ae60'; 
            document.getElementById('btn2').style.color = 'white'; 
            document.getElementById('btn2').style.cursor = 'pointer'; 
        }
        if(module === 3) { 
            mod3Complete = true; 
            document.getElementById('btn3').disabled = false; 
            document.getElementById('btn3').style.background = '#27ae60'; 
            document.getElementById('btn3').style.color = 'white'; 
            document.getElementById('btn3').style.cursor = 'pointer'; 
        }
    }
}

function nextModule(num) {
    if(num === 2 && !mod1Complete) return;
    if(num === 3 && !mod2Complete) return;
    if(num === 4 && !mod3Complete) return;
    
    document.getElementById('mod' + (num-1)).style.display = 'none';
    document.getElementById('mod' + num).style.display = 'block';
    document.getElementById('current').innerText = 'Module ' + num;
    
    if(num === 4) document.getElementById('final-score').innerText = score;
}