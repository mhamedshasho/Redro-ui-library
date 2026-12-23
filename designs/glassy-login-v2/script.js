const panel=document.getElementById('authPanel');
const form=document.getElementById('authForm');
const title=document.getElementById('formTitle');
const subtitle=document.getElementById('formSubtitle');
const switchText=document.getElementById('switchText');
const switchMode=document.getElementById('switchMode');
const welcomeTitle=document.getElementById('welcomeTitle');
const welcomeCopy=document.getElementById('welcomeCopy');
const welcomeAction=document.getElementById('welcomeAction');
const submitButton=document.getElementById('submitButton');
const message=document.getElementById('formMessage');
const password=document.getElementById('password');
const togglePassword=document.getElementById('togglePassword');
const nameInput=document.getElementById('name');
let mode='login';
function setMode(nextMode){
 mode=nextMode;
 const signup=mode==='signup';
 panel.classList.toggle('auth-signup',signup);
 title.textContent=signup?'Create account':'Login';
 subtitle.textContent=signup?'Add your details to get started.':'Enter your details to continue.';
 switchText.textContent=signup?'Already have an account?':"Don't have an account?";
 switchMode.textContent=signup?'Login':'Sign up';
 welcomeTitle.innerHTML=signup?'WELCOME<br>ABOARD!':'HELLO,<br>FRIEND!';
 welcomeCopy.textContent=signup?'Create your account and make this space yours.':'Enter your personal details and start your journey with us.';
 welcomeAction.innerHTML=signup?'Back to login <span>→</span>':'Create account <span>→</span>';
 submitButton.innerHTML=(signup?'Create account':'Login')+' <span>→</span>';
 password.autocomplete=signup?'new-password':'current-password';
 message.textContent='';
}
switchMode.addEventListener('click',()=>setMode(mode==='login'?'signup':'login'));
welcomeAction.addEventListener('click',()=>setMode(mode==='login'?'signup':'login'));
togglePassword.addEventListener('click',()=>{
 const show=password.type==='password';
 password.type=show?'text':'password';
 togglePassword.setAttribute('aria-label',show?'Hide password':'Show password');
});
document.getElementById('forgot').addEventListener('click',()=>{
 message.textContent='Password reset is a demo. Connect your authentication provider to enable it.';
});
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(!form.reportValidity())return;
 message.textContent=mode==='signup'?'Demo only: connect an authentication service to create accounts.':'Demo only: connect an authentication service to sign in.';
});
