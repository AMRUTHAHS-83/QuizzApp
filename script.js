const questions=[//contains array of objects key value pair
    {//this is 0th index, to access qustion questions[0].question
        question:"Which is the largest animal in the world?",
        answers:[
            {text:"Shark",correct:false},
            {text:"Blue Whale",correct:true},
            {text:"Elephant",correct:false},
            {text:"giraffee",correct:false},

        ]
    },
    {//this is 1st index
        question:"Which is the smallest country in the world?",
        answers:[
            {text:"Vatican city",correct:true},
            {text:"Bhutan",correct:false},
            {text:"Nepal",correct:false},
            {text:"Srilanka",correct:false},
        ]

    },
    {//this is 2nd index
        question:"Which is the largest desert in the world?",
        answers:[
            {text:"Arabian",correct:false},
            {text:"Thar",correct:false},
            {text:"Sahara",correct:false},
            {text:"Anratctica",correct:true},
        ]

    },
    {//this is 3rd index
        question:"Which is the smallest continent in the world?",
        answers:[
            {text:"Asia",correct:false},
            {text:"Australia",correct:true},
            {text:"Africa",correct:false},
            {text:"Antarctica",correct:false},
        ]
    }
    



];
const questionelement=document.getElementById("question");
const answerbutton=document.getElementById("answers");
const nextbutton=document.getElementById("next-btn");//dom takes id only 
const timerelement=document.getElementById("timer");
 
let currentquestionindex=0;
let score=0;
let timerInterval=null;
let remainingTime=0;
const SECONDS_PER_QUESTION=30;
function startquiz()
{
    currentquestionindex=0;
    score=0;
    nextbutton.innerHTML="Next";//after one question compltete it has to show next
    showquestion();


}
function showquestion()
{
    resetstate();//purpose is to clean up the old question's answers before showing new question
    let currentquestion=questions[currentquestionindex];//assigning 0th index to first question
    let questionno=currentquestionindex+1;//because question number starts from 1
    questionelement.innerHTML=questionno+". "+currentquestion.question//questions.question because of array of objects accessed using .operator
    //here we are updating the questions the new html content goes here
    currentquestion.answers.forEach(answer=>//loop through every answer in that array,and in cuurent questions goes to the inner array of answers
    {
        const button=document.createElement("button");//create a button tag and store in button
        button.innerHTML=answer.text;//it adds the answers in inner html
        button.classList.add("btn");//here we are adding class name for button "btn"
        answerbutton.appendChild(button);
        if(answer.correct)//if it is true,answer is an object from answers array
        {
            button.dataset.correct=answer.correct;//keeps the correct answer info inside button itself
        }
        button.addEventListener("click",selectanswer);//else part
    });
    // start 30s countdown for this question
    startTimer();
}
function resetstate()//reset the previous options to none
{
    nextbutton.style.display="none";
    clearInterval(timerInterval);
    timerInterval=null;
    if(timerelement){
        timerelement.textContent="00:30";
        timerelement.classList.remove('danger');
    }
    while(answerbutton.firstChild)
    {
        answerbutton.removeChild(answerbutton.firstChild);
    }
}
function selectanswer(e)//it takes each value correct and check
{
    const selectbutton=e.target;
    const iscorrect=selectbutton.dataset.correct==='true';//it checks if the selected button answer is true
    if(iscorrect)
    {
        selectbutton.classList.add("correct"); //if it is correct it add tthe classname correct
        score++;
    }
    else
    {
        selectbutton.classList.add("incorrect");//here  it add the classname "incorrect" by using these we can add the css property to it
    }
    Array.from(answerbutton.children).forEach(button=>
    {
        if(button.dataset.correct==='true')
        {
            button.classList.add("correct");
        }
        button.disabled=true;//this is else part if the answer is true it disbale the  working of the button 

    });
    nextbutton.style.display="block";//That line is simply showing your "Next" button after it was hidden.
    clearInterval(timerInterval);
}
nextbutton.addEventListener("click",()=>
{
    if(currentquestionindex<questions.length)
    {
        handleNextbutton();
    }
    else
    {
        startquiz();//again start the quiz it it exceeds the length of the questions
    }
});
function handleNextbutton()
{
    currentquestionindex++;
    if(currentquestionindex<questions.length)
    {
        showquestion();//shows the next question
    }
    else
    {
        showscore();//after all the questions display the score
    }
}
function showscore()
{
    resetstate();//reset the questions
    questionelement.innerHTML=`You scored ${score} out of ${questions.length}`;
    nextbutton.innerHTML="Play Again";
    nextbutton.style.display="block";
}
function startTimer(){
    remainingTime=SECONDS_PER_QUESTION;
    updateTimerUI();
    clearInterval(timerInterval);
    timerInterval=setInterval(()=>{
        remainingTime--;
        updateTimerUI();
        // when <=10s remain (i.e., after 20s), turn red
        if(timerelement){
            if(remainingTime<=10){
                timerelement.classList.add('danger');
            } else {
                timerelement.classList.remove('danger');
            }
        }
        if(remainingTime<=0){
            clearInterval(timerInterval);
            // time's up -> reveal correct answer and lock options, wait for user to hit Next
            Array.from(answerbutton.children).forEach((button)=>{
                if(button.dataset.correct==='true'){
                    button.classList.add('correct');
                }
                button.disabled=true;
            });
            nextbutton.style.display="block";
        }
    },1000);
}
function updateTimerUI(){
    if(!timerelement){return;}
    const mm=Math.floor(remainingTime/60);
    const ss=remainingTime%60;
    timerelement.textContent=`${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;
}
startquiz();