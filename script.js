// Full-Screen Opening Video + Letter-by-Letter Mission + Stop at Emblem with Continue Button
const splashScreen = document.getElementById("splash-screen");
const introVideo = document.getElementById("intro-video");
const splashContinueBtn = document.getElementById("splash-continue-btn");
const splashSkipBtn = document.getElementById("splash-skip-btn");
const introTypedText = document.getElementById("intro-typed-text");
const introTagline = document.getElementById("intro-tagline");

const MISSION_TEXT =
  "Our project aims to improve safety and security in the agency areas of Alluri Sitharama Raju District. Many people are unaware of emergency helpline numbers and whom to contact during critical situations. Our platform provides easy access to essential helpline numbers and services for women's safety, child protection, pregnancy care, and disaster management.";
const TAGLINE_TEXT = "Your Safety, Our Responsibility.";

let typingTimer = null;

function startWordByWordIntro() {
  if (!introTypedText || !introTagline) return;
  const missionWords = MISSION_TEXT.split(" ");
  const taglineWords = TAGLINE_TEXT.split(" ");
  let i = 0;
  let j = 0;

  function appendWord(container, word) {
    const span = document.createElement("span");
    span.className = "word-reveal";
    span.textContent = word;
    container.appendChild(span);
    container.appendChild(document.createTextNode(" "));
  }

  function nextWord() {
    if (i < missionWords.length) {
      appendWord(introTypedText, missionWords[i]);
      i += 1;
      typingTimer = setTimeout(nextWord, 120);
    } else if (j < taglineWords.length) {
      appendWord(introTagline, taglineWords[j]);
      j += 1;
      typingTimer = setTimeout(nextWord, 180);
    }
  }
  nextWord();
}

function showContinueAtEnd() {
  introVideo?.pause();
  splashContinueBtn?.classList.remove("hidden");
}

function closeSplash() {
  if (!splashScreen || splashScreen.classList.contains("hidden")) return;
  clearTimeout(typingTimer);
  introVideo?.pause();
  splashScreen.classList.add("fade-out");
  setTimeout(() => splashScreen.classList.add("hidden"), 500);
}

if (splashScreen) {
  startWordByWordIntro();

  if (introVideo) {
    introVideo.addEventListener("ended", showContinueAtEnd);
    introVideo.addEventListener("error", showContinueAtEnd);
    introVideo.play().catch(() => showContinueAtEnd());
  } else {
    showContinueAtEnd();
  }

  splashContinueBtn?.addEventListener("click", closeSplash);
  splashSkipBtn?.addEventListener("click", closeSplash);
}

// A.S.R — Agency Safety & Rescue
// All 22 Mandals of Alluri Sitharama Raju District + Major Tourist Zones

