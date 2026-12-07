# Revision de terminos de servicio: Sightengine y Azure AI Content Safety (2026-12-07)

Este documento no es asesoria legal. Resume lo que dicen los textos publicados por cada proveedor el dia en que se leyeron (2026-12-07), con enlace y fecha, y senala riesgos y ajustes. No se hizo ningun cambio de arquitectura. Los terminos pueden cambiar: conviene guardar una copia fechada de cada pagina.

Alcance: Sightengine (analisis principal) y Azure AI Content Safety (respaldo si Sightengine falla). Google Vision se elimino de la app y no se reviso.

## 1. Sightengine (Kozelo SAS, Paris)

Fuentes leidas: Terms of Service (actualizados el 7 de abril de 2026) https://sightengine.com/policies/terms ; Privacy Policy https://sightengine.com/policies/privacy ; Acceptable Use Policy (actualizada el 9 de noviembre de 2026) https://sightengine.com/policies/acceptable-use ; Data Processing Addendum https://sightengine.com/policies/dpa ; Sub-processors https://sightengine.com/policies/subprocessors

| Pregunta | Que dicen los textos | Estado |
|---|---|---|
| Uso con menores de edad | La Privacy Policy (seccion 7, Children) dice: "Our services are not intended for anyone under 18. We do not knowingly collect personal data from children." Esa politica cubre su sitio y su panel; el contenido que llega por la API se rige por el DPA. La AUP prohibe usar el servicio "for the purpose of exploiting, harming, or attempting to exploit or harm minors in any way, including by exposing them to inappropriate content". Los Terms (4.5 m) prohiben cualquier uso que implique explotacion o abuso sexual infantil. | Riesgo. El publico de VeraShield son adolescentes de 13 a 17 y las imagenes pueden mostrar a menores. No hay una excepcion escrita para este caso. |
| Entrenamiento con las imagenes | La Privacy Policy dice que el contenido enviado a la API "is only used to return results" y que no entrena sus modelos, salvo el contenido que se envia a su Feedback API (Terms 9.3 y DPA 2.3, 4.4). Sus Terms (4.5 q) prohiben ademas que el cliente use el servicio para entrenar modelos. VeraShield no usa la Feedback API (no hay ninguna llamada en `api/`). | Sin riesgo mientras no se use la Feedback API. |
| Conservacion | "Your content is deleted after processing, unless you ask us to keep it or we are required to. Technical logs are deleted automatically after a limited period." El DPA (4.3) fija hasta 90 dias para borrar datos tras terminar el contrato. | Coherente con lo que dice /privacy. No se pudo verificar el plazo de los registros tecnicos ("limited period"). |
| Consentimiento de madres, padres o tutores | Terms 4.7: el cliente garantiza que tiene todos los derechos y consentimientos, "including any required parental consent under the Children's Online Privacy Protection Act or similar laws", y que dio los avisos de privacidad necesarios. DPA 2.1.1 y 2.1.2: el cliente (VeraShield) es el responsable del tratamiento y Sightengine el encargado; el cliente es responsable de los avisos y consentimientos. DPA 2.1.7: el cliente responde por los datos y por como los obtuvo. | Riesgo principal. VeraShield no pide edad ni consentimiento y no puede verificarlos. Hay que decidir con una persona abogada si hace falta y como (ver recomendaciones). |
| Transferencias y ubicacion | "Most of our processing happens on datacenters within the European Union"; hay encargados secundarios en Estados Unidos (AWS, Google, OVH US). El DPA incluye clausulas contractuales tipo. El anexo "solo UE/Reino Unido" aplica a clientes ubicados alli; VeraShield esta en Mexico, asi que no aplica. | /privacy ya dice que la imagen sale del pais y puede procesarse en otros paises. |
| Plan gratuito | Terms 2.2: los planes gratuitos se ofrecen "as is" y pueden suspenderse o terminarse en cualquier momento sin motivo. Terms 4.5 h: el servicio es solo para el personal o los usuarios finales del cliente. | Riesgo operativo. No se sabe que plan usa VeraShield: confirmarlo. |
| Decisiones automaticas | La AUP prohibe practicas vetadas por el Reglamento de IA de la UE (2024/1689). | No aplica a este uso, a juicio de quien escribe; confirmar. |

## 2. Azure AI Content Safety (Microsoft)

Fuentes leidas: Data, privacy, and security (actualizada el 2026-02-27) https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/content-safety/data-privacy ; Overview https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview ; Transparency note https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/content-safety/transparency-note

| Pregunta | Que dicen los textos | Estado |
|---|---|---|
| Entrenamiento | "No input texts or images are stored in the model during detection ... and user inputs are not used to train, retrain, or improve the Azure AI Content Safety models." | Sin riesgo. |
| Conservacion y revision humana | Los datos "remain within Azure AI Content Safety and in the region you chose"; el monitoreo de abuso de Azure OpenAI no aplica; los datos no se guardan ni los revisan empleados de Microsoft. | Sin riesgo. La region depende de como se creo el recurso: no se conoce. |
| Menores y consentimiento | La pagina no menciona menores ni consentimiento parental; "the customer is responsible for its use and the implementation of this technology". | Sin dato. Aplica la misma responsabilidad del cliente que con Sightengine. |
| Material de abuso sexual infantil | "You can't use Azure AI Content Safety to detect illegal child exploitation images." | Limite importante: no es una herramienta para ese material. |

