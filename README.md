# PeopleIKnow

**Remember people. Nurture relationships.**

Una memoria personal de las personas que conocemos, sus relaciones y los momentos que compartimos. No es un CRM comercial: el objetivo es cuidar una red de amigos, familia y conocidos con interés auténtico, sin convertir la amistad en una tarea administrativa.

## La experiencia principal

Abrir la app, pulsar un botón y hablar (o escribir):

> Hoy conocí a Juan Ejemplo. Es el marido de Carmen Ejemplo, el padre de un compañero de mi hijo. Trabaja de arquitecto y su cumpleaños es el 18 de marzo.

*Ejemplo ficticio.*

PeopleIKnow propone una ficha de Juan, vincula a Carmen y al compañero si ya existen, y guarda el cumpleaños sin inventar el año. Si hay dudas sobre la identidad o los datos, pide una aclaración breve. La nota original queda disponible para corregir la extracción.

También permite añadir información a una persona existente: «A Juan le gusta el senderismo», «Hoy comimos juntos» o «Preguntarle cómo le fue en la entrevista».

## MVP

1. Captura rápida por voz o texto en español e inglés.
2. Fichas de personas con nombre, alias, contacto opcional, cumpleaños parcial o completo, profesión, intereses y notas.
3. Relaciones entre personas: pareja, familiar, amistad, compañeros, conocidos por medio de otra persona. Permitir etiquetas personalizadas.
4. Historial de encuentros y conversaciones con fecha, contexto y recordatorios opcionales.
5. Búsqueda por nombre y contexto: «¿Cómo se llamaba el padre del compañero de mi hijo que conocí en la fiesta?».
6. Calendario de cumpleaños y momentos importantes; vista de personas con las que hace tiempo que no hablamos.
7. Borradores personalizados de felicitaciones o mensajes, basados únicamente en datos conocidos y revisados por el usuario. Copiar al portapapeles o compartir por WhatsApp; nunca enviar automáticamente.

## Modelo de datos propuesto

| Entidad | Responsabilidad |
| --- | --- |
| `people` | Identidad, alias, contacto opcional, fecha de cumpleaños con precisión explícita. |
| `relationships` | Persona origen, persona destino, tipo, notas y estado de confirmación. |
| `interactions` | Encuentros, conversaciones, fecha, participantes y contexto. |
| `facts` | Datos o intereses con procedencia, fecha y estado (propuesto, confirmado, corregido). |
| `captures` | Nota original de texto o transcripción y propuestas pendientes de revisión. |
| `reminders` | Fecha, recurrencia opcional, persona y motivo. |

Las relaciones son aristas entre personas; no hace falta una base de datos de grafos para la primera versión. PostgreSQL permite modelarlas y consultarlas con SQL.

El extractor de IA devuelve datos estructurados, no instrucciones ejecutables. La aplicación valida el esquema, propone coincidencias sin fusionar homónimos automáticamente, y escribe los cambios confirmados en una transacción. Los datos desconocidos permanecen desconocidos.

## Tecnología propuesta

- Backend: Laravel + PostgreSQL; API y autorización por propietario.
- **iOS primero:** Expo + React Native + TypeScript, con una interfaz de acuarela inspirada en la atmósfera cálida de Junco (papel, ilustración original, verdes suaves, tonos arcilla). Android y una web con Inertia + React pueden llegar después.
- IA: adaptador intercambiable para transcripción y extracción estructurada; posibilidad de proveedor local.
- Búsqueda: texto completo de PostgreSQL; búsqueda semántica opcional cuando exista una necesidad real.
- Despliegue: Docker y Dokploy en infraestructura propia.
- Integración nativa con el menú Compartir de iOS como siguiente fase; conectores sociales oficiales cuando sean viables.

## Privacidad por diseño

- Proyecto de código abierto bajo licencia MIT. Solo código, documentación y datos ficticios en Git; nunca la base de contactos real, contenido privado de terceros ni secretos de API.
- Los datos de las personas pertenecen al usuario: acceso autenticado, cifrado en tránsito, copias protegidas y exportación/borrado.
- Minimizar datos sensibles, especialmente los relativos a menores. No recopilar datos de terceros de redes sociales de forma automática.
- No conservar audio original por defecto tras obtener la transcripción; permitir desactivar cualquier procesamiento externo.
- Los recordatorios ayudan a conectar, no puntúan a los amigos ni generan mensajes masivos.

## Primera entrega funcional

- [ ] Alta e inicio de sesión.
- [ ] Crear y editar personas y relaciones manualmente.
- [ ] Capturar una nota y previsualizar las fichas, vínculos y hechos extraídos.
- [ ] Confirmar cambios, corregir errores y detectar duplicados.
- [ ] Buscar por nombre o contexto y visualizar el historial.
- [ ] Recordatorios de cumpleaños y generación de borradores individuales.
- [ ] Pruebas con datos exclusivamente ficticios y exportación de datos.

## Ejecutar el prototipo móvil

```sh
cd mobile
npm ci
npm run typecheck
npm start
# En un Mac con Xcode:
npm run ios
```

La primera pantalla permite navegar entre Inicio, Personas y Notas, buscar personas ficticias y capturar notas temporales. No utiliza IA, base de datos, credenciales ni contactos reales. No es una aplicación lista para producción.

## Evolución

Segunda fase: interacciones sociales con LinkedIn, Facebook, Instagram, TikTok y otras redes, mediante el flujo Compartir y, cuando haya permisos/API oficiales, integraciones opt-in. Guardar interacciones útiles y proponer borradores para revisión, sin publicar ni reaccionar automáticamente.

Consulta la [hoja de ruta](docs/roadmap.md) y la [licencia MIT](LICENSE).