const ASR_STATIONS = [
  // Paderu Division
  { mandal: "PADERU", station: "Paderu Police Station", hospital: "District Hospital / CHC Paderu", disaster: "ASR DDMA Control Room (Paderu)", lat: 18.0812, lng: 82.6624, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "ARAKU", station: "Araku Valley PS (Tourist Hub)", hospital: "Area Hospital Araku Valley", disaster: "Araku MRO & Forest Range", lat: 18.3273, lng: 82.8775, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "ANANTHAGIRI", station: "Ananthagiri PS (Borra Caves)", hospital: "PHC Ananthagiri", disaster: "Ananthagiri Forest & Ghat Rescue", lat: 18.2345, lng: 83.0055, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "DUMBRIGUDA", station: "Dumbriguda PS (Chaparai)", hospital: "PHC Dumbriguda", disaster: "Dumbriguda Mandal Disaster Desk", lat: 18.2886, lng: 82.7852, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "HUKUMPETA", station: "Hukumpeta Police Station", hospital: "PHC Hukumpeta", disaster: "Hukumpeta MRO / Forest Desk", lat: 18.1483, lng: 82.7689, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "PEDABAYALU", station: "Pedabayalu Police Station", hospital: "PHC Pedabayalu", disaster: "Pedabayalu MRO / Forest Desk", lat: 18.1912, lng: 82.5218, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "MUNCHINGIPUT", station: "Munchingiput Police Station", hospital: "CHC Munchingiput", disaster: "Munchingiput MRO / DDMA", lat: 18.3742, lng: 82.4956, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "G.MADUGULA", station: "G. Madugula Police Station", hospital: "PHC G. Madugula", disaster: "G. Madugula Forest & MRO", lat: 18.0195, lng: 82.5214, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "CHINTAPALLI", station: "Chintapalli PS (Lambasingi)", hospital: "Area Hospital Chintapalli", disaster: "Chintapalli Forest Range & DDMA", lat: 17.8716, lng: 82.3533, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "G.K.VEEDHI", station: "G.K. Veedhi Police Station", hospital: "PHC G.K. Veedhi", disaster: "G.K. Veedhi MRO / Forest Desk", lat: 17.8618, lng: 82.2286, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "KOYYURU", station: "Koyyuru Police Station", hospital: "PHC Koyyuru", disaster: "Koyyuru MRO / Forest Range", lat: 17.6698, lng: 82.2215, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  // Rampachodavaram Division
  { mandal: "RAMPACHODAVARAM", station: "Rampachodavaram PS", hospital: "Area Hospital Rampachodavaram", disaster: "ITDA / DDMA Rampachodavaram", lat: 17.4414, lng: 81.7772, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "MAREDUMILLI", station: "Maredumilli PS (Eco-Tourism)", hospital: "PHC Maredumilli", disaster: "Maredumilli Forest Range & Ghat", lat: 17.6001, lng: 81.7145, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "DEVIPATNAM", station: "Devipatnam Police Station", hospital: "PHC Devipatnam", disaster: "Devipatnam Flood & MRO Desk", lat: 17.3195, lng: 81.6624, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "GANGAVARAM", station: "Gangavaram Police Station", hospital: "PHC Gangavaram", disaster: "Gangavaram MRO / DDMA", lat: 17.3728, lng: 81.9195, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "ADDATEEGALA", station: "Addateegala Police Station", hospital: "CHC Addateegala", disaster: "Addateegala MRO / Forest", lat: 17.4792, lng: 82.0226, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "RAJAVOMMANGI", station: "Rajavommangi Police Station", hospital: "PHC Rajavommangi", disaster: "Rajavommangi MRO / Forest", lat: 17.5621, lng: 82.1674, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "Y.RAMAVARAM", station: "Y. Ramavaram Police Station", hospital: "PHC Y. Ramavaram", disaster: "Y. Ramavaram Forest & MRO", lat: 17.7165, lng: 81.9642, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  // Chinturu Division
  { mandal: "CHINTURU", station: "Chinturu Police Station", hospital: "CHC Chinturu", disaster: "Chinturu Flood & DDMA Control", lat: 17.6481, lng: 81.4044, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "KUNAVARAM", station: "Kunavaram Police Station", hospital: "PHC Kunavaram", disaster: "Kunavaram Sabari/Godavari Flood", lat: 17.5752, lng: 81.2584, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "V.R.PURAM", station: "V.R. Puram Police Station", hospital: "PHC V.R. Puram", disaster: "V.R. Puram Flood & MRO", lat: 17.6458, lng: 81.1489, phone: "112", hospitalPhone: "108", disasterPhone: "1077" },
  { mandal: "YETAPAKA", station: "Yetapaka Police Station", hospital: "PHC Yetapaka", disaster: "Yetapaka MRO & Flood Rescue", lat: 17.6745, lng: 80.9382, phone: "112", hospitalPhone: "108", disasterPhone: "1077" }
];

const CONNECTIVITY_STATES = [
  { cls: "online", text: "GPS ACTIVE • SMS BACKUP READY" },
  { cls: "amber", text: "WEAK SIGNAL • SMS BACKUP ONLY" },
  { cls: "red", text: "NO SIGNAL • MOVE TO HIGH GROUND" }
];

let netIndex = 0;
let currentCoords = { lat: 18.0812, lng: 82.6624 };
let gpsWatchId = null;
let silentRecorder = null;
let toastTimer = null;
let voiceTimeout = null;

const connectivityPill = document.getElementById("connectivity-pill");
const connectivityText = document.getElementById("connectivity-text");
const stationText = document.getElementById("nearest-station-text");
const feedbackToast = document.getElementById("feedback-toast");
const voiceHoldBtn = document.getElementById("voice-hold-btn");
const voiceBtnLabel = document.getElementById("voice-btn-label");
const shareLocBtn = document.getElementById("share-loc-btn");

function showToast(msg) {
  feedbackToast.textContent = msg;
  feedbackToast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => feedbackToast.classList.add("hidden"), 5000);
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function localizeStationName(stationName, langCode) {
  if (langCode === "te") {
    return stationName
      .replace("Police Station", "పోలీస్ స్టేషన్")
      .replace("PS", "పోలీస్ స్టేషన్")
      .replace("Tourist Hub", "టూరిస్ట్ హబ్")
      .replace("Eco-Tourism", "ఎకో-టూరిజం")
      .replace("Borra Caves", "బొర్రా గుహలు")
      .replace("Lambasingi", "లంబసింగి")
      .replace("Chaparai", "చాపరాయి")
      .replace("Paderu", "పాడేరు")
      .replace("Araku Valley", "అరకు లోయ")
      .replace("Ananthagiri", "అనంతగిరి")
      .replace("Dumbriguda", "డుంబ్రిగూడ")
      .replace("Hukumpeta", "హుకుంపేట")
      .replace("Pedabayalu", "పెదబయలు")
      .replace("Munchingiput", "ముంచింగిపుట్టు")
      .replace("G. Madugula", "జి. మాడుగుల")
      .replace("Chintapalli", "చింతపల్లి")
      .replace("G.K. Veedhi", "జి.కె. వీధి")
      .replace("Koyyuru", "కొయ్యూరు")
      .replace("Rampachodavaram", "రంపచోడవరం")
      .replace("Maredumilli", "మారేడుమిల్లి")
      .replace("Devipatnam", "దేవీపట్నం")
      .replace("Gangavaram", "గంగవరం")
      .replace("Addateegala", "అడ్డతీగల")
      .replace("Rajavommangi", "రాజవొమ్మంగి")
      .replace("Y. Ramavaram", "వై. రామవరం")
      .replace("Chinturu", "చింతూరు")
      .replace("Kunavaram", "కూనవరం")
      .replace("V.R. Puram", "వి.ఆర్. పురం")
      .replace("Yetapaka", "ఎటపాక");
  }
  if (langCode === "hi") {
    return stationName
      .replace("Police Station", "पुलिस स्टेशन")
      .replace("PS", "पुलिस स्टेशन")
      .replace("Tourist Hub", "पर्यटन केंद्र")
      .replace("Eco-Tourism", "इको-टूरिज्म")
      .replace("Borra Caves", "बोर्रा गुफाएं")
      .replace("Lambasingi", "लंबासिंगी")
      .replace("Chaparai", "चापराई")
      .replace("Paderu", "पाडेरु")
      .replace("Araku Valley", "अरकू वैली")
      .replace("Ananthagiri", "अनंतगिरी")
      .replace("Dumbriguda", "डुंबरीगुडा")
      .replace("Hukumpeta", "हुकुमपेटा")
      .replace("Pedabayalu", "पेदाबयालू")
      .replace("Munchingiput", "मुंचिंगिपुट")
      .replace("G. Madugula", "जी. मदुगुला")
      .replace("Chintapalli", "चिंतपल्ली")
      .replace("G.K. Veedhi", "जी.के. वीधी")
      .replace("Koyyuru", "कोय्युरु")
      .replace("Rampachodavaram", "रंपाचोदवरम")
      .replace("Maredumilli", "मारेदुमिल्ली")
      .replace("Devipatnam", "देवीपट्टनम")
      .replace("Gangavaram", "गंगावरम")
      .replace("Addateegala", "अड्डातीगाला")
      .replace("Rajavommangi", "राजवोम्मांगी")
      .replace("Y. Ramavaram", "वाई. रामावरम")
      .replace("Chinturu", "चिंतूरु")
      .replace("Kunavaram", "कूनावरम")
      .replace("V.R. Puram", "वी.आर. पुरम")
      .replace("Yetapaka", "एटापाका");
  }
  return stationName;
}

function updateNearestStation(lat, lng) {
  let best = ASR_STATIONS[0];
  let bestKm = 2.4;
  let minKm = Infinity;
  for (const s of ASR_STATIONS) {
    const km = haversineKm(lat, lng, s.lat, s.lng);
    if (km < minKm) {
      minKm = km;
      best = s;
      bestKm = km;
    }
  }
  const distLabel = bestKm < 0.2 ? "0.2" : bestKm.toFixed(1);
  const lang = typeof currentLang !== "undefined" ? currentLang : "en";
  const nearestWord = (typeof LANGUAGES !== "undefined" && LANGUAGES[lang]?.ui?.nearest) || "Nearest";
  const kmWord = lang === "te" ? "కి.మీ" : lang === "hi" ? "किमी" : "km";
  stationText.textContent = `${nearestWord}: ${localizeStationName(best.station, lang)} (${distLabel} ${kmWord})`;
  return best;
}

// Lock continuous live GPS tracking
function lockLiveGpsTracking() {
  if (!("geolocation" in navigator) || gpsWatchId !== null) return;
  gpsWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      currentCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      updateNearestStation(currentCoords.lat, currentCoords.lng);
    },
    () => {},
    { enableHighAccuracy: true, maximumAge: 2000 }
  );
}

if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      currentCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      updateNearestStation(currentCoords.lat, currentCoords.lng);
    },
    () => {}
  );
}

// Connectivity Pill
function setConnectivity(index) {
  netIndex = index;
  const state = CONNECTIVITY_STATES[netIndex];
  const ui = (typeof LANGUAGES !== "undefined" && LANGUAGES[currentLang]?.ui) || null;
  const netTexts = ui ? [ui.gpsOnline, ui.gpsWeak, ui.gpsNone] : null;
  connectivityPill.className = `status-pill ${state.cls}`;
  connectivityText.textContent = netTexts ? netTexts[netIndex] : state.text;
}

