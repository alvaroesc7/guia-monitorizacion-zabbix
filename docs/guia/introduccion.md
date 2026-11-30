# Introducción y arquitectura de Zabbix

**Zabbix** es una plataforma de monitorización de código abierto que permite vigilar en tiempo real el estado de servidores, equipos de red, máquinas virtuales, aplicaciones y servicios. Recoge métricas (CPU, memoria, tráfico, latencia, disponibilidad…), las guarda en una base de datos y avisa cuando algo se sale de lo normal.

## ¿Por qué monitorizar?

En una red de empresa, enterarse de un fallo cuando llama el usuario ya es tarde. Con la monitorización:

- Se detectan **caídas de servicio** (web, DNS, DHCP, FTP…) en segundos.
- Se ven **tendencias**: un disco que se llena poco a poco o un enlace saturado en horas punta.
- Se tiene un **histórico** para justificar ampliaciones de hardware o ancho de banda.

## Arquitectura

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 1.5rem; align-items: center; margin: 1.5rem 0;">
<div>

![Esquema de la arquitectura de Zabbix](/capturas/arquitectura-zabbix.svg)

</div>
<div>

Zabbix sigue un modelo **cliente-servidor** formado por varias piezas:

- **Zabbix Server**: el núcleo. Recibe los datos, evalúa los *triggers* y lanza las acciones.
- **Base de datos** (MySQL/MariaDB o PostgreSQL): guarda configuración, históricos y eventos.
- **Frontend web** (PHP + Apache/Nginx): el panel desde el que se administra todo.
- **Zabbix Agent**: pequeño servicio instalado en cada equipo que envía métricas al servidor.
- **Zabbix Proxy** (opcional): recoge datos en sedes remotas y los reenvía al servidor.

</div>
</div>

::: info Puertos que hay que conocer
El agente escucha en el puerto **10050/TCP** (comprobaciones pasivas) y el servidor recibe datos en el **10051/TCP** (comprobaciones activas y proxys). Ambos deben estar permitidos en el cortafuegos.
:::

## Conceptos básicos

| Concepto | Qué es |
|---|---|
| **Host** | Cualquier equipo monitorizado (servidor, switch, impresora…). |
| **Item** | Una métrica concreta que se recoge, por ejemplo `system.cpu.load`. |
| **Trigger** | Expresión lógica que decide si hay un problema. |
| **Template** | Plantilla con items, triggers y gráficas reutilizables. |
| **Action** | Lo que se hace cuando salta un trigger (enviar correo, ejecutar un script…). |

::: tip Consejo
Usa siempre **plantillas** (*templates*) en lugar de crear items a mano en cada host: si mañana cambias un umbral, lo cambias una sola vez.
:::
