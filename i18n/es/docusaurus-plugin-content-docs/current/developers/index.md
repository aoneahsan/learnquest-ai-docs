---
id: index
slug: /developers
title: "Conectar LearnQuest con otra app"
sidebar_label: "Resumen"
description: "Cuatro maneras de dejar que otra app lea tu mapa de LearnQuest: claves, asistentes, webhooks y calendarios, y lo que nunca sale sobre un niño."
---

# Conectar LearnQuest con otra app

Una madre, un padre o un docente puede dejar que otra app lea su mapa o le cree actividades. Hay cuatro maneras de hacerlo, y todas están en [Cuenta, Conexiones](https://learnqai.aoneahsan.com/settings/developers).

| Quieres | Usa | Empieza aquí |
|---|---|---|
| Preguntar a Claude, ChatGPT o Cursor por la semana | Un asistente | [Conecta un asistente](/developers/assistants) |
| Leer tu mapa desde tu propio script | Una clave de acceso | [Usa la API](/developers/api) |
| Enterarte enseguida de una parada terminada | Un webhook | [Recibe webhooks](/developers/webhooks) |
| Ver las fechas de entrega en tu calendario | Un enlace de calendario | [Más abajo](#due-dates-in-your-calendar) |

## ¿Qué sale de LearnQuest sobre un niño?

Las paradas terminadas, y nada que diga de quién son. Cada parada lleva la tierra, de una a tres estrellas, el día y un id de aprendiz creado solo para tu cuenta. Otro guía del mismo niño ve un id distinto.

Un nombre, una edad, un avatar, un amigo o un ánimo nunca salen, por ninguna de las cuatro maneras.

## ¿Qué puede conectar cada plan?

| | Gratis | Familia y Aula |
|---|---|---|
| Claves de acceso | 5 | 25 |
| Direcciones de webhook | 3 | 20 |
| Asistentes conectados | 3 | 10 |
| Enlaces de calendario | 3 | 10 |
| Solicitudes por día, de claves y asistentes en conjunto | 5,000 | 50,000 |

Tus propios números están en la pestaña Uso. La cuenta vinculada de un adolescente no puede crear conexiones.

## Fechas de entrega en tu calendario {#due-dates-in-your-calendar}

Los docentes pueden crear un enlace que muestra cada misión que asignan en su fecha de entrega. En Conexiones, abre Calendario y elige **Crear un enlace**. Después pégalo donde tu calendario agrega un calendario desde una dirección web.

Google, Apple y Outlook deciden cada cuánto miran, así que una fecha de entrega nueva puede tardar horas en aparecer. Cualquiera que tenga el enlace puede leer esas fechas. Si llega a quien no debe, desactívalo y crea otro.

## Mantenerlo seguro

- Activa el [acceso en dos pasos](/guides/two-step-sign-in). Después de eso, crear o mostrar una clave pide un código nuevo.
- Dale a cada script su propia clave. Así puedes desactivar una sin romper las demás.
- Te enviamos un correo cuando se crea una clave, se conecta una app o se agrega una dirección de webhook. Si no fuiste tú, abre Conexiones y desactívala.
