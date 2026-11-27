import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {
  EmailAuthProvider,
  GoogleAuthProvider,
  PhoneAuthProvider,
  PhoneMultiFactorGenerator,
  RecaptchaVerifier,
  createUserWithEmailAndPassword,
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

const firebaseConfig = {
  apiKey: 'AIzaSyCW7L3cKX3kBoD9rJbFUd9Ah9GCSQpbprc',
  authDomain: 'children-sin-barreras.firebaseapp.com',
  projectId: 'children-sin-barreras',
  storageBucket: 'children-sin-barreras.firebasestorage.app',
  messagingSenderId: '43645399725',
  appId: '1:43645399725:web:7bf611b14d6ce9eac4cc24',
  measurementId: 'G-94BZEZS90C'
};

const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

const modal = document.querySelector('#modal-backdrop');
const securityBackdrop = document.querySelector('#security-backdrop');
const securityContent = document.querySelector('#security-content');
let pendingVerification = false;
let recaptchaVerifier = null;
let mfaState = null;

function notify(message) {
  if (typeof window.toast === 'function') window.toast(message);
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
}

function firebaseMessage(error) {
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
    firebaseUser: user
  };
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
}

function saveProfileForUser(user, profile) {
  localStorage.setItem(`nsb-profile-${user.uid}`, JSON.stringify({
    role: profile.role || 'familia',
    city: profile.city || '',
    interest: profile.interest || ''
  }));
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
    if (!credential.user.emailVerified) {
      pendingVerification = false;
      await signOut(auth);
      return notify('Revisa tu correo y confirma tu cuenta antes de iniciar sesión.');
    }
    pendingVerification = false;
    window.__setNsbUser(profileFromUser(credential.user));
    notify('Sesión iniciada correctamente.');
  } catch (error) {
    pendingVerification = false;
    if (error.code === 'auth/multi-factor-auth-required') return sendSignInChallenge(error);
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
    saveProfileForUser(credential.user, { role });
    await signOut(auth);
    pendingVerification = false;
    openLoginModal();
    notify('Cuenta creada. Revisa tu correo para verificarla antes de entrar.');
  } catch (error) {
    pendingVerification = false;
    if (auth.currentUser) await signOut(auth);
    notify(firebaseMessage(error));
  }
}

async function handleGoogleLogin() {
  try {
    pendingVerification = false;
    await signInWithPopup(auth, googleProvider);
    notify('Sesión iniciada con Google.');
  } catch (error) {
    if (error.code === 'auth/multi-factor-auth-required') return sendSignInChallenge(error);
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
  if (action === 'logout') {
    event.preventDefault();
    event.stopImmediatePropagation();
    signOut(auth).then(() => notify('Has cerrado tu sesión.')).catch(() => notify('No pudimos cerrar la sesión.'));
  }
}, true);

window.addEventListener('nsb:dashboard', renderSecurityCard);

onAuthStateChanged(auth, (user) => {
  if (!user) {
    if (!pendingVerification) window.__setNsbUser(null);
    return;
  }
  if (pendingVerification) return;
  if (!user.emailVerified && !isGoogleUser(user)) {
    signOut(auth);
    return notify('Verifica tu correo electrónico antes de entrar.');
  }
  window.__setNsbUser(profileFromUser(user));
});