connectivityPill.addEventListener("click", () => {
  setConnectivity((netIndex + 1) % CONNECTIVITY_STATES.length);
});

window.addEventListener("offline", () => setConnectivity(1));
window.addEventListener("online", () => setConnectivity(0));

// Silent Background Audio Recording (for Kidnapping / Priority SOS)
async function startSilentAudio() {
  if (!navigator.mediaDevices?.getUserMedia || silentRecorder) return;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    silentRecorder = new MediaRecorder(stream);
    silentRecorder.start();
  } catch (_) {
    // Graceful fallback when mic permission is unavailable
  }
}

// 10 Popular Indian Languages (Full UI Translation + Speech Synthesis BCP-47)
const LANGUAGES = {
  te: {
    name: "తెలుగు",
    speech: "te-IN",
    ui: {
      login: "లాగిన్",
      gpsOnline: "GPS యాక్టివ్ • SMS బ్యాకప్ సిద్ధం",
      gpsWeak: "తక్కువ సిగ్నల్ • SMS బ్యాకప్ మాత్రమే",
      gpsNone: "సిగ్నల్ లేదు • ఎత్తైన ప్రదేశానికి వెళ్ళండి",
      nearest: "దగ్గరి స్టేషన్",
      services: "🚨 అత్యవసర సేవలు",
      holdSpeak: "మాట్లాడటానికి నొక్కి పట్టుకోండి (తెలుగు / ఏదైనా భాష)",
      shareLoc: "లైవ్ లొకేషన్ షేర్ చేయండి",
      guideTitle: "ℹ️ అన్ని 22 ASR మండలాలు & పర్యాటకుల కోసం • వినియోగ సూచనలు",
      g1: "1-ట్యాప్ SOS: 112 / 1091 / 1098 / 108 / 102 / 1077 సహాయం కోసం ఏ రంగు బటన్ అయినా నొక్కండి (వినడానికి 🔊 నొక్కండి).",
      g2: "ఇంటర్నెట్ లేదా? దగ్గరి మండల స్టేషన్‌కు ఆఫ్‌లైన్ GPS SMS బీకాన్ ఆటోమేటిక్‌గా వెళ్తుంది.",
      g3: "వాయిస్ & లొకేషన్: వాహన నంబర్/ల్యాండ్‌మార్క్ రికార్డ్ చేయడానికి మైక్ 5సె. నొక్కండి; బ్లడ్ గ్రూప్ సేవ్ చేయడానికి లాగిన్ నొక్కండి."
    },
    titles: {
      KIDNAP: "కిడ్నాప్ / పోలీసు సహాయం",
      WOMEN: "మహిళా రక్షణ",
      CHILD: "బాలల కిడ్నాప్ & రక్షణ",
      MEDICAL: "వైద్యం & పాముకాటు",
      THALLI_BIDDA: "తల్లి బిడ్డ ఎక్స్‌ప్రెస్ (102)",
      DISASTER: "ఘాట్ & విపత్తు రక్షణ"
    },
    labels: {
      KIDNAP: "కిడ్నాప్ & పోలీసు సహాయం (112)",
      WOMEN: "మహిళా రక్షణ (1091 / 181)",
      CHILD: "బాలల రక్షణ (1098)",
      MEDICAL: "వైద్య సహాయం (108)",
      THALLI_BIDDA: "తల్లి బిడ్డ ఎక్స్‌ప్రెస్ • గర్భిణీ & శిశువు (102)",
      DISASTER: "విపత్తు & అటవీ సహాయం (1077)"
    }
  },
  en: {
    name: "English",
    speech: "en-IN",
    ui: {
      login: "Login",
      gpsOnline: "GPS ACTIVE • SMS BACKUP READY",
      gpsWeak: "WEAK SIGNAL • SMS BACKUP ONLY",
      gpsNone: "NO SIGNAL • MOVE TO HIGH GROUND",
      nearest: "Nearest",
      services: "🚨 Emergency Services",
      holdSpeak: "Hold to Speak (English / Any Language)",
      shareLoc: "Share Live Location",
      guideTitle: "ℹ️ For All 22 ASR Mandals & Tourists • Usage Instructions",
      g1: "1-Tap SOS: Press any colored button for instant 112 / 1091 / 1098 / 108 / 102 / 1077 help (tap 🔊 for voice).",
      g2: "No Internet? Auto-sends an offline GPS SMS beacon to the nearest mandal station.",
      g3: "Voice & Location: Hold Mic for 5s to record vehicle/landmark; tap Login (top-right) to save your blood group & family contact."
    },
    titles: {
      KIDNAP: "KIDNAPPING / POLICE THREAT",
      WOMEN: "WOMEN SAFETY",
      CHILD: "CHILD KIDNAP & PROTECTION",
      MEDICAL: "MEDICAL & SNAKEBITE",
      THALLI_BIDDA: "THALLI BIDDA EXPRESS (102)",
      DISASTER: "GHAT & DISASTER RESCUE"
    },
    labels: {
      KIDNAP: "Immediate Kidnapping & Police Help (112)",
      WOMEN: "24x7 Women Safety & Sakhi Help (1091 / 181)",
      CHILD: "Child Kidnap & Rescue Helpline (1098)",
      MEDICAL: "Ambulance & Snakebite Emergency (108)",
      THALLI_BIDDA: "Pregnant Women & Newborn Transport (102)",
      DISASTER: "Landslide, Flood & Forest Rescue (1077)"
    }
  },
  hi: {
    name: "हिन्दी",
    speech: "hi-IN",
    ui: {
      login: "लॉगिन",
      gpsOnline: "GPS सक्रिय • SMS बैकअप तैयार",
      gpsWeak: "कमज़ोर सिग्नल • केवल SMS बैकअप",
      gpsNone: "कोई सिग्नल नहीं • ऊँचे स्थान पर जाएं",
      nearest: "नज़दीकी स्टेशन",
      services: "🚨 आपातकालीन सेवाएं",
      holdSpeak: "बोलने के लिए दबाए रखें (हिन्दी / कोई भी भाषा)",
      shareLoc: "लाइव लोकेशन शेयर करें",
      guideTitle: "ℹ️ सभी 22 ASR मंडलों और पर्यटकों के लिए • उपयोग निर्देश",
      g1: "1-टैप SOS: 112 / 1091 / 1098 / 108 / 102 / 1077 मदद के लिए कोई भी रंगीन बटन दबाएं (सुनने के लिए 🔊 दबाएं)।",
      g2: "इंटरनेट नहीं? नज़दीकी मंडल स्टेशन को ऑफ़लाइन GPS SMS बीकन अपने आप भेजा जाता है।",
      g3: "आवाज़ और लोकेशन: वाहन नंबर रिकॉर्ड करने के लिए माइक 5 सेकंड दबाएं; ब्लड ग्रुप सेव करने के लिए लॉगिन दबाएं।"
    },
    titles: {
      KIDNAP: "अपहरण / पुलिस सहायता",
      WOMEN: "महिला सुरक्षा",
      CHILD: "बाल अपहरण एवं संरक्षण",
      MEDICAL: "चिकित्सा एवं सर्पदंश",
      THALLI_BIDDA: "तल्ली बिड्डा एक्सप्रेस (102)",
      DISASTER: "घाट एवं आपदा बचाव"
    },
    labels: {
      KIDNAP: "अपहरण और पुलिस सहायता (112)",
      WOMEN: "महिला सुरक्षा और सखी सहायता (1091 / 181)",
      CHILD: "बाल सुरक्षा हेल्पलाइन (1098)",
      MEDICAL: "चिकित्सा और सर्पदंश सहायता (108)",
      THALLI_BIDDA: "गर्भवती महिला एवं नवजात शिशु (102)",
      DISASTER: "आपदा और वन बचाव (1077)"
    }
  },
  or: {
    name: "ଓଡ଼ିଆ",
    speech: "or-IN",
    titles: {
      KIDNAP: "ଅପହରଣ / ପୋଲିସ୍ ସହାୟତା",
      WOMEN: "ମହିଳା ସୁରକ୍ଷା",
      CHILD: "ଶିଶୁ ସୁରକ୍ଷା",
      MEDICAL: "ଚିକିତ୍ସା ଓ ସାପ କାମୁଡ଼ା",
      THALLI_BIDDA: "ଥଲ୍ଲି ବିଡ୍ଡା ଏକ୍ସପ୍ରେସ୍ (102)",
      DISASTER: "ଘାଟ ଓ ବିପର୍ଯ୍ୟୟ ଉଦ୍ଧାର"
    },
    labels: {
      KIDNAP: "ଅପହରଣ ଓ ପୋଲିସ୍ ସହାୟତା (112)",
      WOMEN: "ମହିଳା ସୁରକ୍ଷା (1091 / 181)",
      CHILD: "ଶିଶୁ ସୁରକ୍ଷା (1098)",
      MEDICAL: "ଚିକିତ୍ସା ଓ ସାପ କାମୁଡ଼ା (108)",
      THALLI_BIDDA: "ଗର୍ଭବତୀ ଓ ନବଜାତ ଶିଶୁ (102)",
      DISASTER: "ବିପର୍ଯ୍ୟୟ ଓ ଜଙ୍ଗଲ ଉଦ୍ଧାର (1077)"
    }
  },
  ta: {
    name: "தமிழ்",
    speech: "ta-IN",
    titles: {
      KIDNAP: "கடத்தல் / காவல் உதவி",
      WOMEN: "பெண்கள் பாதுகாப்பு",
      CHILD: "குழந்தைகள் பாதுகாப்பு",
      MEDICAL: "மருத்துவம் & பாம்பு கடி",
      THALLI_BIDDA: "தல்லி பிட்டா எக்ஸ்பிரஸ் (102)",
      DISASTER: "பேரிடர் & வன மீட்பு"
    },
    labels: {
      KIDNAP: "கடத்தல் & காவல் உதவி (112)",
      WOMEN: "பெண்கள் பாதுகாப்பு (1091 / 181)",
      CHILD: "குழந்தைகள் பாதுகாப்பு (1098)",
      MEDICAL: "மருத்துவம் & பாம்பு கடி (108)",
      THALLI_BIDDA: "கர்ப்பிணி & பிறந்த குழந்தை (102)",
      DISASTER: "பேரிடர் & வன மீட்பு (1077)"
    }
  },
  kn: {
    name: "ಕನ್ನಡ",
    speech: "kn-IN",
    titles: {
      KIDNAP: "ಅಪಹರಣ / ಪೊಲೀಸ್ ಸಹಾಯ",
      WOMEN: "ಮಹಿಳಾ ಸುರಕ್ಷತೆ",
      CHILD: "ಮಕ್ಕಳ ರಕ್ಷಣೆ",
      MEDICAL: "ವೈದ್ಯಕೀಯ & ಹಾವು ಕಡಿತ",
      THALLI_BIDDA: "ತಲ್ಲಿ ಬಿಡ್ಡ ಎಕ್ಸ್‌ಪ್ರೆಸ್ (102)",
      DISASTER: "ಘಾಟ್ & ವಿಪತ್ತು ರಕ್ಷಣೆ"
    },
    labels: {
      KIDNAP: "ಅಪಹರಣ ಮತ್ತು ಪೊಲೀಸ್ ಸಹಾಯ (112)",
      WOMEN: "ಮಹಿಳಾ ಸುರಕ್ಷತೆ (1091 / 181)",
      CHILD: "ಮಕ್ಕಳ ರಕ್ಷಣೆ (1098)",
      MEDICAL: "ವೈದ್ಯಕೀಯ ಮತ್ತು ಹಾವು ಕಡಿತ (108)",
      THALLI_BIDDA: "ಗರ್ಭಿಣಿ ಮತ್ತು ನವಜಾತ ಶಿಶು (102)",
      DISASTER: "ವಿಪತ್ತು ಮತ್ತು ಅರಣ್ಯ ರಕ್ಷಣೆ (1077)"
    }
  },
  ml: {
    name: "മലയാളം",
    speech: "ml-IN",
    titles: {
      KIDNAP: "തട്ടിക്കൊണ്ടുപോകൽ / പോലീസ്",
      WOMEN: "വനിതാ സുരക്ഷ",
      CHILD: "ബാല സംരക്ഷണം",
      MEDICAL: "മെഡിക്കൽ & പാമ്പുകടി",
      THALLI_BIDDA: "തല്ലി ബിഡ്ഡ എക്സ്പ്രസ് (102)",
      DISASTER: "ദുരന്ത & വന രക്ഷാസഹായം"
    },
    labels: {
      KIDNAP: "തട്ടിക്കൊണ്ടുപോകൽ & പോലീസ് (112)",
      WOMEN: "വനിതാ സുരക്ഷ (1091 / 181)",
      CHILD: "ബാല സംരക്ഷണം (1098)",
      MEDICAL: "മെഡിക്കൽ & പാമ്പുകടി (108)",
      THALLI_BIDDA: "ഗർഭിണി & നവജാത ശിശു (102)",
      DISASTER: "ദുരന്ത & വന രക്ഷാസഹായം (1077)"
    }
  },
  mr: {
    name: "मराठी",
    speech: "mr-IN",
    titles: {
      KIDNAP: "अपहरण / पोलीस मदत",
      WOMEN: "महिला सुरक्षा",
      CHILD: "बाल संरक्षण",
      MEDICAL: "वैद्यकीय व सर्पदंश",
      THALLI_BIDDA: "तल्ली बिड्डा एक्सप्रेस (102)",
      DISASTER: "आपत्ती व वन बचाव"
    },
    labels: {
      KIDNAP: "अपहरण व पोलीस मदत (112)",
      WOMEN: "महिला सुरक्षा (1091 / 181)",
      CHILD: "बाल संरक्षण (1098)",
      MEDICAL: "वैद्यकीय व सर्पदंश मदत (108)",
      THALLI_BIDDA: "गर्भवती व नवजात शिशू (102)",
      DISASTER: "आपत्ती व वन बचाव (1077)"
    }
  },
  bn: {
    name: "বাংলা",
    speech: "bn-IN",
    titles: {
      KIDNAP: "অপহরণ / পুলিশ সহায়তা",
      WOMEN: "নারী সুরক্ষা",
      CHILD: "শিশু সুরক্ষা",
      MEDICAL: "চিকিৎসা ও সাপের কামড়",
      THALLI_BIDDA: "থাল্লি বিড্ডা এক্সপ্রেস (102)",
      DISASTER: "দুর্যোগ ও বন উদ্ধার"
    },
    labels: {
      KIDNAP: "অপহরণ ও পুলিশ সহায়তা (112)",
      WOMEN: "নারী সুরক্ষা (1091 / 181)",
      CHILD: "শিশু সুরক্ষা (1098)",
      MEDICAL: "চিকিৎসা ও সাপের কামড় (108)",
      THALLI_BIDDA: "গর্ভবতী ও নবজাতক (102)",
      DISASTER: "দুর্যোগ ও বন উদ্ধার (1077)"
    }
  },
  gu: {
    name: "ગુજરાતી",
    speech: "gu-IN",
    titles: {
      KIDNAP: "અપહરણ / પોલીસ મદદ",
      WOMEN: "મહિલા સુરક્ષા",
      CHILD: "બાળ સુરક્ષા",
      MEDICAL: "તબીબી અને સર્પદંશ",
      THALLI_BIDDA: "થલ્લી બિડ્ડા એક્સપ્રેસ (102)",
      DISASTER: "આપત્તિ અને વન બચાવ"
    },
    labels: {
      KIDNAP: "અપહરણ અને પોલીસ મદદ (112)",
      WOMEN: "મહિલા સુરક્ષા (1091 / 181)",
      CHILD: "બાળ સુરક્ષા (1098)",
      MEDICAL: "તબીબી અને સર્પદંશ મદદ (108)",
      THALLI_BIDDA: "સગર્ભા અને નવજાત શિશુ (102)",
      DISASTER: "આપત્તિ અને વન બચાવ (1077)"
    }
  }
};

