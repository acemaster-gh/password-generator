// 1. STATE VARIABLE
 
const state = {
    passwordLength: 8,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
    generatedPassword:"",

}



// 2. DOM SELECTORS

const DOM = {
    characterLength: document.querySelector('#length'),
    lengthDisplay: document.querySelector('#length-display'),   
    checkboxUppercase: document.querySelector('#uppercase'),
    checkboxLowercase: document.querySelector('#lowercase'),
    checkboxNumbers: document.querySelector('#numbers'),
    checkboxSymbols: document.querySelector('#symbols'),
    generatedPassword: document.querySelector('#password'),
    generateBtn: document.querySelector('#generate-password'),
    copyBtn: document.querySelector('#copy-password'),
    darkModeBtn: document.querySelector('#dark-mode'),

}

// 3. FUNCTIONS 


    
function generatePassword() {



  // CHARACTER POOL 

  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers   = '0123456789';
  const symbols   = '!@#$%^&*()_+-=[]{}';


  // CHARACTER SELECTION SWITCH 

let allowedChars = "";

  if (state.includeUppercase) { allowedChars += uppercase };
  if (state.includeLowercase) { allowedChars += lowercase };
  if (state.includeNumbers) { allowedChars += numbers };
  if (state.includeSymbols) { allowedChars += symbols };

  // IF NO BOXES ARE CHECKED 

if (allowedChars === "" ) { DOM.generatedPassword.innerText = "Select an option!"; return;   }

  // PASSWORD GENERATE LOOP 

    let password = "";
    for (let i = 0; i < state.passwordLength; i++) {

        const randomIndex = Math.floor(Math.random() * allowedChars.length );
        password += allowedChars[randomIndex];  
    }

     state.generatedPassword = password;
 render();


}
    // RENDER FUNCTION
function render() {
  DOM.lengthDisplay.textContent = state.passwordLength;
 
  if(state.generatedPassword !== ""){
     DOM.generatedPassword.textContent = state.generatedPassword;
  }

}

function copyPassword() {
  navigator.clipboard.writeText(state.generatedPassword);
}


// 4. EVENT LISTENER
DOM.generateBtn.addEventListener('click', generatePassword);
DOM.copyBtn.addEventListener('click', copyPassword);

     
DOM.characterLength.addEventListener('input', () => {
  state.passwordLength = Number(DOM.characterLength.value);
  render();
  });

  // CHECKBOX STATE CHECKED
DOM.checkboxUppercase.addEventListener('change', () => {
  state.includeUppercase = DOM.checkboxUppercase.checked;
});

DOM.checkboxLowercase.addEventListener('change', () => {
  state.includeLowercase = DOM.checkboxLowercase.checked;
});
DOM.checkboxNumbers.addEventListener('change', () => {
  state.includeNumbers = DOM.checkboxNumbers.checked;
});
DOM.checkboxSymbols.addEventListener('change', () => {
  state.includeSymbols = DOM.checkboxSymbols.checked;
});

//  DARK MODE

DOM.darkModeBtn.addEventListener('click', () => {
  //toggle dark mode
  document.body.classList.toggle('dark-mode');

  //this changes the text of the button 

  if (document.body.classList.contains('dark-mode')) {
    DOM.darkModeBtn.innerText = "Light Mode";          
  } else {
    DOM.darkModeBtn.innerText = "Dark Mode";
  }

});




// 5. RENDER CALL

render();