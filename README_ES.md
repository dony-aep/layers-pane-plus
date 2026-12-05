# Layers Pane Plus por dony.

[![English](https://img.shields.io/badge/Language-English-blue.svg)](README.md)
[![Español](https://img.shields.io/badge/Idioma-Español-red.svg)](README_ES.md)
[![Versión](https://img.shields.io/badge/versión-4.2.0-white.svg)](CHANGELOG_ES.md)
[![After Effects](https://img.shields.io/badge/After%20Effects-2022%2B-9999ff.svg)](#compatibilidad)
[![CEP](https://img.shields.io/badge/CEP-11-555.svg)](#compatibilidad)
[![Stack](https://img.shields.io/badge/React%2019%20·%20TypeScript%20·%20Vite-1e1e1e.svg)](#stack-tecnológico)
[![Licencia](https://img.shields.io/badge/licencia-ver%20LICENSE-lightgrey.svg)](LICENSE)

> **[Read in English](README.md) | Leer en Español**

<p align="center">
  <img src="docs/preview.png" alt="Panel de Layers Pane Plus — pestaña Layers" width="250">
  &nbsp;&nbsp;
  <img src="docs/edit.png" alt="Panel de Layers Pane Plus — pestaña Edit" width="250">
  &nbsp;&nbsp;
  <img src="docs/settings.png" alt="Layers Pane Plus — ajustes con el estado de actualizaciones en Updates" width="250">
</p>

## Descripción
Layers Pane Plus es una extensión avanzada para Adobe After Effects que proporciona funcionalidad extendida para la creación y gestión de capas. Previamente distribuido como un script único, Layers Pane Plus ha evolucionado a una extensión CEP, ofreciendo una experiencia más robusta, moderna e integrada en After Effects.

## Versión Actual
**v4.2.0** - Nueva distribución, iconos y paleta, y la opción de numerar marcadores. Ver [CHANGELOG_ES.md](CHANGELOG_ES.md).

## Novedades en v4.2.0
- Las herramientas van en una sola hoja de celdas, y la pestaña Edit se agrupa en Layer, Markers y Comp. Los seis tipos de capa caben sin desplazarse.
- Para crear una capa de texto, escribe en el campo de arriba de la pestaña Layers y pulsa Enter.
- El chevron de la esquina de una herramienta abre sus opciones, y la herramienta muestra su ajuste actual bajo el nombre.
- Después de cada herramienta, el pie dice qué hizo. No dice nada si la herramienta falla o si cancelas su diálogo.
- Add marker puede numerar los marcadores o no, por separado para la composición y para una capa.
- Iconos nuevos y una paleta monocroma con un contraste de al menos 4,5:1.
- Settings consulta las releases de GitHub una vez al abrir el panel. Un punto en su icono avisa de una versión nueva; abre **Updates** para ver la release o reintentar una consulta fallida. La descarga e instalación son manuales y las herramientas funcionan sin conexión.

## Instalación

### Para usuarios: instalación rápida (recomendada)
Cada [release](https://github.com/dony-aep/layers-pane-plus/releases/latest) incluye un `.zxp` firmado. No necesita modo debug ni claves de registro.

1. Descarga e instala el [ZXP/UXP Installer de aescripts + aeplugins](https://aescripts.com/learn/zxp-installer/), gratuito, para Windows y macOS.
2. Descarga `layers-pane-plus-vX.Y.Z.zxp` de la última release.
3. Cierra After Effects y abre el `.zxp` en el instalador: arrástralo a la ventana o usa **File > Open**.
4. Abre After Effects y ve a **Ventana > Extensiones > Layers Pane Plus**.

> Si el instalador dice que no encontró ninguna aplicación compatible y marca After Effects con «Action required», es porque el instalador de Adobe necesita la app de escritorio de Creative Cloud abierta y con la sesión iniciada. Puedes instalar sin ella: pulsa **Install Anyway**. Si eso falla, abre los ajustes del instalador (icono del engranaje), activa **Install for current user only** e instala de nuevo.

> Si instalaste una versión anterior copiando la carpeta `com.donyaep.LayersPanePlus` en `C:\Program Files (x86)\Common Files\Adobe\CEP\extensions` (o en `/Library/Application Support/Adobe/CEP/extensions` en macOS), borra esa copia antes. El instalador pone la versión nueva en tu carpeta de usuario, y dos copias de la misma extensión pueden mezclar sus archivos.

### Para usuarios: instalación manual (zip)
1. Localiza la carpeta de extensiones CEP de After Effects:
   - **Windows:** `C:\Program Files (x86)\Common Files\Adobe\CEP\extensions` (o, por usuario: `%APPDATA%\Adobe\CEP\extensions`)
   - **macOS:** `/Library/Application Support/Adobe/CEP/extensions` (o, por usuario: `~/Library/Application Support/Adobe/CEP/extensions`)
2. Descomprime el zip de la release y copia en ese directorio la carpeta `com.donyaep.LayersPanePlus` que viene dentro.
3. Inicia After Effects y abre la extensión desde **Ventana > Extensiones > Layers Pane Plus**.

> Las builds sin firmar requieren activar el modo debug de CEP una vez. En Windows, haz doble clic en `Add Keys.reg`, que viene en el zip de la release, o ejecuta:
> ```
> reg add "HKCU\Software\Adobe\CSXS.11" /v PlayerDebugMode /t REG_SZ /d 1 /f
> ```
> En macOS, desde Terminal:
> ```
> defaults write com.adobe.CSXS.11 PlayerDebugMode 1 && killall cfprefsd
> ```

### Para desarrolladores (compilar desde el código fuente)
Requiere **Node.js 20.19+ o 22.12+** (requisito de Vite 8).

```bash
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo de Vite (vista previa en navegador)
npm test           # tests unitarios (vitest)
npm run build      # chequeo de tipos + build de producción a dist/
npm run deploy     # build + copia a %APPDATA%\Adobe\CEP\extensions (instalación local)
npm run package    # build + zip de dist/ en releases/ para distribución
npm run sign       # build + .zxp firmado en releases/ (requiere ZXPSignCmd y un certificado)
```

Tras `npm run deploy`, reinicia After Effects para cargar el panel actualizado.

## Stack Tecnológico
- UI en **React 19** + **TypeScript**, compilada con **Vite** (`build.target: chrome88`).
- **react-aria-components** para controles accesibles y navegables por teclado.
- **CSS Modules** + tokens de diseño (sin Tailwind), tema monocromático.
- Google Sans y los iconos ([Lucide](https://lucide.dev) y los SVG propios del panel) empaquetados localmente — offline, sin CDN.
- Lógica host en **ExtendScript** (`public/jsx/scripts.jsx`) conectada a la UI vía `CSInterface.evalScript`.

## Compatibilidad
| Requisito | Mínimo |
|---|---|
| After Effects | 2022 (22.0) |
| Runtime CEP | 11 (Chromium 88) |

> El piso es After Effects 22.0 porque la herramienta de Marcadores usa `Layer.id`, introducido en After Effects 22.0.

## Características Principales
- Creación rápida de varios tipos de capas: Texto, Sólido, Objeto Nulo, Forma, Cámara, Luz, Ajuste
- Eliminación de capas seleccionadas con opción de confirmación
- Creación de secuencias de capas basadas en el orden de selección con opción de orden inverso
- División de capas en el indicador de tiempo actual con opciones de dirección de recorte
- Precomposición de capas seleccionadas utilizando el diálogo nativo de After Effects
- Creación de nuevas composiciones utilizando el diálogo nativo de After Effects
- **Herramienta de Marcadores:** añade marcadores a la composición o a la capa seleccionada, numerados o no (la numeración reutiliza huecos), elimina todos los marcadores, y **detecta y reubica** los marcadores existentes — individualmente o en grupo — en frames con visualización de timecode
- Auto Emparentar Capas (Compatible con todos los tipos de capas)
- Igualar Duración de Capa (Compatible con todos los tipos de capas)
- Panel de ajustes para personalizar el comportamiento de la extensión
- Interfaz amigable con botones con iconos
- Panel acoplable en el espacio de trabajo
- Ventana redimensionable con alineación adaptativa de botones

## Opciones de Configuración
- Parent the selection to it: La nueva capa va encima de cada capa seleccionada y se convierte en su padre
- Match its duration: La nueva capa empieza y termina donde lo hace la capa seleccionada
- Auto Eliminar Partes Divididas: Opción para eliminar automáticamente las partes divididas
- Dirección de Recorte: Elige si deseas mantener el lado izquierdo o derecho al dividir con la opción de auto eliminar activada
- Mostrar Confirmación de Eliminación: Alternar diálogo de confirmación para eliminación de capas
- Orden de Secuencia Inverso: Crear secuencias de capas en orden inverso de selección
- Numerar Marcadores: Numera los marcadores nuevos, por separado para la composición y para las capas

## Uso
1. Abre Adobe After Effects.
2. Ve a **Ventana > Extensiones > Layers Pane Plus**.
3. Usa los botones para crear diferentes tipos de capas o realizar acciones. Para crear una capa de texto, escribe en el campo de arriba de la pestaña Layers y pulsa Enter. El chevron de la esquina de un botón abre sus opciones.
4. Accede al panel de Configuración para personalizar el comportamiento de la extensión.
5. Para secuenciar capas:
   - Selecciona las capas en el orden deseado.
   - Activa la opción "Orden Inverso" si es necesario.
   - Haz clic en el botón de secuencia.
   - La extensión detectará si las capas ya están secuenciadas y pedirá confirmación.
6. Para crear capas con emparentamiento o igualación de duración:
   - Habilita las opciones deseadas en el panel de Configuración.
   - Selecciona la(s) capa(s) objetivo - múltiples capas soportadas para todos los tipos de capas.
   - Crea una nueva capa de cualquier tipo (Texto, Forma, Objeto Nulo, Sólido, Luz, Cámara o Ajuste).
7. Para dividir capas:
   - Posiciona el indicador de tiempo.
   - Selecciona capas específicas o deja sin seleccionar para aplicar a todas.
   - Haz clic en el botón de división.
   - Cuando "Auto Eliminar Partes Divididas" está activado, usa los botones "Trim Left" y "Trim Right" para elegir si deseas mantener el lado izquierdo o derecho de la división.
8. Para precomponer:
   - Selecciona las capas a precomponer.
   - Haz clic en el botón de precomposición.
   - Utiliza el diálogo nativo de After Effects.
9. Para Ajustes de Capa:
   - Selecciona solo UNA capa (la extensión advertirá si se seleccionan múltiples capas).
   - Haz clic en el botón Ajustes de Capa.
10. Para Marcadores:
   - Abre las opciones de **Add marker** con su chevron y elige el objetivo (Comp o Layer).
   - Marca **Number markers** para numerar los marcadores nuevos de ese objetivo (la numeración reutiliza huecos).
   - Haz clic en **Add marker** para añadir un marcador en el tiempo actual (los de capa requieren una sola capa seleccionada).
   - Usa **Remove all markers** para eliminar los marcadores del objetivo.
   - Haz clic en **Find markers** para listar los marcadores existentes y moverlos por frame — uno a uno o todos juntos conservando su espaciado.

## Historial de Versiones

Para el historial detallado de versiones y registro de cambios, consulta [CHANGELOG_ES.md](CHANGELOG_ES.md).

## Soporte
Si necesitas ayuda o quieres proporcionar retroalimentación, puedes contactarme aquí:
[https://linktr.ee/Dony.ae](https://linktr.ee/Dony.ae)

¡Disfruta esta extensión y feliz creación!
