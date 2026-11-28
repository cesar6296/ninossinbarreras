import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import { initializeAppCheck, ReCaptchaV3Provider } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app-check.js';
import {
  EmailAuthProvider,
  GoogleAuthProvider,
  PhoneAuthProvider,
  PhoneMultiFactorGenerator,
  RecaptchaVerifier,
  createUserWithEmailAndPassword,
  deleteUser,
  getAuth,
  getMultiFactorResolver,
  multiFactor,
  onAuthStateChanged,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { addDoc, collection, deleteDoc, doc, getDoc, getFirestore, serverTimestamp, setDoc } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';

const firebaseConfig = window.__FIREBASE_CONFIG__ || {
  apiKey: 'AIzaSyCW7L3cKX3kBoD9rJbFUd9Ah9GCSQpbprc',
  authDomain: 'children-sin-barreras.firebaseapp.com',
  projectId: 'children-sin-barreras',
  storageBucket: 'children-sin-barreras.firebasestorage.app',
  messagingSenderId: '43645399725',
  appId: '1:43645399725:web:7bf611b14d6ce9eac4cc24',
  measurementId: 'G-94BZEZS90C',
  appCheckSiteKey: ''
};

const firebaseApp = initializeApp(firebaseConfig);
if (firebaseConfig.appCheckSiteKey) {
  try {
    initializeAppCheck(firebaseApp, {
      provider: new ReCaptchaV3Provider(firebaseConfig.appCheckSiteKey),
      isTokenAutoRefreshEnabled: true
    });
  } catch (error) {
    console.error('[Niños Sin Barreras] Firebase App Check:', error.code || 'initialization-error', error.message || error);
  }
}
const auth = getAuth(firebaseApp);
auth.languageCode = window.__nsbLocale === 'en' ? 'en' : 'es';
const db = getFirestore(firebaseApp);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

const modal = document.querySelector('#modal-backdrop');
const securityBackdrop = document.querySelector('#security-backdrop');
const securityContent = document.querySelector('#security-content');
const onboardingBackdrop = document.querySelector('#onboarding-backdrop');
const onboardingTopics = document.querySelector('#onboarding-topics');
let pendingVerification = false;
let redirectToProfile = false;
let lastFinalizedUid = null;
let recaptchaVerifier = null;
let mfaState = null;

const interestTopics = [
  { id: 'emociones', label: 'Manejo de emociones', description: 'Identificar y regular lo que siente', tone: 'teal' },
  { id: 'crianza', label: 'Crianza respetuosa', description: 'Acompañar con límites y empatía', tone: 'orange' },
  { id: 'comunicacion', label: 'Comunicación familiar', description: 'Escuchar, hablar y conectar mejor', tone: 'violet' },
  { id: 'rutinas', label: 'Rutinas y hábitos', description: 'Crear acuerdos para el día a día', tone: 'teal' },
  { id: 'neurodiversidad', label: 'Neurodiversidad e inclusión', description: 'Apoyos para aprender y participar', tone: 'violet' },
  { id: 'escuela', label: 'Escuela y aprendizaje', description: 'Colaborar con docentes y entorno', tone: 'orange' },
  { id: 'maltrato', label: 'Seguridad emocional y posible maltrato', description: 'Orientación para buscar apoyo profesional', tone: 'sensitive', sensitive: true },
  { id: 'cuidado', label: 'Bienestar de quien cuida', description: 'Cuidarte también forma parte del proceso', tone: 'teal' }
];

const supportNeeds = [
  { id: 'emociones', label: 'Emociones y conducta' },
  { id: 'comunicacion', label: 'Comunicación y lenguaje' },
  { id: 'rutinas', label: 'Rutinas y autonomía' },
  { id: 'escuela', label: 'Escuela y aprendizaje' },
  { id: 'neurodiversidad', label: 'Inclusión y participación' },
  { id: 'crianza', label: 'Crianza y límites' },
  { id: 'seguridad', label: 'Seguridad emocional' },
  { id: 'cuidado', label: 'Bienestar de quien cuida' }
];

const conditionOptions = [
  { id: 'autismo', label: 'Autismo o condición del espectro autista' },
  { id: 'sindrome-down', label: 'Síndrome de Down' },
  { id: 'tdah', label: 'TDAH' },
  { id: 'discapacidad-auditiva', label: 'Discapacidad auditiva' },
  { id: 'discapacidad-motora', label: 'Discapacidad motora' },
  { id: 'dificultades-aprendizaje', label: 'Dificultades de aprendizaje o comunicación' },
  { id: 'no-se', label: 'Prefiero no indicarlo todavía' }
];

const needTopicMap = {
  emociones: ['emociones'],
  comunicacion: ['comunicacion'],
  rutinas: ['rutinas'],
  escuela: ['escuela'],
  neurodiversidad: ['neurodiversidad'],
  crianza: ['crianza'],
  seguridad: ['maltrato'],
  cuidado: ['cuidado']
};

const conditionTopicMap = {
  autismo: ['neurodiversidad', 'rutinas', 'comunicacion'],
  'sindrome-down': ['comunicacion', 'rutinas', 'emociones'],
  tdah: ['rutinas', 'emociones', 'escuela'],
  'discapacidad-auditiva': ['comunicacion', 'escuela'],
  'discapacidad-motora': ['rutinas', 'escuela'],
  'dificultades-aprendizaje': ['escuela', 'comunicacion'],
  'no-se': []
};

const recommendations = {
  emociones: [
    { tag: 'EJERCICIO GUIADO', title: 'Semáforo de emociones', description: 'Una actividad breve para ayudar a nombrar lo que siente y pensar en un siguiente paso.' },
    { tag: 'PARA CONVERSAR', title: 'El cuento del puente', description: 'Un relato breve para hablar sobre pedir ayuda, esperar y volver a intentarlo.' }
  ],
  crianza: [
    { tag: 'CRIANZA', title: 'Límites que cuidan', description: 'Pautas para construir acuerdos claros con firmeza, respeto y afecto.' },
    { tag: 'PRÁCTICA PARA ADULTOS', title: 'Pausa antes de responder', description: 'Una pausa breve para responder con intención en momentos de tensión.' }
  ],
  comunicacion: [
    { tag: 'COMUNICACIÓN', title: 'Escuchar sin resolver', description: 'Un turno de escucha para comprender antes de dar soluciones.' },
    { tag: 'ACTIVIDAD LÚDICA', title: 'Tarjetas de conversación', description: 'Preguntas simples para abrir conversaciones sobre el día, los logros y las preocupaciones.' }
  ],
  rutinas: [
    { tag: 'RUTINAS', title: 'Mi rutina visual', description: 'Una guía para organizar pasos y anticipar cambios durante el día.' },
    { tag: 'HÁBITOS', title: 'Anticipar los cambios', description: 'Una forma de preparar una transición antes de que ocurra.' }
  ],
  neurodiversidad: [
    { tag: 'INCLUSIÓN', title: 'Mapa de apoyos', description: 'Identifiquen personas, espacios y ajustes que facilitan la participación.' },
    { tag: 'ACTIVIDAD PRÁCTICA', title: 'Adaptar una actividad', description: 'Ideas para hacer una actividad más accesible sin quitarle sentido.' }
  ],
  escuela: [
    { tag: 'ESCUELA', title: 'Preparar una reunión escolar', description: 'Una hoja de preparación para conversar sobre fortalezas, necesidades y acuerdos.' },
    { tag: 'INCLUSIÓN', title: 'Semáforo de tareas', description: 'Clasifiquen las tareas por nivel de apoyo para pedir ayuda a tiempo.' }
  ],
  maltrato: [
    { tag: 'ORIENTACIÓN Y SEGURIDAD', title: 'Registro de preocupaciones', description: 'Un registro objetivo para conversar con un profesional o servicio de protección.', sensitive: true },
    { tag: 'RED DE APOYO', title: 'Red de personas seguras', description: 'Pasos para identificar personas adultas confiables a quienes acudir cuando algo preocupa.', sensitive: true }
  ],
  cuidado: [
    { tag: 'BIENESTAR FAMILIAR', title: 'Pausa de tres minutos', description: 'Un momento breve para notar cómo estás y elegir una acción que te ayude.' },
    { tag: 'REDES DE APOYO', title: 'Pedir ayuda concreta', description: 'Convierte “necesito ayuda” en una petición que otra persona pueda comprender.' }
  ]
};

const recommendationRoutes = {
  'Semáforo de emociones': '/ejercicios/semaforo-de-emociones',
  'El cuento del puente': '/ejercicios/cuento-del-puente',
  'Rueda de la calma': '/ejercicios/rueda-de-la-calma',
  'Límites que cuidan': '/ejercicios/limites-que-cuidan',
  'Pausa antes de responder': '/ejercicios/pausa-antes-de-responder',
  'Escuchar sin resolver': '/ejercicios/escuchar-sin-resolver',
  'Tarjetas de conversación': '/ejercicios/tarjetas-de-conversacion',
  'Mi rutina visual': '/ejercicios/mi-rutina-visual',
  'Anticipar los cambios': '/ejercicios/anticipar-los-cambios',
  'Mapa de apoyos': '/ejercicios/mapa-de-apoyos',
  'Adaptar una actividad': '/ejercicios/adaptar-una-actividad',
  'Preparar una reunión escolar': '/ejercicios/preparar-una-reunion-escolar',
  'Semáforo de tareas': '/ejercicios/semaforo-de-tareas',
  'Registro de preocupaciones': '/ejercicios/registro-de-preocupaciones',
  'Red de personas seguras': '/ejercicios/red-de-personas-seguras',
  'Pausa de tres minutos': '/ejercicios/pausa-de-tres-minutos',
  'Pedir ayuda concreta': '/ejercicios/pedir-ayuda-concreta'
};

function notify(message) {
  const translated = window.NSB_I18N?.translate(message) || message;
  if (typeof window.toast === 'function') window.toast(translated);
  else console.info(message);
}

function openLoginModal() {
  modal.hidden = false;
  const loginTab = document.querySelector('[data-action="auth-tab"][data-tab="login"]');
  if (loginTab) loginTab.click();
}

function closeSecurityModal() {
  clearRecaptcha();
  mfaState = null;
  securityBackdrop.hidden = true;
  securityContent.innerHTML = '';
}

function clearRecaptcha() {
  if (recaptchaVerifier) {
    recaptchaVerifier.clear();
    recaptchaVerifier = null;
  }
}

function showSecurity(content) {
  securityContent.innerHTML = content;
  securityBackdrop.hidden = false;
  window.NSB_I18N?.applyShell();
}

function firebaseMessage(error) {
  if (error) console.error('[Niños Sin Barreras] Firebase Auth:', error.code || 'unknown-error', error.message || error);
  const messages = {
    'auth/invalid-credential': 'El correo o la contraseña no son correctos.',
    'auth/invalid-login-credentials': 'El correo o la contraseña no son correctos.',
    'auth/user-not-found': 'No encontramos una cuenta con ese correo.',
    'auth/wrong-password': 'El correo o la contraseña no son correctos.',
    'auth/email-already-in-use': 'Ese correo ya tiene una cuenta. Intenta iniciar sesión.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
    'auth/invalid-email': 'Escribe un correo electrónico válido.',
    'auth/popup-closed-by-user': 'Cerraste la ventana de Google antes de terminar.',
    'auth/popup-blocked': 'El navegador bloqueó la ventana de Google. Permite ventanas emergentes para este sitio.',
    'auth/cancelled-popup-request': 'Ya hay una ventana de Google abierta. Ciérrala o termina ese acceso antes de intentarlo de nuevo.',
    'auth/unauthorized-domain': 'Este dominio no está autorizado en Firebase. Agrega el dominio exacto de Vercel en Authentication > Configuración > Dominios autorizados.',
    'auth/app-not-authorized': 'Firebase no autorizó este dominio para la aplicación web. Revisa los dominios autorizados.',
    'auth/invalid-api-key': 'La clave pública de Firebase no corresponde a este proyecto. Revisa las variables FIREBASE_* en Vercel.',
    'auth/network-request-failed': 'No se pudo contactar a Firebase. Revisa tu conexión, las cookies y las ventanas emergentes del navegador.',
    'auth/internal-error': 'Firebase devolvió un error interno. Revisa la configuración del proyecto e inténtalo nuevamente.',
    'auth/web-storage-unsupported': 'El navegador bloquea el almacenamiento necesario para iniciar sesión. Activa las cookies y el almacenamiento para este sitio.',
    'auth/credential-already-in-use': 'Esa cuenta ya está vinculada a otro usuario.',
    'auth/account-exists-with-different-credential': 'Ese correo ya utiliza otro método de acceso. Inicia sesión con ese método.',
    'auth/too-many-requests': 'Hay demasiados intentos. Espera un momento y vuelve a intentarlo.',
    'auth/operation-not-allowed': 'Esta función aún no está activada en Firebase.',
    'auth/quota-exceeded': 'Se alcanzó el límite temporal de mensajes SMS. Intenta más tarde.',
    'auth/invalid-phone-number': 'Escribe un número de teléfono válido con código de país.',
    'auth/missing-phone-number': 'Escribe tu número de teléfono con código de país.',
    'auth/code-expired': 'El código expiró. Solicita uno nuevo.',
    'auth/invalid-verification-code': 'El código no es correcto. Revisa el mensaje SMS.',
    'auth/requires-recent-login': 'Por seguridad, vuelve a confirmar tu identidad e inténtalo de nuevo.'
  };
  return messages[error?.code] || 'No pudimos completar la operación. Revisa la configuración de Firebase e inténtalo de nuevo.';
}

function isGoogleUser(user) {
  return user?.providerData?.some((provider) => provider.providerId === 'google.com');
}

function hasPasswordProvider(user) {
  return user?.providerData?.some((provider) => provider.providerId === 'password');
}

function readSavedProfile(user) {
  try {
    return JSON.parse(localStorage.getItem(`nsb-profile-${user.uid}`) || '{}');
  } catch {
    return {};
  }
}

function profileFromUser(user) {
  const saved = readSavedProfile(user);
  return {
    uid: user.uid,
    name: user.displayName || user.email?.split('@')[0] || 'Mi perfil',
    email: user.email || '',
    role: saved.role || 'familia',
    city: saved.city || '',
    interest: saved.interest || '',
    preferences: Array.isArray(saved.preferences) ? saved.preferences : [],
    childStage: saved.childStage || '',
    needs: Array.isArray(saved.needs) ? saved.needs : [],
    conditions: Array.isArray(saved.conditions) ? saved.conditions : [],
    onboardingComplete: Boolean(saved.onboardingComplete),
    privacyConsentAt: saved.privacyConsentAt || '',
    privacyConsentVersion: saved.privacyConsentVersion || '',
    firebaseUser: user
  };
}

function hasCompletedPersonalization(profile) {
  return Boolean(profile?.onboardingComplete && (profile.preferences?.length || profile.needs?.length));
}

async function finalizeAuthenticatedSession(user, message = '') {
  if (!user) return;
  pendingVerification = false;
  redirectToProfile = false;
  lastFinalizedUid = user.uid;
  if (modal) modal.hidden = true;
  window.history.replaceState({}, '', window.NSB_I18N?.path('/mi-perfil') || '/mi-perfil');
  const profile = await loadCloudProfile(user);
  window.__setNsbUser(profile);
  if (!hasCompletedPersonalization(profile)) {
    // The account is authenticated, but the private area stays blocked until
    // the family answers the minimum personalization questions.
    if (modal) modal.hidden = true;
    openOnboarding(user);
  }
  if (message) notify(message);
}

function renderSecurityCard() {
  const profilePanel = document.querySelector('#page-profile .dash-section');
  const user = auth.currentUser;
  if (!profilePanel || !user) return;

  let card = document.querySelector('#security-card');
  if (!card) {
    card = document.createElement('div');
    card.id = 'security-card';
    card.className = 'security-card';
    profilePanel.appendChild(card);
  }

  const enabled = user.multiFactor.enrolledFactors.length > 0;
  card.innerHTML = `
    <div>
      <span class="portal-eyebrow">SEGURIDAD DE LA CUENTA</span>
      <h3>Verificación en dos pasos</h3>
      <p>${enabled ? 'Está activa. Además de tu acceso principal, se solicitará un código SMS.' : 'Añade un código SMS para proteger mejor tu cuenta.'}</p>
    </div>
    <div class="security-status ${enabled ? 'is-enabled' : ''}">${enabled ? 'Activa' : 'No configurada'}</div>
    ${enabled ? '' : '<button class="btn btn-primary" type="button" data-action="begin-mfa-enroll">Activar protección</button>'}
  `;
  window.NSB_I18N?.applyShell();
}

function renderAccountControls() {
  const profilePanel = document.querySelector('#page-profile .dash-section');
  if (!profilePanel || document.querySelector('#account-controls')) return;
  const section = document.createElement('section');
  section.id = 'account-controls';
  section.className = 'account-controls';
  section.innerHTML = `<div><span class="portal-eyebrow">TUS DATOS</span><h3>Administrar mi cuenta</h3><p>Descarga una copia de tus preferencias o elimina tu cuenta. La eliminación es permanente.</p></div><div class="account-control-actions"><button class="btn btn-outline" type="button" data-action="export-data">Descargar mis datos</button><button class="btn btn-danger" type="button" data-action="delete-account">Eliminar mi cuenta</button></div>`;
  profilePanel.appendChild(section);
  window.NSB_I18N?.applyShell();
}

function exportAccountData() {
  const user = auth.currentUser;
  if (!user) return;
  const profile = profileFromUser(user);
  const exportData = { exportedAt: new Date().toISOString(), account: { uid: user.uid, email: user.email || '', displayName: user.displayName || '' }, profile: { ...profile, firebaseUser: undefined } };
  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ninos-sin-barreras-mis-datos.json';
  link.click();
  URL.revokeObjectURL(url);
  notify('Descargamos una copia de tus datos.');
}

async function deleteAccount() {
  const user = auth.currentUser;
  if (!user) return;
  if (!window.confirm(window.NSB_I18N?.translate('Esta acción eliminará tu cuenta y tu perfil guardado. ¿Quieres continuar?') || 'Esta acción eliminará tu cuenta y tu perfil guardado. ¿Quieres continuar?')) return;
  try {
    await deleteDoc(doc(db, 'profiles', user.uid));
    localStorage.removeItem(`nsb-profile-${user.uid}`);
    await deleteUser(user);
    notify('Tu cuenta fue eliminada.');
  } catch (error) {
    notify(error.code === 'auth/requires-recent-login' ? 'Por seguridad, vuelve a iniciar sesión y repite la eliminación.' : firebaseMessage(error));
  }
}

async function createModeratedPost() {
  const user = auth.currentUser;
  if (!user) return openLoginModal();
  if (!user.emailVerified && !isGoogleUser(user)) return notify('Verifica tu correo antes de publicar en la comunidad.');
  const body = window.prompt(window.NSB_I18N?.translate('Escribe tu publicación. No incluyas datos personales ni información médica identificable:') || 'Escribe tu publicación. No incluyas datos personales ni información médica identificable:');
  if (!body || !body.trim()) return;
  try {
    await addDoc(collection(db, 'posts'), { authorUid: user.uid, authorName: user.displayName || user.email?.split('@')[0] || 'Miembro', body: body.trim(), status: 'pending', createdAt: serverTimestamp() });
    document.querySelector('#forum-list')?.insertAdjacentHTML('afterbegin', `<div class="forum-post is-pending"><strong data-user-content>${escapeUi(user.displayName || user.email?.split('@')[0] || 'Miembro')}</strong><p data-user-content>${escapeUi(body.trim())}</p><small>Ahora · En revisión por moderación</small></div>`);
    notify('Tu publicación quedó en revisión antes de hacerse visible.');
  } catch (error) {
    notify(firebaseMessage(error));
  }
}

function profilePayload(user, profile) {
  return {
    uid: user.uid,
    displayName: profile.name || user.displayName || '',
    email: user.email || '',
    role: profile.role || 'familia',
    city: profile.city || '',
    interest: profile.interest || '',
    preferences: Array.isArray(profile.preferences) ? profile.preferences.slice(0, 4) : [],
    childStage: profile.childStage || '',
    needs: Array.isArray(profile.needs) ? profile.needs.slice(0, 8) : [],
    conditions: Array.isArray(profile.conditions) ? profile.conditions.slice(0, 3) : [],
    onboardingComplete: Boolean(profile.onboardingComplete),
    privacyConsentAt: profile.privacyConsentAt || new Date().toISOString(),
    privacyConsentVersion: profile.privacyConsentVersion || '2026-11-27',
    updatedAt: new Date().toISOString()
  };
}

async function saveProfileForUser(user, profile) {
  const payload = profilePayload(user, profile);
  localStorage.setItem(`nsb-profile-${user.uid}`, JSON.stringify(payload));
  const cloudWrite = setDoc(doc(db, 'profiles', user.uid), payload, { merge: true })
    .then(() => true)
    .catch((error) => {
      console.warn('Firestore no está listo; se conserva el perfil localmente.', error.code || error.message);
      return false;
    });
  const timeout = new Promise((resolve) => setTimeout(() => resolve(null), 1400));
  const result = await Promise.race([cloudWrite, timeout]);
  return result !== false;
}

async function loadCloudProfile(user) {
  try {
    const snapshot = await getDoc(doc(db, 'profiles', user.uid));
    if (snapshot.exists()) {
      const localProfile = readSavedProfile(user);
      localStorage.setItem(`nsb-profile-${user.uid}`, JSON.stringify({ ...localProfile, ...snapshot.data() }));
    }
  } catch (error) {
    console.warn('No se pudo leer el perfil de Firestore; se usará la copia local.', error.code || error.message);
  }
  return profileFromUser(user);
}

function escapeUi(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
}

function topicOptionsMarkup(selected = [], prefix = 'topic') {
  return interestTopics.map((topic) => `
    <div class="topic-option ${topic.sensitive ? 'is-sensitive' : ''}">
      <input id="${prefix}-${topic.id}" type="checkbox" name="preferences" value="${topic.id}" ${selected.includes(topic.id) ? 'checked' : ''}>
      <label for="${prefix}-${topic.id}"><span><b>${topic.label}</b><small>${topic.description}</small></span></label>
    </div>
  `).join('');
}

function compactOptionsMarkup(options, selected = [], prefix = 'option') {
  return options.map((option) => `
    <div class="topic-option">
      <input id="${prefix}-${option.id}" type="checkbox" name="${prefix}" value="${option.id}" ${selected.includes(option.id) ? 'checked' : ''}>
      <label for="${prefix}-${option.id}"><span><b>${option.label}</b></span></label>
    </div>
  `).join('');
}

function openOnboarding(user) {
  if (!onboardingBackdrop || !onboardingTopics || !user) return;
  const profile = profileFromUser(user);
  onboardingBackdrop.classList.toggle('is-required', !hasCompletedPersonalization(profile));
  onboardingTopics.innerHTML = topicOptionsMarkup(profile.preferences, 'onboarding-topic');
  const needsContainer = document.querySelector('#onboarding-needs');
  const conditionsContainer = document.querySelector('#onboarding-conditions');
  if (needsContainer) needsContainer.innerHTML = compactOptionsMarkup(supportNeeds, profile.needs, 'needs');
  if (conditionsContainer) conditionsContainer.innerHTML = compactOptionsMarkup(conditionOptions, profile.conditions, 'conditions');
  const stage = document.querySelector('#onboarding-form select[name="childStage"]');
  if (stage) stage.value = profile.childStage || '';
  onboardingBackdrop.hidden = false;
}

function closeOnboarding() {
  if (onboardingBackdrop) {
    onboardingBackdrop.hidden = true;
    onboardingBackdrop.classList.remove('is-required');
  }
}

async function completeOnboarding(event) {
  event.preventDefault();
  event.stopImmediatePropagation();
  const user = auth.currentUser;
  if (!user) return closeOnboarding();
  const form = event.currentTarget;
  const errorMessage = document.querySelector('#onboarding-error');
  const submitButton = form.querySelector('button[type="submit"]');
  const showOnboardingError = (message) => {
    if (!errorMessage) return notify(message);
    errorMessage.textContent = window.NSB_I18N?.translate(message) || message;
    errorMessage.hidden = false;
    errorMessage.focus?.();
  };
  if (errorMessage) {
    errorMessage.textContent = '';
    errorMessage.hidden = true;
  }
  const preferences = [...form.querySelectorAll('input[name="preferences"]:checked')].map((input) => input.value);
  const needs = [...form.querySelectorAll('input[name="needs"]:checked')].map((input) => input.value).slice(0, 8);
  if (preferences.length > 4) return showOnboardingError('Elige hasta cuatro temas para comenzar.');
  if (!preferences.length && !needs.length) return showOnboardingError('Falta elegir algo: selecciona al menos un tema o una necesidad. La condición y la etapa son opcionales.');
  const profile = profileFromUser(user);
  profile.preferences = preferences;
  profile.childStage = String(new FormData(form).get('childStage') || '');
  profile.needs = needs;
  profile.conditions = [...form.querySelectorAll('input[name="conditions"]:checked')].map((input) => input.value).filter((value) => value !== 'no-se').slice(0, 3);
  profile.onboardingComplete = true;
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.dataset.originalLabel = submitButton.innerHTML;
    submitButton.innerHTML = window.NSB_I18N?.translate('Guardando tu espacio...') || 'Guardando tu espacio...';
  }
  try {
    await saveProfileForUser(user, profile);
    closeOnboarding();
    window.history.replaceState({}, '', window.NSB_I18N?.path('/mi-perfil') || '/mi-perfil');
    window.__setNsbUser(profileFromUser(user));
    notify(preferences.length ? 'Tu espacio quedó personalizado.' : 'Puedes elegir tus temas más adelante desde Mi perfil.');
  } catch (error) {
    console.error('[Niños Sin Barreras] No se pudo completar la personalización:', error);
    showOnboardingError('No pudimos guardar tu selección. Revisa tu conexión e inténtalo de nuevo.');
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.innerHTML = submitButton.dataset.originalLabel || 'Continuar a mi perfil';
    }
  }
}

