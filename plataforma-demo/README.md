# Plataforma ACT · Demo

Prototipo funcional de la plataforma digital de **A.C.T. — Inclusive Solutions** (Accessibility, Care, Training): seguridad y salud en el trabajo, inclusión laboral de personas con discapacidad y capacitación con realidad virtual, pensado para empresas en Ecuador.

> Es una **demo para validar con usuarios**. Todas las empresas y personas que aparecen son ficticias.

![Pantalla de inicio de una empresa con su lista de tareas](docs/3-inicio-tareas.png)

## Cómo probarla

1. Descarga o clona este repositorio.
2. Abre `plataforma-demo/index.html` en tu navegador (Chrome, Edge, Firefox o Safari).
3. Elige un perfil: **Tengo una empresa**, **Busco empleo** o **Soy del equipo ACT**.

No hace falta instalar nada. Fuera de claude.ai la demo funciona en **modo demostración**: carga los datos de ejemplo y guarda los cambios solo en tu navegador (`localStorage`). Para empezar de cero, borra los datos del sitio en tu navegador.

## Qué incluye

| Perfil | Secciones | Qué se puede hacer |
|---|---|---|
| Empresa | Arranque guiado | Registrar la empresa (o elegir una ya registrada), dibujar la planta y armar la lista de tareas en 3 pasos. |
| | Inicio | Ver pendientes de seguridad y tareas propias, cada una con un solo botón de acción. |
| | Documentos | Saber qué documentos exige el Ministerio del Trabajo según el tamaño de la empresa, crear borradores en 2 pasos, descargarlos en Word y registrar su fecha de vigencia. Incluye los riesgos de la empresa con su nivel. |
| | Mi planta | Dibujar áreas y ubicar extintores, salidas y otros elementos; subir fotos de cada lugar; ver la planta en 3D, recorrerla en tercera persona y comparar cambios en el historial. |
| | Contratar | Publicar vacantes y ver qué personas encajan, según lo que pide el puesto, los ajustes que ofrece la empresa y la experiencia de cada persona. Incluye el cálculo de la cuota de inclusión. |
| | Capacitar | Pedir capacitaciones con realidad virtual y seguir su estado. |
| Persona candidata | Mi perfil, Empleos, Postulaciones | Crear el perfil en 5 pasos, elegir quién lo ve (incluido un perfil reservado), ver empleos ordenados por encaje y postular con un clic. |
| Equipo ACT | Clientes, Solicitudes VR, Talento | Ver el estado de cada cliente, entrar a su cuenta y gestionar las solicitudes de capacitación. |

| | | |
|---|---|---|
| ![Elegir perfil](docs/1-perfiles.png) | ![Configura tu empresa](docs/2-configura-tu-empresa.png) | ![Documentos](docs/4-documentos.png) |
| ![Recorrido en 3D](docs/5-planta-recorrido-3d.png) | ![Contratar talento](docs/6-contratar.png) | ![Perfil de una persona candidata](docs/7-perfil-candidata.png) |

## Cómo está hecha

- **Un solo archivo** (`index.html`) con HTML, CSS y JavaScript, sin librerías ni servidor. Los documentos en Word (.docx) se generan en el propio navegador.
- Diseñada para ser accesible: tipografía Atkinson Hyperlegible (pensada para baja visión), botón de letra grande, navegación con teclado, contrastes altos y modo oscuro.
- Cuando se abre como artefacto en claude.ai usa, si están disponibles, una base de datos compartida entre quienes tienen acceso, la mejora de redacción con IA y las descargas. Fuera de claude.ai esas funciones se apagan y todo sigue funcionando en modo demostración.

### Estructura

```
plataforma-demo/
├── index.html      ← la app lista para abrir (se genera con build.py)
├── demo.json       ← datos de ejemplo ficticios
├── docs/           ← capturas de pantalla
└── src/
    ├── head.html   ← estructura de la página y estilos
    ├── symbols.svg ← íconos de señalética
    ├── core.js     ← datos, cálculos, plantillas de documentos, vista 3D y exportación a Word
    ├── ui.js       ← pantallas y eventos
    └── build.py    ← junta las piezas en index.html
```

Para regenerar `index.html` después de editar algo en `src/` o en `demo.json`:

```bash
cd plataforma-demo
python3 src/build.py
```

## Base normativa usada

Los cálculos son referenciales y deben verificarse con las fuentes oficiales vigentes:

- **Reglamento de Seguridad y Salud en el Trabajo**, Decreto Ejecutivo 255 (Registro Oficial, 9 de mayo de 2024).
- **Acuerdo Ministerial MDT-2024-196**: qué registra cada empleador en el SUT según su número de trabajadores, la vigencia de cada registro y los responsables de seguridad por tamaño y nivel de riesgo.
- **Ley Orgánica de las Personas con Discapacidad** (Registro Oficial, 4.º Suplemento 73, 3 de julio de 2025): cuota mínima del 4 % para empleadores con 25 o más trabajadores; las personas sustitutas cubren hasta el 25 % de esa cuota.
- **Ley Orgánica de Protección de Datos Personales**, art. 26: consentimiento explícito para datos de salud.

Los borradores de documentos son una guía. Siempre deben revisarlos y firmarlos el responsable de seguridad y el representante legal antes de registrarlos.

## Límites de esta demo

- No reemplaza a un sistema en producción: no hay cuentas de usuario reales. El botón "Cambiar de perfil" existe solo para mostrar la demo.
- Para recibir perfiles reales de personas con discapacidad hace falta un servidor propio que cumpla la LOPDP (datos sensibles, consentimiento, derecho a eliminación).
- La planta se dibuja a mano y las fotos se asocian a cada lugar; reconstruir el espacio en 3D a partir de fotos (cámaras 360° o fotogrametría) es una fase posterior.
- Las distancias a extintores y salidas se miden en línea recta y los límites de alerta son valores internos editables, no un requisito legal.
- El catálogo de capacitaciones VR es de ejemplo y no incluye precios.
