function Verifypaswd() {
    const real = document.getElementById("pass").value;
    const verif = document.getElementById("username").value;
    const messageEl = document.getElementById("message");
   
    if (verif === real) {
        window.location.href = "stage_6.html";
        return true;
    } else {
        if (messageEl) messageEl.textContent = "AHAHAH, tu t'es trompé !, réfléchis un peu avant d'agir !";
        return false;
    }
}