async function skipOnboarding() {
  const user = auth.currentUser;
  if (!user) return closeOnboarding();
  const profile = profileFromUser(user);
  if (!hasCompletedPersonalization(profile)) {
    return notify('Selecciona al menos un tema o una necesidad para continuar.');
  }
  closeOnboarding();
}

function renderProfileTopics() {
  const form = document.querySelector('#profile-form');
  const user = auth.currentUser;
  if (!form || !user || form.querySelector('.profile-topics')) return;
  const profile = profileFromUser(user);
  const fieldset = document.createElement('fieldset');
  fieldset.className = 'profile-topics';
  fieldset.innerHTML = `<legend>Personalización de tu familia</legend><p class="field-help">Estas respuestas ayudan a ordenar ejercicios más relevantes. Puedes cambiarlas cuando quieras.</p><p class="field-help profile-subtitle">Temas que te interesan</p><div class="topic-options">${topicOptionsMarkup(profile.preferences, 'profile-topic')}</div><p class="field-help profile-subtitle">Necesidades de apoyo</p><div class="topic-options">${compactOptionsMarkup(supportNeeds, profile.needs, 'needs')}</div><p class="field-help profile-subtitle">Condiciones indicadas (opcional)</p><div class="topic-options">${compactOptionsMarkup(conditionOptions, profile.conditions, 'conditions')}</div>`;
  const interestField = form.querySelector('label.wide');
  if (interestField) form.insertBefore(fieldset, interestField);
  else form.appendChild(fieldset);
}

