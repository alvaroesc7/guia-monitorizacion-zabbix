import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'es-ES',
  title: 'Monitorización con Zabbix',
  description: 'Guía de Monitorización de Redes y Sistemas: Zabbix, agentes de red y alertas de servicio',
  base: '/guia-monitorizacion-zabbix/',
  lastUpdated: true,

  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Guía', link: '/guia/introduccion' },
      { text: 'Agentes y alertas', link: '/agentes/agentes' }
    ],

    sidebar: [
      {
        text: 'Fundamentos de Zabbix',
        items: [
          { text: 'Introducción y arquitectura', link: '/guia/introduccion' },
          { text: 'Instalación del servidor', link: '/guia/instalacion' }
        ]
      },
      {
        text: 'Agentes y alertas',
        items: [
          { text: 'Agentes de red y SNMP', link: '/agentes/agentes' },
          { text: 'Triggers y alertas de servicio', link: '/agentes/alertas' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/alvaroesc7/guia-monitorizacion-zabbix' }
    ],

    footer: {
      message: 'Álvaro Escalante Ramos · 2º SMR · Carmona',
      copyright: 'Documentación generada con VitePress'
    },

    outline: { label: 'En esta página' },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    lastUpdatedText: 'Última actualización'
  }
})
