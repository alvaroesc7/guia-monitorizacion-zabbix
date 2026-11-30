# Instalación del servidor Zabbix

En esta guía se instala **Zabbix 7.0 LTS** sobre **Ubuntu Server 24.04** con MySQL y Apache.

## 1. Añadir el repositorio oficial

```bash
wget https://repo.zabbix.com/zabbix/7.0/ubuntu/pool/main/z/zabbix-release/zabbix-release_latest_7.0+ubuntu24.04_all.deb
sudo dpkg -i zabbix-release_latest_7.0+ubuntu24.04_all.deb
sudo apt update
```

## 2. Instalar servidor, frontend y agente

```bash
sudo apt install -y zabbix-server-mysql zabbix-frontend-php \
  zabbix-apache-conf zabbix-sql-scripts zabbix-agent2 mysql-server
```

## 3. Crear la base de datos

```sql
CREATE DATABASE zabbix CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;
CREATE USER 'zabbix'@'localhost' IDENTIFIED BY 'ContraseñaSegura';
GRANT ALL PRIVILEGES ON zabbix.* TO 'zabbix'@'localhost';
SET GLOBAL log_bin_trust_function_creators = 1;
```

Importar el esquema inicial:

```bash
zcat /usr/share/zabbix-sql-scripts/mysql/server.sql.gz | \
  mysql --default-character-set=utf8mb4 -uzabbix -p zabbix
```

::: warning Importante
Después de importar el esquema, vuelve a poner `log_bin_trust_function_creators = 0` en MySQL para no dejar abierta esa opción.
:::

## 4. Configurar el servidor

Edita `/etc/zabbix/zabbix_server.conf` y añade la contraseña de la base de datos:

```ini
DBName=zabbix
DBUser=zabbix
DBPassword=ContraseñaSegura
```

## 5. Arrancar los servicios

```bash
sudo systemctl restart zabbix-server zabbix-agent2 apache2
sudo systemctl enable zabbix-server zabbix-agent2 apache2
```

## 6. Asistente web

Abre en el navegador `http://IP-DEL-SERVIDOR/zabbix` y sigue el asistente. El usuario por defecto es **Admin** con contraseña **zabbix**.

![Panel principal de Zabbix tras la instalación](/capturas/panel-zabbix.svg)

::: danger Seguridad
Cambia la contraseña del usuario **Admin** nada más entrar por primera vez.
:::