function renderPersonalizedPanel() {
  const overview = document.querySelector('#page-overview');
  const user = auth.currentUser;
  if (!overview || !user) return;
  document.querySelector('#personalized-section')?.remove();
  const profile = profileFromUser(user);
  const selectedTopicIds = [...profile.preferences, ...profile.needs.flatMap((need) => needTopicMap[need] || []), ...profile.conditions.flatMap((condition) => conditionTopicMap[condition] || [])].filter((topicId, index, list) => list.indexOf(topicId) === index);
  const selectedTopics = interestTopics.filter((topic) => selectedTopicIds.includes(topic.id));
  const items = selectedTopics.flatMap((topic) => (recommendations[topic.id] || []).map((item) => ({ ...item, sensitive: item.sensitive || topic.sensitive })));
  const pills = selectedTopics.map((topic) => `<span class="topic-pill ${topic.sensitive ? 'sensitive' : ''}">${topic.label}</span>`).join('');
  const cards = items.length ? items.slice(0, 6).map((item) => `<article class="recommendation-card ${item.sensitive ? 'sensitive' : ''}"><span class="tag">${item.tag}</span><h4>${item.title}</h4><p>${item.description}</p><a class="resource-action" href="${recommendationRoutes[item.title] || '/recursos'}">Abrir contenido →</a></article>`).join('') : `<div class="recommendation-empty"><p>Aún no has elegido temas. Personaliza tu espacio para recibir recomendaciones más útiles.</p><button class="btn btn-outline" type="button" data-action="open-onboarding">Elegir mis temas</button></div>`;
  const section = document.createElement('section');
  section.id = 'personalized-section';
  section.className = 'dash-section personalized-section';
  section.innerHTML = `<div class="personalized-head"><div><span class="portal-eyebrow">RECOMENDADO PARA TI</span><h3>${selectedTopics.length ? 'Materiales para tus temas' : 'Haz tu espacio más útil'}</h3><p style="font-size:11px;color:var(--muted);margin:0">${selectedTopics.length ? 'Seleccionamos estas ideas con base en lo que quieres acompañar.' : 'Tus elecciones nos ayudan a mostrar ejercicios y orientación más relevantes.'}</p></div><div class="topic-pills">${pills}</div></div><div class="resource-grid recommendation-grid">${cards}</div>`;
  const sections = overview.querySelectorAll('.dash-section');
  overview.insertBefore(section, sections[sections.length - 1] || null);
}

