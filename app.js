const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Connexion réussie !");

    // Redirection vers accueil
    window.location.href = "accueil.html";

});