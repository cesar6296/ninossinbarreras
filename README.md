# Niños Sin Barreras

Prototipo de plataforma web comunitaria para familias de niñas y niños con discapacidad o neurodivergencia.

## Qué cubre del Business Model Canvas

- **Propuesta de valor:** orientación general, materiales, directorio de especialistas, centros de apoyo y comunidad en un solo lugar.
- **Segmentos:** familias y tutores; también contempla especialistas y organizaciones.
- **Canales:** sitio web y puntos de entrada para futuras redes sociales, alianzas y escuelas.
- **Relación con clientes:** perfil personal, foro de acompañamiento y seguimiento de recursos.
- **Socios clave:** especialistas, centros, escuelas, fundaciones e instituciones; la validación de aliados todavía está pendiente.
- **Actividades y recursos clave:** contenido, materiales, directorios, mapa y moderación están representados en el prototipo; todavía falta conectarlos a datos reales.
- **Ingresos y costos:** patrocinios, donaciones, convenios y visibilidad aparecen como hipótesis por validar, no como cobros activos.

## Autenticación con Firebase

La interfaz usa Firebase Authentication para:

- correo y contraseña;
- inicio de sesión y registro con Google;
- envío de verificación del correo al crear una cuenta;
- recuperación de contraseña por correo;
- verificación en dos pasos por SMS, tanto para activarla desde el perfil como para completar el inicio de sesión.

Después del primer acceso, la persona debe completar un perfil inicial con la etapa, las necesidades de apoyo, las condiciones que desea considerar y sus temas de interés antes de entrar al panel. Así las recomendaciones parten de lo que la familia indicó y no de una selección al azar. Esos datos pueden editarse después desde **Mi perfil** y alimentan la sección de recomendaciones del panel. La página pública **/recursos** también tiene un formulario de orientación para explorar la biblioteca sin crear una cuenta; al iniciar sesión, el perfil personalizado es obligatorio.

Después de iniciar sesión, la aplicación dirige a `/mi-perfil`. Esa ruta muestra el perfil solamente cuando existe una sesión activa; si no, presenta el aviso para crear una cuenta o iniciar sesión.

## Variables de Vercel

En Vercel abre **Settings > Environment Variables** y agrega estas variables para `Production`, `Preview` y `Development`:

```text
FIREBASE_API_KEY=AIzaSyCW7L3cKX3kBoD9rJbFUd9Ah9GCSQpbprc
FIREBASE_AUTH_DOMAIN=children-sin-barreras.firebaseapp.com
FIREBASE_PROJECT_ID=children-sin-barreras
FIREBASE_STORAGE_BUCKET=children-sin-barreras.firebasestorage.app
FIREBASE_MESSAGING_SENDER_ID=43645399725
FIREBASE_APP_ID=1:43645399725:web:7bf611b14d6ce9eac4cc24
FIREBASE_MEASUREMENT_ID=G-94BZEZS90C
```

Son identificadores públicos de la aplicación web; no agregues claves privadas de Firebase, cuentas de servicio ni `private_key`. `build.mjs` genera `firebase-env.js` durante el despliegue. Si no agregas las variables, el proyecto conserva la configuración pública de respaldo para desarrollo.

Para que el segundo factor funcione en producción, hay que habilitar **SMS Multi-factor Authentication** en Firebase Authentication y actualizar el proyecto a Identity Platform, tal como indica la consola. También deben mantenerse autorizados `localhost` y `ninossinbarreras.vercel.app`.

## Perfil, privacidad y Firestore

El perfil guarda únicamente selecciones generales para personalizar la experiencia. No se deben guardar expedientes, diagnósticos detallados, medicamentos, fotografías identificables ni datos que permitan identificar a una niña o niño. La aplicación conserva una copia local y, cuando Firestore está habilitado, sincroniza el perfil en `profiles/{uid}`.

El archivo `firestore.rules` permite que cada persona lea, cree, actualice o elimine solamente su propio perfil. También limita el número de temas y condiciones guardadas y bloquea cualquier otra colección. Para publicarlo:

1. En Firebase Console abre **Build > Firestore Database** y crea la base de datos.
2. En **Rules**, pega el contenido de `firestore.rules` y pulsa **Publish**.
3. Si tienes Firebase CLI configurado, desde esta carpeta puedes ejecutar `firebase deploy --only firestore:rules`.

La app seguirá funcionando con la copia local si Firestore todavía no está activo, pero para tener el perfil disponible en otros dispositivos hay que publicar las reglas y crear la base de datos. Antes de producción también conviene agregar aviso de privacidad, consentimiento de la persona adulta responsable, procedimiento para borrar datos y revisión legal local.

## Cómo probarlo localmente

No abras `index.html` directamente con `file://`, porque los módulos de Firebase y Google necesitan un origen web autorizado. Usa Live Server, Vercel o un servidor estático local.

```bash
python3 -m http.server 4173
```

Después abre `http://localhost:4173` y prueba:

1. Crear cuenta: se abre el perfil de inmediato y se envía un correo de verificación.
2. Iniciar sesión o entrar con Google; al autenticarse se ocultan los controles de acceso público.
3. Ir a **Mi perfil** y activar la verificación en dos pasos.
4. Cerrar sesión y volver a entrar para recibir el código SMS.
5. Usar **¿Olvidaste tu contraseña?** desde el formulario de acceso.
6. Abrir **/recursos**, responder el formulario de orientación y comprobar que aparecen temas recomendados.
7. Con sesión iniciada, revisar **Mi perfil** y cambiar necesidades o condiciones; esos cambios deben reflejarse en el panel.

## Rutas públicas

- `/secciones`: punto de entrada a las áreas del proyecto.
- `/recursos`: biblioteca general de temas y ejercicios.
- `/recursos/desarrollo-emocional` y otras rutas de tema: ejercicios relacionados y migajas de pan.
- `/ejercicios/semaforo-de-emociones` y otras rutas de ejercicio: instrucciones paso a paso.
- `/participa`: familias, especialistas, organizaciones y comunidad.
- `/proyecto`: explicación del proyecto y resumen de su modelo.
- `/mi-perfil`: perfil privado después de iniciar sesión.

La portada es intencionalmente breve: presenta el propósito y tres caminos principales, mientras que el contenido completo vive en `/recursos`, `/secciones`, `/participa` y en las páginas individuales de ejercicios. Las tarjetas de recursos llevan a contenido navegable real y las migajas de pan ayudan a regresar a la sección anterior.

`vercel.json` incluye las reglas para que estas rutas carguen `index.html` cuando alguien entra directamente desde la barra del navegador.

Nota: `python3 -m http.server` sirve los archivos, pero no hace rewrites de SPA para una ruta escrita directamente como `/mi-perfil`; desde la portada sí puedes navegar internamente. En Vercel, `vercel.json` resuelve las rutas directas.

## Pendientes antes de producción

El directorio, mapa, foro, contenido editorial, moderación, perfiles de especialistas, verificación documental, reglas de Storage y las hipótesis de ingresos aún requieren backend, datos verificados y validación con familias y especialistas. Las recomendaciones son una orientación educativa, no un diagnóstico. El proyecto no debe vender ni compartir información de pacientes; cualquier colaboración con centros debe usar datos agregados, consentimiento y controles de acceso separados.
