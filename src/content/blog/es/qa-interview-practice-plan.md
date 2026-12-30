---
title: 'Práctica de entrevista para QA: un plan de 30 minutos'
date: 2026-10-27
locale: es
summary: 'Un bug realista y seis pasos cortos: aclarar el riesgo, diseñar unas pocas pruebas, buscar la causa, reportar el defecto, elegir qué automatizar y revisarte.'
---

En las entrevistas de QA casi nunca te piden recitar definiciones. Te dan una funcionalidad rota y
miran qué haces con ella: qué preguntas, qué pruebas primero, cómo buscas la causa y cómo se la
explicas al equipo.

Aquí tienes un plan de 30 minutos para hacerlo solo, con alguien o en Mentarika. Usa todo el
tiempo un mismo bug inventado:

> Una tienda añadió códigos de descuento. A veces el cliente ve «pago realizado», pero el pedido
> sigue «pendiente».

## Minutos 0–4: primero, preguntas

Haz solo preguntas que cambien lo que vas a probar. ¿Se pueden combinar dos códigos? ¿Cuándo se
reserva el stock? ¿Puede el proveedor de pagos enviar su confirmación dos veces? ¿Qué significa
«pendiente» para el cliente, para soporte y para el almacén?

Después di en voz alta dos o tres suposiciones. Por ejemplo: un descuento nunca deja el total en
negativo y un pedido pagado nunca se cobra dos veces. Di qué fallos cuestan dinero o dejan al
cliente sin su pedido. Esos son los que pruebas primero.

## Minutos 4–11: unos pocos casos de prueba

Elige casos que detecten distintos tipos de fallo:

- un código válido en una cesta que cumple las condiciones: el recibo muestra el mismo total;
- un código caducado: no se aplica y la cesta y el importe no cambian;
- dos personas usan a la vez el último canje de un código limitado;
- el pago funciona, pero la confirmación llega tarde o dos veces.

Cada caso necesita un estado inicial, una acción y un resultado que se pueda ver. «Probar la API»
no es un caso. «Enviar la misma confirmación de pago dos veces y comprobar que el pedido cambia de
estado una sola vez» sí lo es.

Luego decide: si tuvieras diez minutos antes del lanzamiento, ¿qué caso ejecutarías primero y por
qué?

## Minutos 11–18: buscar la causa

«Pagado pero pendiente» es un síntoma. Enumera las posibles causas:

- el proveedor aceptó el pago, pero su confirmación nunca llegó;
- la confirmación llegó, pero la comprobación de firma la rechazó;
- la actualización del pedido falló;
- la pantalla del cliente muestra datos antiguos.

Di qué revisarías y en qué orden: el estado en el proveedor, la respuesta a su confirmación, el
estado del pedido, lo que ve el cliente. Para cada comprobación, di qué resultado descartaría una
causa. Separa «lo que sé» de «lo que aún tengo que comprobar».

Usa datos inventados. Nunca pegues datos reales de clientes, tokens o datos de pago en una
práctica.

## Minutos 18–23: reportar el bug

Da un reporte corto en voz alta: qué está roto, dónde, las condiciones previas, los pasos mínimos,
el resultado esperado y el real, y tus pruebas. La gravedad es cuánto daña a los clientes; la
prioridad, lo pronto que hay que arreglarlo. Pueden no coincidir.

Termina con un traspaso: ¿se reproduce?, ¿hay una solución temporal?, ¿qué sigue sin saberse? No
nombres una causa raíz antes de que las pruebas la respalden.

## Minutos 23–27: qué automatizar

Elige una comprobación que merezca la pena y di dónde va. La confirmación duplicada encaja en una
prueba de API o de integración. Una pequeña prueba de interfaz puede comprobar lo que ve el
cliente. Di qué datos usa, cómo sabe que ha pasado y cómo limpia después.

Si una prueba de interfaz falla a ratos, busca el motivo antes de añadir reintentos: tiempos,
datos compartidos, selectores frágiles.

## Minutos 27–30: revisar y repetir

Hazte cinco preguntas:

1. ¿Aclaré lo que no estaba claro?
2. ¿Probé primero lo más arriesgado?
3. ¿Se puede ver si cada prueba pasó?
4. ¿Busqué la causa con pruebas y no adivinando?
5. ¿Podría un desarrollador trabajar con mi reporte?

Después repite tu respuesta más floja una vez, con una mejora.

Qué cambia con el nivel: un junior muestra casos claros y reportes reproducibles. Un middle además
conecta servicios, capas de prueba e investigación. Un senior defiende las concesiones del
lanzamiento, el riesgo que queda y cómo lo vigilará el equipo.

## Practícalo con un entrevistador

QA es uno de los roles de Mentarika. La entrevista cubre diseño de pruebas, pruebas de API,
investigación de bugs, automatización y estrategia de calidad, repregunta sobre tus respuestas y
termina con un informe. [Empieza gratis](https://app.mentarika.app/?lang=es).