async function handleProfileSave(event) {
  event.preventDefault();
  event.stopImmediatePropagation();
  const user = auth.currentUser;
  if (!user) return;
  const form = event.currentTarget;
  const data = new FormData(form);
  const profile = profileFromUser(user);
  const name = String(data.get('name') || '').trim();
  profile.name = name || profile.name;
  profile.role = String(data.get('role') || profile.role);
  profile.city = String(data.get('city') || '').trim();
  profile.interest = String(data.get('interest') || '').trim();
  profile.preferences = [...form.querySelectorAll('input[name="preferences"]:checked')].map((input) => input.value);
  profile.needs = [...form.querySelectorAll('input[name="needs"]:checked')].map((input) => input.value).slice(0, 8);
  profile.conditions = [...form.querySelectorAll('input[name="conditions"]:checked')].map((input) => input.value).filter((value) => value !== 'no-se').slice(0, 3);
  profile.onboardingComplete = true;
  try {
    if (name && name !== user.displayName) await updateProfile(user, { displayName: name });
    await saveProfileForUser(user, profile);
    window.__setNsbUser(profileFromUser(user));
    notify('Perfil y temas actualizados.');
  } catch (error) {
    notify(firebaseMessage(error));
  }
}

function renderEnrollmentStart() {
  const user = auth.currentUser;
  const needsPassword = hasPasswordProvider(user);
  showSecurity(`
    <div class="security-heading">
      <span class="portal-eyebrow">PROTEGE TU CUENTA</span>
      <h2 id="security-title">Activa la verificación en dos pasos</h2>
      <p>Primero confirma tu identidad y después te enviaremos un código SMS. Usa un número propio y escríbelo con código de país, por ejemplo: +52...</p>
    </div>
    <form id="mfa-enroll-form" class="auth-form security-form">
      ${needsPassword ? '<label>Contraseña actual<input type="password" name="password" autocomplete="current-password" required></label>' : ''}
      <label>Número de teléfono<input type="tel" name="phone" placeholder="+52 555 555 5555" autocomplete="tel" required></label>
      <div id="recaptcha-container"></div>
      <button class="btn btn-primary btn-full" type="submit">Enviar código SMS <span>→</span></button>
      <p class="auth-note">La verificación por SMS depende de la configuración y disponibilidad de Firebase. Pueden aplicar límites del servicio.</p>
    </form>
  `);
}

