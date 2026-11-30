# Agentes de red y SNMP

Para que Zabbix sepa qué ocurre dentro de un equipo necesita una forma de **recoger datos**. Las dos más habituales son el **agente de Zabbix** y el protocolo **SNMP**.

## Zabbix Agent 2 en Linux

```bash
sudo apt install -y zabbix-agent2
sudo nano /etc/zabbix/zabbix_agent2.conf
```

Parámetros mínimos del fichero de configuración:

```ini
Server=192.168.10.5          # IP del servidor Zabbix (comprobaciones pasivas)
ServerActive=192.168.10.5    # IP del servidor (comprobaciones activas)
Hostname=srv-ubuntu-01       # Debe coincidir con el nombre del host en el frontend
```

```bash
sudo systemctl restart zabbix-agent2
sudo systemctl enable zabbix-agent2
```

## Zabbix Agent 2 en Windows Server

1. Descarga el instalador MSI desde la web oficial de Zabbix.
2. Indica el **nombre del host**, la **IP del servidor** y marca *Add agent location to PATH*.
3. Abre el puerto en el cortafuegos:

```powershell
New-NetFirewallRule -DisplayName "Zabbix Agent" -Direction Inbound `
  -Protocol TCP -LocalPort 10050 -Action Allow
```

## Pasivo frente a activo

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 1.5rem; align-items: center; margin: 1.5rem 0;">
<div>

![Comprobaciones pasivas y activas del agente](/capturas/agente-pasivo-activo.svg)

</div>
<div>

- **Pasivo**: el servidor *pregunta* al agente (puerto 10050) y este responde con el valor.
- **Activo**: el agente pide al servidor la lista de items y le *envía* los datos él mismo (puerto 10051).

El modo activo funciona mejor cuando el equipo está detrás de NAT o de un cortafuegos que no deja entrar conexiones.

</div>
</div>

## Equipos de red con SNMP

Switches, routers, puntos de acceso o impresoras no admiten agente, pero casi todos hablan **SNMP**. En el equipo se activa SNMP con una comunidad de solo lectura y en Zabbix se añade una interfaz SNMP al host con una plantilla como *Network Generic Device by SNMP*.

```bash
# Comprobar desde el servidor que el switch responde por SNMP
snmpwalk -v2c -c publica 192.168.10.1 1.3.6.1.2.1.1
```

::: tip Buenas prácticas
Usa **SNMPv3** siempre que el equipo lo permita: añade autenticación y cifrado, mientras que v1/v2c envían la comunidad en texto claro.
:::