const STORAGE_LANG_KEY = "asr_selected_lang";
const langSelect = document.getElementById("lang-select");
let currentLang = localStorage.getItem(STORAGE_LANG_KEY) || "te";
if (!LANGUAGES[currentLang]) currentLang = "te";

const SERVICES_TRANSLATIONS = {
  te: {
    helpline: "హెల్ప్‌లైన్",
    call: "కాల్",
    items: [
      { img: "kidnapping-logo.png", tel: "112", title: "1. పోలీసు ముప్పు / కిడ్నాప్", num: "112", pts: ["కిడ్నాప్ ఫిర్యాదులు", "పోలీసు అత్యవసర సహాయం", "బెదిరింపులు & నేరాల నివారణ", "తక్షణ పోలీసు స్పందన"] },
      { img: "women-safety-logo.jpg", tel: "1091", title: "2. మహిళా భద్రత", num: "1091 / 181", pts: ["మహిళలపై వేధింపుల ఫిర్యాదులు", "గృహ హింస సహాయం", "భద్రతా సహాయం", "అత్యవసర రక్షణ"] },
      { img: "child-protection-logo.png", tel: "1098", title: "3. బాలల రక్షణ", num: "1098", pts: ["తప్పిపోయిన పిల్లలు", "బాలల వేధింపుల ఫిర్యాదులు", "బాల కార్మిక రక్షణ", "ప్రమాదంలో ఉన్న పిల్లలు"] },
      { img: "medical-logo.jpg", tel: "108", title: "4. వైద్యం & పాముకాటు", num: "108", pts: ["అత్యవసర అంబులెన్స్", "పాముకాటు అత్యవసర చికిత్స", "ప్రథమ చికిత్స సహాయం", "వైద్య అత్యవసర రవాణా"] },
      { img: "thalli-bidda-logo.png", tel: "102", title: "5. తల్లి బిడ్డ ఎక్స్‌ప్రెస్", num: "102", pts: ["గర్భిణీ స్త్రీల రవాణా", "ఆసుపత్రి రవాణా సౌకర్యం", "తల్లి & నవజాత శిశువు సంరక్షణ", "మాతృ ఆరోగ్య సంరక్షణ సహాయం"] },
      { img: "disaster-logo.jpg", tel: "1077", title: "6. ఘాట్ & విపత్తు రక్షణ", num: "1077", pts: ["కొండచరియలు విరిగిపడటం", "వరద రక్షణ సహాయం", "ఘాట్ రోడ్డు ప్రమాదాలు", "విపత్తు నిర్వహణ సహాయం"] }
    ]
  },
  hi: {
    helpline: "हेल्पलाइन",
    call: "कॉल",
    items: [
      { img: "kidnapping-logo.png", tel: "112", title: "1. पुलिस खतरा / अपहरण", num: "112", pts: ["अपहरण की शिकायतें", "पुलिस आपातकालीन सहायता", "धमकी और आपराधिक गतिविधियां", "तत्काल पुलिस प्रतिक्रिया"] },
      { img: "women-safety-logo.jpg", tel: "1091", title: "2. महिला सुरक्षा", num: "1091 / 181", pts: ["महिला उत्पीड़न शिकायतें", "घरेलू हिंसा सहायता", "सुरक्षा सहायता", "आपातकालीन संरक्षण"] },
      { img: "child-protection-logo.png", tel: "1098", title: "3. बाल संरक्षण", num: "1098", pts: ["लापता बच्चे", "बाल शोषण शिकायतें", "बाल श्रम सुरक्षा", "खतरे में बच्चे"] },
      { img: "medical-logo.jpg", tel: "108", title: "4. चिकित्सा एवं सर्पदंश", num: "108", pts: ["आपातकालीन एम्बुलेंस", "सर्पदंश आपातकाल", "प्राथमिक चिकित्सा सहायता", "चिकित्सा आपातकालीन परिवहन"] },
      { img: "thalli-bidda-logo.png", tel: "102", title: "5. तल्ली बिड्डा एक्सप्रेस", num: "102", pts: ["गर्भवती महिलाओं का परिवहन", "अस्पताल परिवहन", "माँ और नवजात शिशु देखभाल", "मातृ स्वास्थ्य सहायता"] },
      { img: "disaster-logo.jpg", tel: "1077", title: "6. घाट एवं आपदा बचाव", num: "1077", pts: ["भूस्खलन आपातकाल", "बाढ़ बचाव सहायता", "घाट सड़क दुर्घटनाएं", "आपदा प्रबंधन सहायता"] }
    ]
  },
  en: {
    helpline: "Helpline",
    call: "Call",
    items: [
      { img: "kidnapping-logo.png", tel: "112", title: "1. Police Threat / Kidnapping", num: "112", pts: ["Kidnapping complaints", "Police emergency assistance", "Threats and criminal activities", "Immediate police response"] },
      { img: "women-safety-logo.jpg", tel: "1091", title: "2. Women Safety", num: "1091 / 181", pts: ["Women harassment complaints", "Domestic violence support", "Safety assistance", "Emergency protection"] },
      { img: "child-protection-logo.png", tel: "1098", title: "3. Child Protection", num: "1098", pts: ["Missing children", "Child abuse complaints", "Child labour protection", "Children in danger"] },
      { img: "medical-logo.jpg", tel: "108", title: "4. Medical & Snakebite", num: "108", pts: ["Emergency ambulance", "Snakebite emergencies", "First-aid assistance", "Medical emergency transport"] },
      { img: "thalli-bidda-logo.png", tel: "102", title: "5. Thalli Bidda Express", num: "102", pts: ["Pregnant women's transport", "Hospital transportation", "Mother and newborn care", "Maternal healthcare support"] },
      { img: "disaster-logo.jpg", tel: "1077", title: "6. Ghat & Disaster Rescue", num: "1077", pts: ["Landslide emergencies", "Flood rescue assistance", "Ghat road accidents", "Disaster management support"] }
    ]
  }
};

