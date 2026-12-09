// Plak hier de firebaseConfig uit Firebase (Project settings > Your apps).
// Leeg laten = lokale testmodus (gegevens enkel op dit toestel).
window.FIREBASE_CONFIG = {};

// Optioneel voor de live camera via 4G/5G: TURN-server (bv. gratis tier van Metered of Cloudflare).
// window.ICE_SERVERS = [{urls:'stun:stun.l.google.com:19302'},{urls:'turn:JOUW-SERVER:3478',username:'...',credential:'...'}];

// Rijders met foto's (voorgeladen)
window.PRESET = {drivers:[
 {id:'d1',name:'Sil',color:'#2a7bff',photo:'img/riders/sil-card.jpg',full:'img/riders/sil-full.jpg',avatar:'img/riders/sil-av.jpg'},
 {id:'d2',name:'Arne',color:'#f5c542',photo:'img/riders/arne-card.jpg',full:'img/riders/arne-full.jpg',avatar:'img/riders/arne-av.jpg'},
 {id:'d3',name:'Brendy',color:'#ff4d6d',photo:'img/riders/brendy-card.jpg',full:'img/riders/brendy-full.jpg',avatar:'img/riders/brendy-av.jpg'}]};
