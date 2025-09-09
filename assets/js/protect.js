(function(){
  try{
    const s = JSON.parse(sessionStorage.getItem('wsuSession')||'null');
    const page = location.pathname.split('/').pop().toLowerCase();
    const publicPages = ['login.html','register.html','forgot-password.html'];
    if(!s && !publicPages.includes(page)){
      sessionStorage.setItem('redirectAfterLogin', location.href);
      location.href='login.html';
    }
  }catch(e){
    console.error(e); location.href='login.html';
  }
})();