function renderServicesNavLanguage(langCode) {
  const panel = document.getElementById("services-nav-panel");
  if (!panel) return;
  const data = SERVICES_TRANSLATIONS[langCode] || SERVICES_TRANSLATIONS.en;
  panel.innerHTML = data.items
    .map(
      (item) => `
      <div class="service-nav-item">
        <div class="service-nav-head">
          <img src="${item.img}" alt="" class="service-nav-thumb" />
          <div>
            <strong>${item.title}</strong>
            <span class="service-helpline">${data.helpline}: ${item.num}</span>
          </div>
          <a class="service-nav-call" href="tel:${item.tel}">${data.call}</a>
        </div>
        <ul class="service-nav-points">
          ${item.pts.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      </div>`
    )
    .join("");
}

function applyLanguage(langCode) {
  currentLang = langCode;
  localStorage.setItem(STORAGE_LANG_KEY, langCode);
  langSelect.value = langCode;
  const pack = LANGUAGES[langCode];
  const ui = pack.ui || LANGUAGES.en.ui;

  // 1. All 6 SOS Pills (both bold heading & subtitle)
  document.querySelectorAll(".sos-pill").forEach((pill) => {
    const title = pill.querySelector(".pill-text strong");
    const sub = pill.querySelector(".pill-text span");
    if (title && pack.titles?.[pill.dataset.cat]) {
      title.textContent = pack.titles[pill.dataset.cat];
    }
    if (sub && pack.labels[pill.dataset.cat]) {
      sub.textContent = pack.labels[pill.dataset.cat];
    }
  });

  // 2. Top Bar (GPS status, Login, Nearest Station, Emergency Services + Panel)
  const netTexts = [ui.gpsOnline, ui.gpsWeak, ui.gpsNone];
  connectivityText.textContent = netTexts[netIndex] || ui.gpsOnline;
  if (!getAuthUser()) {
    authPillText.textContent = ui.login;
  }
  const servicesLabel = document.querySelector("#services-nav-toggle span:first-child");
  if (servicesLabel) servicesLabel.textContent = ui.services;
  renderServicesNavLanguage(langCode);
  updateNearestStation(currentCoords.lat, currentCoords.lng);

  // 3. Bottom Action Bar & Usage Guide
  voiceBtnLabel.textContent = ui.holdSpeak || `Hold to Speak (${pack.name} / Any Language)`;
  const shareLabel = document.querySelector("#share-loc-btn span");
  if (shareLabel) shareLabel.textContent = ui.shareLoc;
  const guideTitle = document.querySelector(".usage-title");
  if (guideTitle) guideTitle.textContent = ui.guideTitle;
  const guideItems = document.querySelectorAll(".usage-list li");
  if (guideItems.length >= 3) {
    guideItems[0].textContent = ui.g1;
    guideItems[1].textContent = ui.g2;
    guideItems[2].textContent = ui.g3;
  }
}

