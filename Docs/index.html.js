<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>cl</title>
<meta name="theme-color" content="#0f1b2d">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="bar">
  <h1 class="logo">cl</h1>
  <div id="who" hidden><span id="name"></span><button id="out" class="ghost">Se déconnecter</button></div>
</header>

<main>
  <section id="auth" class="card" hidden>
    <h2 id="auth-title">Connexion</h2>
    <input id="a-name" placeholder="Nom affiché" autocomplete="nickname" hidden>
    <input id="a-mail" type="email" placeholder="E-mail" autocomplete="email">
    <input id="a-pass" type="password" placeholder="Mot de passe (6 caractères min.)" autocomplete="current-password">
    <p id="a-err" class="err" role="alert"></p>
    <button id="a-go">Se connecter</button>
    <button id="a-google" class="ghost">Continuer avec Google</button>
    <button id="a-switch" class="link">Pas de compte ? Créer un compte</button>
  </section>

  <section id="app" hidden>
    <form id="composer" class="card">
      <textarea id="c-text" maxlength="1000" placeholder="Quoi de neuf ?" required></textarea>
      <input id="c-img" type="url" placeholder="Lien d'une image (facultatif)">
      <button>Publier</button>
    </form>
    <div id="feed" aria-live="polite"></div>
    <p id="empty" class="muted" hidden>Aucune publication. Écrivez la première.</p>
  </section>
</main>
<script type="module" src="app.js"></script>
</body>
</html>
