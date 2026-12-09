// Plak hier de firebaseConfig uit Firebase (Project settings > Your apps).
// Leeg laten = lokale testmodus (gegevens enkel op dit toestel).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDAi2qVko8g0B__lacsgdPn440M-RJinsI",
  authDomain: "e36-trackclub.firebaseapp.com",
  projectId: "e36-trackclub",
  storageBucket: "e36-trackclub.firebasestorage.app",
  messagingSenderId: "97867606235",
  appId: "1:97867606235:web:eb74b2ae7c0bbc6ad184fe"
};

// TURN-server (Metered, account verloovesil@gmail.com, gratis 20GB = standard.relay) voor de live camera via 4G/5G.
window.ICE_SERVERS = [
  {urls:'stun:stun.relay.metered.ca:80'},
  {urls:'turn:standard.relay.metered.ca:80',username:'740a515c4ea4ab987fe2157f',credential:'4uBbQzLk6KdHQ+m7'},
  {urls:'turn:standard.relay.metered.ca:80?transport=tcp',username:'740a515c4ea4ab987fe2157f',credential:'4uBbQzLk6KdHQ+m7'},
  {urls:'turn:standard.relay.metered.ca:443',username:'740a515c4ea4ab987fe2157f',credential:'4uBbQzLk6KdHQ+m7'},
  {urls:'turns:standard.relay.metered.ca:443?transport=tcp',username:'740a515c4ea4ab987fe2157f',credential:'4uBbQzLk6KdHQ+m7'},
  {urls:'turn:global.relay.metered.ca:80',username:'740a515c4ea4ab987fe2157f',credential:'4uBbQzLk6KdHQ+m7'},
  {urls:'turns:global.relay.metered.ca:443?transport=tcp',username:'740a515c4ea4ab987fe2157f',credential:'4uBbQzLk6KdHQ+m7'}
];

// Rijders met foto's (voorgeladen)
window.PRESET = {drivers:[
 {id:'d1',name:'Sil',color:'#2a7bff',photo:'img/riders/sil-card.jpg',full:'img/riders/sil-full.jpg',avatar:'img/riders/sil-av.jpg'},
 {id:'d2',name:'Arne',color:'#f5c542',photo:'img/riders/arne-card.jpg',full:'img/riders/arne-full.jpg',avatar:'img/riders/arne-av.jpg'},
 {id:'d3',name:'Brendy',color:'#ff4d6d',photo:'img/riders/brendy-card.jpg',full:'img/riders/brendy-full.jpg',avatar:'img/riders/brendy-av.jpg'}]};
