---
title: 'Práctica de entrevistas más allá del código: QA, DevOps, analistas y product managers'
date: 2026-10-28
locale: es
summary: 'Qué se pregunta en las entrevistas de seis roles distintos, un escenario de práctica para cada uno y una rutina de 20 minutos que sirve para todos.'
---

Casi todos los consejos sobre entrevistas están escritos para programadores. Pero QA, DevOps,
analistas y product managers pasan por el mismo tipo de entrevista: una pregunta, luego una
repregunta sobre lo que dijiste y otra más cuando la respuesta se vuelve vaga.

Esta guía te da un escenario de práctica por rol y una rutina corta que sirve para cualquiera.
Usa datos inventados. Nunca pegues información real de tu empresa o de clientes en una práctica.

## La rutina: 20 minutos

1. **2 minutos:** elige un escenario y di qué debe incluir una buena respuesta.
2. **10 minutos:** responde en voz alta. Di tus suposiciones. Deja que alguien, una persona o un
   entrevistador de IA, repregunte.
3. **5 minutos:** compara el feedback con lo que dijiste de verdad.
4. **3 minutos:** reescribe una respuesta floja y elige el siguiente escenario.

Haz el mismo escenario dos veces y cambia una condición la segunda vez, para tener que pensar de
nuevo en vez de repetirte.

## Desarrollo de software: un diseño que cambia sobre la marcha

Una API de pedidos recibe peticiones duplicadas cuando la red reintenta. ¿Cómo evitas pedidos
duplicados? ¿Dónde guardas la clave de idempotencia? ¿Qué pasa si el servidor cae entre guardar
el pedido y responder?

Luego sube la carga o añade un requisito y comprueba si tu respuesta aguanta. Más:
[cómo practicar diseño de sistemas por tu cuenta](/es/blog/how-to-practice-system-design-alone).

## QA: del síntoma a las pruebas

El pago se completa, pero el pedido sigue «pendiente». Nombra los casos más arriesgados, qué
pruebas reunirías y un reporte de bug corto. Di qué comprobación harías primero antes del
lanzamiento. El escenario completo está en el [plan de 30 minutos para QA](/es/blog/qa-interview-practice-plan).

## DevOps: un despliegue que rompió producción

Tras un despliegue, la tasa de errores se duplica y la versión anterior está tres despliegues
atrás. ¿Qué miras primero: el log del despliegue, las métricas, la diferencia de configuración?
¿Cuándo vuelves atrás y cuándo corriges hacia delante? ¿Qué cambias en el pipeline para que no
vuelva a pasar?

Una buena respuesta separa frenar el daño de encontrar la causa.

## Analista de negocio: una petición vaga

Una responsable pide «un informe de facturas atrasadas». ¿Qué preguntas haces antes de escribir
nada? ¿Quién usa el informe, qué cuenta como «atrasada», qué decisión debe apoyar? Después escribe
una historia de usuario con criterios de aceptación que se puedan probar.

## Analista de datos: una métrica que se movió

Los registros semanales cayeron un 15 %. Antes de explicar por qué, comprueba que la caída es
real: ¿cambió el seguimiento?, ¿es una plataforma o todas?, ¿la semana es comparable? Luego di por
qué dimensiones cortarías los datos y qué consulta SQL escribirías primero.

## Product manager: elegir qué construir

Tienes tres peticiones: una función que quiere el mayor cliente, un arreglo para un bug que molesta
a mucha gente y una idea que podría aumentar los registros. Elige una y defiéndela. Di qué métrica
te diría que funcionó y qué no construirías a propósito.

## Revisa el feedback, no solo la nota

Una nota sin pruebas no te enseña nada. Un buen feedback señala una frase concreta que dijiste y
explica qué faltó. El feedback de una IA también puede equivocarse: comprueba tú los datos y las
cifras, y de vez en cuando pide a un compañero que escuche un intento.

## Practica en Mentarika

Mentarika hace entrevistas para los seis roles: desarrollo de software (frontend, backend,
algoritmos), QA, DevOps, análisis de negocio, análisis de datos y product management, en nivel
junior, middle o senior. El entrevistador repregunta sobre tus respuestas y el informe las cita.
[Empieza gratis](https://app.mentarika.app/?lang=es).
