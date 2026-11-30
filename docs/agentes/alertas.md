# Triggers y alertas de servicio

Recoger datos no sirve de mucho si nadie se entera cuando algo va mal. Para eso Zabbix tiene **triggers** (detectan el problema) y **acciones** (avisan a alguien).

## Triggers

Un trigger es una expresión que se evalúa cada vez que llega un dato nuevo. Algunos ejemplos:

```txt
# El agente lleva 5 minutos sin responder
nodata(/srv-ubuntu-01/agent.ping,5m)=1

# La CPU supera el 90 % de media durante 10 minutos
avg(/srv-ubuntu-01/system.cpu.util,10m)>90

# Queda menos de un 10 % libre en la partición raíz
last(/srv-ubuntu-01/vfs.fs.size[/,pfree])<10

# El servicio web (puerto 80) está caído
last(/srv-ubuntu-01/net.tcp.service[http])=0
```

## Severidades

| Severidad | Uso recomendado |
|---|---|
| Information | Datos informativos, sin acción. |
| Warning | Algo a vigilar (disco al 80 %). |
| Average | Problema que afecta parcialmente. |
| High | Servicio importante caído. |
| Disaster | Caída total, hay que actuar ya. |

## Acciones y medios de aviso

1. En **Alertas → Tipos de medio** se configura el correo (SMTP) o Telegram.
2. En **Usuarios → Medios** se indica a qué dirección o chat llega cada aviso.
3. En **Alertas → Acciones → Acciones de trigger** se crea una acción con la condición *Severidad del trigger ≥ High*.

Plantilla de mensaje del correo:

```txt
Asunto: [{TRIGGER.SEVERITY}] {HOST.NAME}: {EVENT.NAME}
Problema iniciado a las {EVENT.TIME} del {EVENT.DATE}
Host: {HOST.NAME} ({HOST.IP})
Estado actual: {ITEM.LASTVALUE}
```

::: warning Cuidado con la fatiga de alertas
Si todo genera un aviso, al final nadie lee ninguno. Envía notificaciones solo para severidad **High** o superior y deja el resto en el panel.
:::

::: info Recuperación
Marca *Operaciones de recuperación* en la acción para recibir también un mensaje cuando el problema se resuelve.
:::