async function sendEnrollmentCode(phone) {
  const user = auth.currentUser;
  clearRecaptcha();
  recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', { size: 'invisible' });
  const session = await multiFactor(user).getSession();
  const provider = new PhoneAuthProvider(auth);
  mfaState.phone = phone;
  mfaState.verificationId = await provider.verifyPhoneNumber({ phoneNumber: phone, session }, recaptchaVerifier);
  showSecurity(`
    <div class="security-heading">
      <span class="portal-eyebrow">CÓDIGO ENVIADO</span>
      <h2 id="security-title">Confirma tu número</h2>
      <p>Escribe el código de 6 dígitos que enviamos a tu teléfono terminado en ${phone.slice(-4)}.</p>
    </div>
    <form id="mfa-code-form" class="auth-form security-form">
      <label>Código SMS<input type="text" name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" minlength="6" maxlength="6" required></label>
      <button class="btn btn-primary btn-full" type="submit">Confirmar y activar <span>→</span></button>
      <button class="forgot-link security-cancel" type="button" data-action="close-security">Cancelar</button>
    </form>
  `);
}

async function handleEnrollmentSubmit(event) {
  event.preventDefault();
  event.stopImmediatePropagation();
  const user = auth.currentUser;
  const data = new FormData(event.currentTarget);
  const phone = String(data.get('phone') || '').trim();
  if (!phone) return notify('Escribe tu número de teléfono con código de país.');

  try {
    if (hasPasswordProvider(user)) {
      const password = String(data.get('password') || '');
      await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, password));
    } else if (isGoogleUser(user)) {
      await reauthenticateWithPopup(user, googleProvider);
    }
    mfaState = { mode: 'enroll', phone, verificationId: null };
    await sendEnrollmentCode(phone);
  } catch (error) {
    clearRecaptcha();
    notify(firebaseMessage(error));
  }
}

