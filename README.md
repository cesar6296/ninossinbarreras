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
- verificación del correo al crear una cuenta;
- recuperación de contraseña por correo;
- verificación en dos pasos por SMS, tanto para activarla desde el perfil como para completar el inicio de sesión.

Después del primer acceso, la persona completa un perfil inicial con sus temas de interés y la etapa de desarrollo de la niña, niño o adolescente que acompaña. Esos temas pueden editarse después desde **Mi perfil** y alimentan la sección de recomendaciones del panel.

Para que el segundo factor funcione en producción, hay que habilitar **SMS Multi-factor Authentication** en Firebase Authentication y actualizar el proyecto a Identity Platform, tal como indica la consola. También deben mantenerse autorizados `localhost` y `ninossinbarreras.vercel.app`.

## Cómo probarlo localmente

No abras `index.html` directamente con `file://`, porque los módulos de Firebase y Google necesitan un origen web autorizado. Usa Live Server, Vercel o un servidor estático local.

```bash
python3 -m http.server 4173
```

Después abre `http://localhost:4173` y prueba:

1. Crear cuenta: verifica el correo recibido.
2. Iniciar sesión o entrar con Google.
3. Ir a **Mi perfil** y activar la verificación en dos pasos.
4. Cerrar sesión y volver a entrar para recibir el código SMS.
5. Usar **¿Olvidaste tu contraseña?** desde el formulario de acceso.

## Rutas públicas

- `/secciones`: punto de entrada a las áreas del proyecto.
- `/recursos`: biblioteca general de temas y ejercicios.
- `/recursos/desarrollo-emocional` y otras rutas de tema: ejercicios relacionados y migajas de pan.
- `/ejercicios/semaforo-de-emociones` y otras rutas de ejercicio: instrucciones paso a paso.
- `/participa`: familias, especialistas, organizaciones y comunidad.
- `/proyecto`: explicación del proyecto y resumen de su modelo.

`vercel.json` incluye las reglas para que estas rutas carguen `index.html` cuando alguien entra directamente desde la barra del navegador.

## Pendientes antes de producción

El directorio, mapa, foro, contenido editorial, moderación, perfiles de especialistas, verificación documental, avisos legales, reglas de Firestore/Storage y las hipótesis de ingresos aún requieren backend, datos verificados y validación con familias y especialistas. No se deben publicar datos médicos ni información identificable de menores.
