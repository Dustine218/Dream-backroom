function Verifypaswd() {
    const text = document.getElementById("pass").value;
   

    if (text === "Et si on rêvait ?" ) {
        window.location.href = "../html/stage_6.html";
    } else {
        alert("AHAHAHAH, tu n'as pas trouvé le mot de passe, tu es vraiment nul ! Recommence !");
    }
}