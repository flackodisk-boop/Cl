import { auth, db } from "./firebase.js";
import {
  onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  updateProfile, signOut, GoogleAuthProvider, signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  collection, addDoc, query, orderBy, limit, onSnapshot, doc, updateDoc,
  deleteDoc, arrayUnion, arrayRemove, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const $ = id => document.getElementById(id);
const posts = collection(db, "posts");
let user = null, signup = false, unsub = null;

const MSG = {
  "auth/invalid-credential": "E-mail ou mot de passe incorrect.",
  "auth/email-already-in-use": "Cet e-mail est déjà utilisé.",
  "auth/weak-password": "Mot de passe trop court (6 caractères min.).",
  "auth/invalid-email": "Adresse e-mail invalide.",
  "auth/operation-not-allowed": "Ce mode de connexion n'est pas activé dans Firebase.",
  "auth/unauthorized-domain": "Domaine non autorisé : ajoutez-le dans Firebase > Authentication > Paramètres."
};
const showErr = e => { $("a-err").textContent = MSG[e.code] || e.message; };

function setMode(s) {
  signup = s;
  $("auth-title").textContent = s ? "Créer un compte" : "Connexion";
  $("a-go").textContent = s ? "Créer mon compte" : "Se connecter";
  $("a-switch").textContent = s ? "Déjà un compte ? Se connecter" : "Pas de compte ? Créer un compte";
  $("a-name").hidden = !s;
  $("a-err").textContent = "";
}
$("a-switch").onclick = () => setMode(!signup);

$("a-go").onclick = async () => {
  $("a-err").textContent = "";
  const mail = $("a-mail").value.trim(), pass = $("a-pass").value;
  try {
    if (signup) {
      const name = $("a-name").value.trim() || mail.split("@")[0];
      const { user: u } = await createUserWithEmailAndPassword(auth, mail, pass);
      await updateProfile(u, { displayName: name });
      $("name").textContent = name;
    } else {
      await signInWithEmailAndPassword(auth, mail, pass);
    }
  } catch (e) { showErr(e); }
};
$("a-google").onclick = () => signInWithPopup(auth, new GoogleAuthProvider()).catch(showErr);
$("out").onclick = () => signOut(auth);

onAuthStateChanged(auth, u => {
  user = u;
  $("auth").hidden = !!u;
  $("app").hidden = !u;
  $("who").hidden = !u;
  if (unsub) { unsub(); unsub = null; }
  if (u) {
    $("name").textContent = u.displayName || u.email;
    unsub = onSnapshot(query(posts, orderBy("createdAt", "desc"), limit(50)), render, e => {
      $("feed").textContent = "Lecture impossible : vérifiez les règles Firestore. (" + e.code + ")";
    });
  } else { $("feed").replaceChildren(); }
});

$("composer").onsubmit = async ev => {
  ev.preventDefault();
  const text = $("c-text").value.trim();
  if (!text) return;
  const img = $("c-img").value.trim();
  await addDoc(posts, {
    uid: user.uid, author: user.displayName || user.email,
    text, img: /^https:\/\//.test(img) ? img : "",
    likes: [], comments: [], createdAt: serverTimestamp()
  });
  ev.target.reset();
};

const el = (tag, cls, txt) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (txt != null) n.textContent = txt;
  return n;
};
const when = ts => ts ? ts.toDate().toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }) : "à l'instant";

function render(snap) {
  const open = new Set([...document.querySelectorAll(".comments:not([hidden])")].map(n => n.closest(".post").dataset.id));
  $("empty").hidden = !snap.empty;
  $("feed").replaceChildren(...snap.docs.map(d => post(d.id, d.data(), open.has(d.id))));
}

function post(id, p, open) {
  const card = el("article", "card post");
  card.dataset.id = id;
  const head = el("header");
  head.append(el("b", "", p.author), el("time", "", when(p.createdAt)));
  card.append(head, el("p", "", p.text));
  if (p.img) { const i = el("img"); i.src = p.img; i.alt = ""; i.loading = "lazy"; i.referrerPolicy = "no-referrer"; card.append(i); }

  const ref = doc(db, "posts", id);
  const liked = p.likes.includes(user.uid);
  const acts = el("div", "actions");
  const like = el("button", liked ? "on" : "", `J'aime · ${p.likes.length}`);
  like.onclick = () => updateDoc(ref, { likes: liked ? arrayRemove(user.uid) : arrayUnion(user.uid) });
  const com = el("button", "", `Commenter · ${p.comments.length}`);
  acts.append(like, com);
  if (p.uid === user.uid) {
    const del = el("button", "", "Supprimer");
    del.onclick = () => confirm("Supprimer cette publication ?") && deleteDoc(ref);
    acts.append(del);
  }

  const box = el("div", "comments");
  box.hidden = !open;
  p.comments.forEach(c => { const r = el("div"); r.append(el("b", "", c.author), c.text); box.append(r); });
  const form = el("form", "cform");
  const inp = el("input"); inp.placeholder = "Votre commentaire"; inp.maxLength = 300; inp.required = true;
  form.append(inp, el("button", "", "Envoyer"));
  form.onsubmit = ev => {
    ev.preventDefault();
    updateDoc(ref, { comments: arrayUnion({ uid: user.uid, author: user.displayName || user.email, text: inp.value.trim(), at: Date.now() }) });
  };
  box.append(form);
  com.onclick = () => { box.hidden = !box.hidden; };
  card.append(acts, box);
  return card;
}
