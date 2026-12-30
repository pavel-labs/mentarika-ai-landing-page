---
title: 'Pensar en voz alta en entrevistas de código sin liarte tú solo'
date: 2026-09-02
locale: es
summary: 'El entrevistador solo puede valorar el razonamiento que oye. Qué decir mientras resuelves un problema para que te ayude en vez de confundir a todos.'
---

Todas las guías de entrevistas dicen que pienses en voz alta. Casi ninguna dice qué decir.

Así que la gente hace una de dos cosas. O se queda callada ocho minutos y reaparece con código a
medias que nadie entiende, o narra cada tecla hasta que el entrevistador ya no sabe cuál es la
idea de verdad.

Las dos te cuestan lo mismo: el entrevistador no puede saber si sabías lo que hacías.

## Qué comprueba de verdad el entrevistador

La mayoría de entrevistadores técnicos responden a tres preguntas:

- ¿Entendió el problema antes de escribir código?
- Cuando eligió un enfoque, ¿sabía por qué?
- Cuando algo falló, ¿encontró el error o adivinó?

Nada de eso se ve en el código final. Solo existe en lo que dijiste mientras trabajabas. Por eso
importa pensar en voz alta.

## Cuatro pasos para decir en voz alta

No necesitas un guion. Necesitas cuatro puntos de control, en este orden.

1. **Repite la tarea y los límites.** Una o dos frases: qué entra, qué sale y qué das por
   supuesto. «El array está ordenado, los números se pueden repetir, devuelvo índices, no
   valores.» Aquí se detectan muchas soluciones equivocadas.
2. **Nombra las opciones y elige.** Di qué dos enfoques ves y por qué eliges uno. «La fuerza
   bruta es cuadrática. Un hash map usa más memoria pero basta una pasada. Voy con el map.» Diez
   segundos, y el entrevistador oye que comparas opciones.
3. **Di lo que haces, no lo que tecleas.** «Ahora recorro el array y miro si el número que falta
   ya está en el map» es útil. «Ahora escribo un for, i igual a cero» es ruido.
4. **Compruébalo con un ejemplo real.** Pasa a mano y en voz alta una entrada pequeña por el
   código, incluido el caso límite del paso 1.

La regla es sencilla: habla de decisiones, no de teclas.

## Si te atascas, di exactamente dónde

El silencio parece pánico. Murmurar vaguedades, también. Lo que ayuda es decir con precisión dónde
está el problema.

Compara «mmm, no sé si esto funciona» con «creo que el fallo está donde la ventana se encoge:
pierde el último elemento válido, quiero comprobar si la condición debería incluir el borde».

En los dos casos estás atascado. Pero el segundo muestra que sabes localizar un fallo y le pone
fácil al entrevistador darte una pista. Atascado y concreto es mucho mejor que atascado y callado.

## La trampa: convencerte de abandonar una respuesta correcta

También existe el problema contrario. Hay quien habla tan nervioso que abandona un enfoque que
funciona en cuanto el entrevistador no reacciona.

Dos reglas ayudan:

- Si eliges un enfoque en el paso 2, termínalo antes de cambiar. Si quieres cambiar, di primero
  por qué: «esto se complica por los duplicados, quiero replanteármelo». Un cambio explicado se
  valora muy distinto que uno en silencio.
- Toma el silencio del entrevistador como algo neutral. Normalmente solo está tomando notas.

## Cómo practicarlo

No se aprende leyendo soluciones. Tienes que decirlo mientras alguien escucha e interrumpe, porque
lo difícil es mantener la estructura mientras te hacen preguntas.

Para eso está Mentarika: un entrevistador que hace la siguiente pregunta, nota cuando te saltaste
el paso 1 y después te dice dónde tu explicación dejó de convencer. Para el código hay pruebas
aparte con tests ocultos. [Pruébalo gratis](https://app.mentarika.app/?lang=es).