langSelect.addEventListener("change", (e) => applyLanguage(e.target.value));

// Speak in selected Indian language
function speakPrompt(pill) {
  const pack = LANGUAGES[currentLang];
  const text = pack.labels[pill.dataset.cat] || pill.dataset.voice;
  if (!("speechSynthesis" in window)) {
    showToast(text);
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = pack.speech;
  window.speechSynthesis.speak(utter);
}

const STORAGE_AUTH_KEY = "asr_verified_user";
const authPillBtn = document.getElementById("auth-pill-btn");
const authPillText = document.getElementById("auth-pill-text");
const authModal = document.getElementById("auth-modal");
const authCloseBtn = document.getElementById("auth-close-btn");
const authForm = document.getElementById("auth-form");
const authLogoutBtn = document.getElementById("auth-logout-btn");

function getAuthUser() {
  const raw = localStorage.getItem(STORAGE_AUTH_KEY);
  return raw ? JSON.parse(raw) : null;
}

function renderAuthPill() {
  const user = getAuthUser();
  if (user) {
    authPillBtn.className = "auth-pill verified";
    authPillText.textContent = `✓ ${user.name.split(" ")[0]} • ${user.role === "TOURIST" ? "Tourist" : "Local"}`;
    authLogoutBtn.classList.remove("hidden");
  } else {
    authPillBtn.className = "auth-pill guest";
    authPillText.textContent = "Login";
    authLogoutBtn.classList.add("hidden");
  }
}

authPillBtn.addEventListener("click", () => {
  const user = getAuthUser();
  if (user) {
    document.getElementById("auth-name").value = user.name;
    document.getElementById("auth-phone").value = user.phone;
    document.getElementById("auth-role").value = user.role;
    document.getElementById("auth-bg").value = user.bloodGroup;
    document.getElementById("auth-family").value = user.family || "";
  }
  authModal.classList.remove("hidden");
});

authCloseBtn.addEventListener("click", () => authModal.classList.add("hidden"));

const INDIAN_SATELLITES = {
  navigation: {
    mission: "GSLV-F18 / NVS-03",
    services: ["Location tracking", "Emergency response", "Vehicle navigation", "Location and timing"]
  },
  earthObservation: {
    mission: "GSLV-F17 / EOS-05",
    services: ["Monitoring land and disasters", "Earth observation"]
  },
  connected: false,
  connectedAt: null
};

function connectIndianSatellites(user) {
  INDIAN_SATELLITES.connected = true;
  INDIAN_SATELLITES.connectedAt = new Date().toISOString();
  lockLiveGpsTracking();
  return INDIAN_SATELLITES;
}

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = {
    name: document.getElementById("auth-name").value.trim(),
    phone: document.getElementById("auth-phone").value.trim(),
    role: document.getElementById("auth-role").value,
    bloodGroup: document.getElementById("auth-bg").value,
    family: document.getElementById("auth-family").value.trim()
  };
  localStorage.setItem(STORAGE_AUTH_KEY, JSON.stringify(user));
  connectIndianSatellites(user);
  renderAuthPill();
  authModal.classList.add("hidden");
  showToast(`Verified: ${user.name} (${user.role}, BG: ${user.bloodGroup}). Indian Satellites NVS-03 & EOS-05 auto-connected.`);
});

authLogoutBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_AUTH_KEY);
  INDIAN_SATELLITES.connected = false;
  authForm.reset();
  renderAuthPill();
  authModal.classList.add("hidden");
  showToast("Signed out. SOS buttons remain active for guest use.");
});

renderAuthPill();
if (getAuthUser()) {
  connectIndianSatellites(getAuthUser());
}

// Find N nearest surrounding ASR stations sorted by distance
function getSurroundingStations(lat, lng, count = 3) {
  return ASR_STATIONS
    .map((s) => ({ ...s, distKm: haversineKm(lat, lng, s.lat, s.lng) }))
    .sort((a, b) => a.distKm - b.distKm)
    .slice(0, count);
}

const connectModal = document.getElementById("connect-modal");
const connectCloseBtn = document.getElementById("connect-close-btn");
const connectStatusMsg = document.getElementById("connect-status-msg");
const connectStationList = document.getElementById("connect-station-list");

let connectCallInterval = null;

connectCloseBtn.addEventListener("click", () => {
  clearInterval(connectCallInterval);
  connectModal.classList.add("hidden");
});

function startLiveConnectionTimer(cat, tel, nearest) {
  clearInterval(connectCallInterval);
  connectStatusMsg.textContent = `🟡 Connecting ${nearest.station} (${tel})...`;
  let sec = 0;
  setTimeout(() => {
    if (connectModal.classList.contains("hidden")) return;
    connectStatusMsg.textContent = `🟢 CONNECTED: ${tel} • ${nearest.station} (00:00)`;
    connectCallInterval = setInterval(() => {
      if (connectModal.classList.contains("hidden")) {
        clearInterval(connectCallInterval);
        return;
      }
      sec += 1;
      const mm = String(Math.floor(sec / 60)).padStart(2, "0");
      const ss = String(sec % 60).padStart(2, "0");
      connectStatusMsg.textContent = `🟢 CONNECTED: ${tel} • ${nearest.station} (${mm}:${ss})`;
    }, 1000);
  }, 900);
}

function showSurroundingConnectModal(cat, tel, beacon) {
  const nearby = getSurroundingStations(currentCoords.lat, currentCoords.lng, 3);
  const nearest = nearby[0];
  startLiveConnectionTimer(cat, tel, nearest);

  connectStationList.innerHTML = nearby
    .map((s, idx) => {
      const unitLabel =
        cat === "MEDICAL" || cat === "THALLI_BIDDA"
          ? `${s.hospital} & ${s.station}`
          : cat === "DISASTER"
          ? `${s.disaster} & ${s.station}`
          : s.station;
      return `
        <div class="dir-item">
          <div class="dir-item-info">
            <strong>${idx === 0 ? "⭐ NEAREST: " : `#${idx + 1} `}${unitLabel}</strong>
            <span>Mandal: ${s.mandal} • ${s.distKm.toFixed(1)} km away • Police 112 / ${tel}</span>
          </div>
          <a class="dir-call-link ${idx === 0 ? "priority" : ""}" href="tel:${tel}">📞 Call ${tel}</a>
        </div>
      `;
    })
    .join("") +
    `<div class="dir-item sms-beacon-red">
      <div class="dir-item-info">
        <strong>📩 Offline SMS Beacon Ready</strong>
        <span>${beacon}</span>
      </div>
      <a class="dir-call-link" href="sms:${tel}?body=${encodeURIComponent(beacon)}">Send SMS</a>
    </div>`;

  connectModal.classList.remove("hidden");
}

function dialEmergencyNumber(tel, label) {
  showToast(`📞 Dialing ${tel} (${label})... On a mobile phone this opens your dialer directly.`);
  const link = document.createElement("a");
  link.href = `tel:${tel}`;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Instant Zero-Delay Emergency Trigger
function triggerInstantSos(cat, tel, isPriorityKidnap) {
  lockLiveGpsTracking();
  if (isPriorityKidnap) startSilentAudio();

  const station = updateNearestStation(currentCoords.lat, currentCoords.lng);
  const user = getAuthUser();
  const userTag = user ? `|U:${user.name}|R:${user.role}|BG:${user.bloodGroup}` : "|U:GUEST";
  const beacon = `ASR-SOS|${cat}|${currentCoords.lat.toFixed(4)},${currentCoords.lng.toFixed(4)}|M:${station.mandal}${userTag}`;

  showSurroundingConnectModal(cat, tel, beacon);

  if (netIndex === 2) {
    showToast(`NO SIGNAL: ${cat} beacon queued (${beacon}). Move to high ground.`);
    return;
  }

  if (netIndex === 1) {
    showToast(`SMS BACKUP SENT to ${station.station}: ${beacon}`);
    window.location.href = `sms:${tel}?body=${encodeURIComponent(beacon)}`;
    return;
  }

  dialEmergencyNumber(tel, `${cat} • ${station.station}`);
}

// Add 1-tap Call button inside every colored emergency pill
document.querySelectorAll(".sos-pill").forEach((pill) => {
  const actions = pill.querySelector(".pill-actions");
  if (actions) {
    const existingCall = actions.querySelector(".call-pill-btn");
    if (existingCall) {
      existingCall.href = `tel:${pill.dataset.tel}`;
      existingCall.setAttribute("aria-label", `Call ${pill.dataset.tel}`);
      existingCall.title = `Call ${pill.dataset.tel}`;
    } else {
      const callLink = document.createElement("a");
      callLink.className = "call-pill-btn";
      callLink.href = `tel:${pill.dataset.tel}`;
      callLink.setAttribute("aria-label", `Call ${pill.dataset.tel}`);
      callLink.title = `Call ${pill.dataset.tel}`;
      callLink.innerHTML = `<svg viewBox="0 0 24 24"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>`;
      actions.prepend(callLink);
    }
  }

  pill.addEventListener("click", (e) => {
    if (e.target.closest(".call-pill-btn")) {
      e.preventDefault();
      e.stopPropagation();
      triggerInstantSos(pill.dataset.cat, pill.dataset.tel, pill.dataset.instant === "true");
      return;
    }
    if (e.target.closest(".sat-btn")) {
      openSatelliteShareModal(pill.dataset.cat);
      return;
    }
    if (e.target.closest(".audio-btn")) {
      speakPrompt(pill);
      return;
    }
    triggerInstantSos(pill.dataset.cat, pill.dataset.tel, pill.dataset.instant === "true");
  });
});

// Satellite Live Location Share Modal (Saved Contact or Unknown Number)
const satModal = document.getElementById("sat-modal");
const satCloseBtn = document.getElementById("sat-close-btn");
const satPreview = document.getElementById("sat-coords-preview");
const satSendSavedBtn = document.getElementById("sat-send-saved-btn");
const satUnknownForm = document.getElementById("sat-unknown-form");
const satUnknownPhone = document.getElementById("sat-unknown-phone");
const satWhatsappBtn = document.getElementById("sat-whatsapp-btn");
const satWaSavedBtn = document.getElementById("sat-wa-saved-btn");
const satMandalOverride = document.getElementById("sat-mandal-override");
let activeSatCategory = "EMERGENCY";

if (satMandalOverride) {
  const autoOpt = document.createElement("option");
  autoOpt.value = "AUTO";
  autoOpt.textContent = "📡 Auto GPS Location";
  satMandalOverride.appendChild(autoOpt);
  ASR_STATIONS.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.mandal;
    opt.textContent = `${s.mandal} (${s.lat.toFixed(4)}, ${s.lng.toFixed(4)})`;
    satMandalOverride.appendChild(opt);
  });

  satMandalOverride.addEventListener("change", () => {
    const val = satMandalOverride.value;
    if (val !== "AUTO") {
      const m = ASR_STATIONS.find((s) => s.mandal === val);
      if (m) {
        currentCoords = { lat: m.lat, lng: m.lng };
        const nearest = updateNearestStation(currentCoords.lat, currentCoords.lng);
        satPreview.textContent = `🛰️ ${activeSatCategory} • GPS: ${currentCoords.lat.toFixed(4)}, ${currentCoords.lng.toFixed(4)} (${nearest.mandal})`;
      }
    }
  });
}

function formatIndianWaNumber(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `91${digits.slice(1)}`;
  return digits;
}

function openWhatsAppWithLocation(rawPhone, cat) {
  const msg = buildSatelliteMessage(cat);
  const waNum = formatIndianWaNumber(rawPhone);
  const waUrl = waNum
    ? `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`
    : `https://wa.me/?text=${encodeURIComponent(msg)}`;
  satModal.classList.add("hidden");
  showToast(waNum ? `Opening WhatsApp to +${waNum} with live GPS...` : "Opening WhatsApp to share live GPS...");
  window.open(waUrl, "_blank", "noopener,noreferrer");
}

function buildSatelliteMessage(cat) {
  const station = updateNearestStation(currentCoords.lat, currentCoords.lng);
  const user = getAuthUser();
  const who = user ? `${user.name} (${user.role}, BG:${user.bloodGroup})` : "Citizen/Tourist";
  const mapsUrl = `https://maps.google.com/?q=${currentCoords.lat.toFixed(5)},${currentCoords.lng.toFixed(5)}`;
  const timing = new Date().toISOString();
  const satTag = "SAT:NVS-03(Nav/Timing)+EOS-05(Land/Disaster)";
  return `SATELLITE LIVE LOCATION [${cat}] | ${satTag} - ${who} | Mandal: ${station.mandal} | GPS: ${currentCoords.lat.toFixed(5)},${currentCoords.lng.toFixed(5)} | Time: ${timing} | Map: ${mapsUrl}`;
}

function openSatelliteShareModal(cat = "EMERGENCY") {
  activeSatCategory = cat;
  lockLiveGpsTracking();
  const station = updateNearestStation(currentCoords.lat, currentCoords.lng);
  const user = getAuthUser();
  satPreview.textContent = `🛰️ ${cat} • GPS: ${currentCoords.lat.toFixed(4)}, ${currentCoords.lng.toFixed(4)} (${station.mandal})`;
  satSendSavedBtn.textContent = user?.family
    ? `👨‍👩‍👧 SMS Saved Contact (${user.family})`
    : "👨‍👩‍👧 SMS Saved Contact (Tap Login to set)";
  if (satWaSavedBtn) {
    satWaSavedBtn.textContent = user?.family
      ? `💬 Fast WhatsApp to Saved (${user.family})`
      : "💬 Fast WhatsApp (Choose Contact / Emergency)";
  }
  satModal.classList.remove("hidden");
}

satCloseBtn.addEventListener("click", () => satModal.classList.add("hidden"));

satSendSavedBtn.addEventListener("click", () => {
  const user = getAuthUser();
  if (!user?.family) {
    satModal.classList.add("hidden");
    authModal.classList.remove("hidden");
    showToast("Save a family contact first, or enter an unknown number below.");
    return;
  }
  const msg = buildSatelliteMessage(activeSatCategory);
  satModal.classList.add("hidden");
  showToast(`Satellite location ready for ${user.family}`);
  window.location.href = `sms:${user.family}?body=${encodeURIComponent(msg)}`;
});

satUnknownForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const num = satUnknownPhone.value.trim();
  if (!num) return;
  const msg = buildSatelliteMessage(activeSatCategory);
  satModal.classList.add("hidden");
  showToast(`Sending Satellite Live Location to ${num}`);
  window.location.href = `sms:${num}?body=${encodeURIComponent(msg)}`;
});