async function handleMfaCodeSubmit(event) {
  event.preventDefault();
  event.stopImmediatePropagation();
  const code = String(new FormData(event.currentTarget).get('code') || '').trim();
  if (!/^\d{6}$/.test(code) || !mfaState?.verificationId) return notify('Escribe el código SMS de 6 dígitos.');

  try {
    const credential = PhoneAuthProvider.credential(mfaState.verificationId, code);
    const assertion = PhoneMultiFactorGenerator.assertion(credential);
    if (mfaState.mode === 'enroll') {
      await multiFactor(auth.currentUser).enroll(assertion, 'Teléfono principal');
      closeSecurityModal();
      renderSecurityCard();
      notify('Verificación en dos pasos activada correctamente.');
    } else {
      await mfaState.resolver.resolveSignIn(assertion);
      closeSecurityModal();
      notify('Verificación completada.');
    }
  } catch (error) {
    notify(firebaseMessage(error));
  }
}

async function startMfaEnrollment() {
  const user = auth.currentUser;
  if (!user) return openLoginModal();
  if (user.multiFactor.enrolledFactors.length) return notify('La verificación en dos pasos ya está activa.');
  if (!user.emailVerified && !isGoogleUser(user)) return notify('Primero verifica tu correo electrónico para activar el segundo factor.');
  mfaState = { mode: 'enroll' };
  renderEnrollmentStart();
}