## 3. Hallazgo en el codigo: el respaldo de Azure no detecta deepfakes y marca todo como "alto"

`api/detect.js` (`callAzure`) llama a `image:analyze` de Azure AI Content Safety y lee `data.score`. Ese servicio no detecta imagenes generadas por IA: devuelve categorias de dano (odio, sexual, violencia, autolesion) con severidad, y no devuelve ningun `score`. Con `data.score` indefinido el calculo da `NaN`, y `scoreToBucket(NaN)` cae en la rama final, asi que el resultado es siempre nivel **alto** ("probablemente creada por IA"), sea cual sea la imagen (comprobado con una prueba de una linea).

Cuando ocurre: solo si Sightengine responde 429 o error 5xx **y** las variables `AZURE_ENDPOINT` y `AZURE_KEY` estan puestas en Vercel. No se sabe si lo estan. Si lo estan, una persona podria recibir un "alto" falso justo cuando Sightengine falla.

**Resuelto el 2026-12-07 por decision de la persona responsable:** se quito el respaldo de Azure (opcion a). Si Sightengine falla, el servidor responde "no disponible" y no se envia la imagen a ningun otro servicio. /privacy y el panel de privacidad ya no nombran a Azure. Las variables `AZURE_ENDPOINT` y `AZURE_KEY` de Vercel ya no se usan y se pueden borrar.

Opciones que se consideraron: (a) quitar el respaldo de Azure y devolver el error "detection unavailable" cuando Sightengine falle; es lo mas simple y exige actualizar /privacy y quitar la mencion a Azure; (b) cambiar a otro proveedor de deteccion de IA con respaldo real; (c) dejarlo, solo si se confirma que `AZURE_ENDPOINT` y `AZURE_KEY` no estan configuradas (el codigo muerto seguiria ahi).

## 4. Recomendaciones

1. **Consentimiento y avisos (prioridad alta).** Pedir a una persona abogada de cada pais (Mexico, India, Estados Unidos) que diga si el analisis de imagenes por parte de adolescentes requiere consentimiento de madre, padre o tutor y como probarlo. Puntos a revisar por pais: la ley mexicana de proteccion de datos personales en posesion de particulares; en India, la ley de proteccion de datos personales digitales de 2023 (que trata a las personas menores de 18 como ninas y ninos); en Estados Unidos, COPPA (aplica a menores de 13, no a los de 13 a 17) y las leyes estatales. No se afirma aqui que aplique ninguna: es una lista para revisar.
2. **Escribir a Sightengine (prioridad alta).** Preguntar por escrito (info@sightengine.com) si pueden usar el servicio para analizar imagenes subidas por adolescentes de 13 a 17 en una herramienta de ayuda a victimas, dado su texto "not intended for anyone under 18" y la clausula de consentimiento parental. Pedir la respuesta por escrito. Confirmar tambien que plan se usa.
3. **Respaldo de Azure (prioridad alta).** Decidir entre las opciones de la seccion 3. Mientras tanto, comprobar en Vercel si `AZURE_ENDPOINT` y `AZURE_KEY` existen.
4. **Mantener lo que ya reduce riesgo:** la pregunta previa de contenido sexual, la revision en el dispositivo, la ausencia de vista previa y el limite de peticiones. Alinean el uso con la clausula que prohibe enviar material de abuso sexual infantil, pero no lo garantizan.
5. **No usar la Feedback API** de Sightengine: es el unico camino por el que sus terminos permiten entrenar con las imagenes.
6. **Archivar copias fechadas** de los terminos de ambos proveedores y volver a revisarlos si cambian.
7. **/privacy** ya resume lo anterior con la frase "segun las politicas publicadas ... consultadas el 7 de diciembre de 2026". Si cambia el proveedor o su politica, actualizarla.

## 5. Estado del analisis: en pausa (2026-12-07)

Por decision de la persona responsable, el analisis con Sightengine esta **en pausa** hasta que Sightengine confirme por escrito que puede usarse con imagenes de adolescentes de 13 a 17 anos y una persona abogada resuelva el tema del consentimiento. Mientras esta en pausa:

- El paso "Revisar la imagen" muestra que esta en pausa y sigue ofreciendo el glosario y el boton para continuar; no hay zona de subida ni pregunta de contenido.
- `api/detect.js` y `api/detect-video.js` responden 503 `DETECTION_PAUSED` sin leer el archivo.
- /privacy lo dice al principio de la seccion sobre subir una imagen.
- Todo lo demas (pasos, cartas, PDF, recursos, lineas de ayuda) sigue completo.

Para reactivarlo: poner `ANALYSIS_ENABLED = true` en `lib/siteConfig.js` y desplegar. Antes, actualizar /privacy (el aviso de pausa se oculta solo) y confirmar las claves `SIGHTENGINE_API_USER` y `SIGHTENGINE_API_SECRET` en Vercel.

## 6. Otro hallazgo: dependencia sin uso

`package.json` declara `googleapis`, que ningun archivo del repo importa (solo aparece en `docs/prd.md` y `docs/product-roadmap.md`, donde se planeaba un registro anonimo en Google Sheets que no se implemento). Es una dependencia pesada sin uso. Conviene quitarla (con su `package-lock.json`) para que el codigo coincida con la promesa de no guardar datos. No se cambio en esta entrega.