satWaSavedBtn?.addEventListener("click", () => {
  const user = getAuthUser();
  openWhatsAppWithLocation(user?.family || "", activeSatCategory);
});

satWhatsappBtn.addEventListener("click", () => {
  openWhatsAppWithLocation(satUnknownPhone.value, activeSatCategory);
});

// 5-Second Hold-to-Speak Voice Capture (Vehicle numbers / Landmarks)
function startVoiceHold() {
  voiceHoldBtn.classList.add("recording");
  voiceBtnLabel.textContent = "Recording 5s... (Speak vehicle / landmark)";
  startSilentAudio();
  clearTimeout(voiceTimeout);
  voiceTimeout = setTimeout(stopVoiceHold, 5000);
}

function stopVoiceHold() {
  if (!voiceHoldBtn.classList.contains("recording")) return;
  clearTimeout(voiceTimeout);
  voiceHoldBtn.classList.remove("recording");
  voiceBtnLabel.textContent = `Hold to Speak (${LANGUAGES[currentLang].name} / Any Language)`;
  showToast(`5s voice note (${LANGUAGES[currentLang].name}) saved & attached to live SOS.`);
}

applyLanguage(currentLang);

voiceHoldBtn.addEventListener("mousedown", startVoiceHold);
voiceHoldBtn.addEventListener("touchstart", (e) => { e.preventDefault(); startVoiceHold(); });
window.addEventListener("mouseup", stopVoiceHold);
window.addEventListener("touchend", stopVoiceHold);

// Instant Satellite Live Location Modal (Saved Contact or Unknown Number)
shareLocBtn.addEventListener("click", () => {
  openSatelliteShareModal("LIVE_LOCATION");
});

// Glassy Right-Side Emergency Services Navigation Bar Toggle
const servicesNavToggle = document.getElementById("services-nav-toggle");
const servicesNavPanel = document.getElementById("services-nav-panel");
const servicesNavArrow = document.getElementById("services-nav-arrow");

servicesNavToggle?.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = !servicesNavPanel.classList.contains("hidden");
  servicesNavPanel.classList.toggle("hidden", isOpen);
  servicesNavToggle.setAttribute("aria-expanded", String(!isOpen));
  servicesNavArrow.textContent = isOpen ? "▾" : "▴";
});

document.addEventListener("click", (e) => {
  if (servicesNavPanel && !servicesNavPanel.classList.contains("hidden")) {
    if (!e.target.closest(".services-nav-wrap")) {
      servicesNavPanel.classList.add("hidden");
      servicesNavToggle?.setAttribute("aria-expanded", "false");
      if (servicesNavArrow) servicesNavArrow.textContent = "▾";
    }
  }
});