async function sendSignInChallenge(error) {
  const resolver = getMultiFactorResolver(auth, error);
  const hint = resolver.hints.find((item) => item.factorId === PhoneMultiFactorGenerator.FACTOR_ID);
  if (!hint) return notify('Este segundo factor todavía no está disponible en esta versión.');
  mfaState = { mode: 'signin', resolver, verificationId: null };
  showSecurity(`
    <div class="security-heading">
      <span class="portal-eyebrow">SEGUNDO PASO</span>
      <h2 id="security-title">Confirma tu inicio de sesión</h2>
      <p>Estamos enviando un código SMS al teléfono terminado en ${hint.phoneNumber.slice(-4)}.</p>
      <div id="recaptcha-container"></div>
    </div>
    <form id="mfa-code-form" class="auth-form security-form">
      <label>Código SMS<input type="text" name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" minlength="6" maxlength="6" required></label>
      <button class="btn btn-primary btn-full" type="submit">Verificar acceso <span>→</span></button>
    </form>
  `);
  try {
    clearRecaptcha();
    recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', { size: 'invisible' });
    const provider = new PhoneAuthProvider(auth);
    mfaState.verificationId = await provider.verifyPhoneNumber({ multiFactorHint: hint, session: resolver.session }, recaptchaVerifier);
  } catch (sendError) {
    closeSecurityModal();
    notify(firebaseMessage(sendError));
  }
}

async function handleLogin(event) {
  event.preventDefault();
  event.stopImmediatePropagation();
  const data = new FormData(event.currentTarget);
  const email = String(data.get('email') || '').trim();
  const password = String(data.get('password') || '');
  if (!email || !password) return notify('Escribe tu correo y contraseña.');
  try {
    pendingVerification = true;
    const credential = await signInWithEmailAndPassword(auth, email, password);
    if (!credential.user.emailVerified) notify('Revisa tu correo para completar la verificación de tu cuenta.');
    await finalizeAuthenticatedSession(credential.user, 'Sesión iniciada correctamente.');
  } catch (error) {
    pendingVerification = false;
    if (error.code === 'auth/multi-factor-auth-required') {
      redirectToProfile = true;
      return sendSignInChallenge(error);
    }
    notify(firebaseMessage(error));
  }
}

async function handleRegister(event) {
  event.preventDefault();
  event.stopImmediatePropagation();
  const data = new FormData(event.currentTarget);
  const name = `${String(data.get('name') || '').trim()} ${String(data.get('surname') || '').trim()}`.trim();
  const email = String(data.get('email') || '').trim();
  const password = String(data.get('password') || '');
  const role = String(data.get('role') || 'familia');
  try {
    pendingVerification = true;
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, { displayName: name });
    await sendEmailVerification(credential.user);
    await saveProfileForUser(credential.user, { role, onboardingComplete: false });
    await finalizeAuthenticatedSession(credential.user, 'Cuenta creada. Te enviamos un correo para verificarla y proteger mejor tu cuenta.');
  } catch (error) {
    pendingVerification = false;
    if (auth.currentUser) await signOut(auth);
    notify(firebaseMessage(error));
  }
}

async function handleGoogleLogin() {
  try {
    pendingVerification = true;
    redirectToProfile = true;
    const result = await signInWithPopup(auth, googleProvider);
    await finalizeAuthenticatedSession(result.user, 'Sesión iniciada con Google.');
  } catch (error) {
    pendingVerification = false;
    if (error.code === 'auth/multi-factor-auth-required') {
      redirectToProfile = true;
      return sendSignInChallenge(error);
    }
    redirectToProfile = false;
    notify(firebaseMessage(error));
  }
}

async function handleForgotPassword() {
  const email = String(document.querySelector('#login-form input[name="email"]')?.value || '').trim();
  if (!email) return notify('Escribe tu correo para enviarte el enlace de recuperación.');
  try {
    await sendPasswordResetEmail(auth, email);
    notify('Si existe una cuenta con ese correo, recibirás un enlace para restablecer la contraseña.');
  } catch (error) {
    notify(firebaseMessage(error));
  }
}

document.addEventListener('submit', (event) => {
  if (event.target.id === 'login-form') return handleLogin(event);
  if (event.target.id === 'register-form') return handleRegister(event);
  if (event.target.id === 'mfa-enroll-form') return handleEnrollmentSubmit(event);
  if (event.target.id === 'mfa-code-form') return handleMfaCodeSubmit(event);
  if (event.target.id === 'onboarding-form') return completeOnboarding(event);
  if (event.target.id === 'profile-form') return handleProfileSave(event);
}, true);

document.addEventListener('click', (event) => {
  const actionElement = event.target.closest('[data-action]');
  const action = actionElement?.dataset.action;
  if (action === 'google-login') {
    event.preventDefault();
    event.stopImmediatePropagation();
    return handleGoogleLogin();
  }
  if (action === 'forgot-password') {
    event.preventDefault();
    event.stopImmediatePropagation();
    return handleForgotPassword();
  }
  if (action === 'begin-mfa-enroll') {
    event.preventDefault();
    event.stopImmediatePropagation();
    return startMfaEnrollment();
  }
  if (action === 'close-security') {
    event.preventDefault();
    event.stopImmediatePropagation();
    return closeSecurityModal();
  }
  if (action === 'open-onboarding') {
    event.preventDefault();
    event.stopImmediatePropagation();
    return openOnboarding(auth.currentUser);
  }
  if (action === 'skip-onboarding') {
    event.preventDefault();
    event.stopImmediatePropagation();
    return skipOnboarding();
  }
  if (action === 'logout') {
    event.preventDefault();
    event.stopImmediatePropagation();
    signOut(auth).then(() => notify('Has cerrado tu sesión.')).catch(() => notify('No pudimos cerrar la sesión.'));
  }
  if (action === 'export-data') {
    event.preventDefault();
    event.stopImmediatePropagation();
    return exportAccountData();
  }
  if (action === 'delete-account') {
    event.preventDefault();
    event.stopImmediatePropagation();
    return deleteAccount();
  }
  if (action === 'new-post') {
    event.preventDefault();
    event.stopImmediatePropagation();
    return createModeratedPost();
  }
}, true);

window.addEventListener('nsb:dashboard', () => {
  renderSecurityCard();
  renderAccountControls();
  renderProfileTopics();
  renderPersonalizedPanel();
  const profile = auth.currentUser ? profileFromUser(auth.currentUser) : null;
  if (auth.currentUser && !hasCompletedPersonalization(profile)) openOnboarding(auth.currentUser);
});

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    lastFinalizedUid = null;
    closeOnboarding();
    if (!pendingVerification) window.__setNsbUser(null);
    return;
  }
  if (pendingVerification || (lastFinalizedUid === user.uid && window.__nsbCurrentUser)) return;
  if (!user.emailVerified && !isGoogleUser(user)) notify('Revisa tu correo para completar la verificación de tu cuenta.');
  await finalizeAuthenticatedSession(user);
});
