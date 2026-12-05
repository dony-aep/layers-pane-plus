# Registro de Cambios

Todos los cambios notables de la extensión Layers Pane Plus serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
y este proyecto se adhiere al [Versionado Semántico](https://semver.org/spec/v2.0.0.html).

## [4.2.0] - 2026-12-05

### Añadido
- Settings consulta las releases de GitHub y muestra un punto en su icono cuando hay una versión nueva. Incluye versión instalada, estado de la consulta, reintento y enlace a la release; las herramientas siguen funcionando sin conexión.
- Add marker puede numerar sus marcadores o dejarlos en blanco, por separado para la composición y para la capa seleccionada. Por defecto los de composición siguen numerados y los de capa en blanco, así que nada cambia hasta que tocas **Number markers**.
- Después de usar una herramienta, el pie dice qué hizo, como «Solid added», durante unos dos segundos. No dice nada si la herramienta falla o si cancelas su diálogo de After Effects.
- Cada herramienta con opciones muestra su ajuste actual bajo el nombre, como «2 copies» o «Comp, numbered», para verlo sin abrir las opciones.
- **Find markers** abre el gestor de marcadores desde su propio botón en la pestaña Edit.

### Cambiado
- Nueva distribución. Las herramientas van en una sola hoja de celdas en lugar de mosaicos dentro de una tarjeta, y los seis tipos de capa caben sin desplazarse. La pestaña Edit se agrupa en Layer, Markers y Comp, con Delete layers en su propia fila al final. A partir de 380 px de ancho caben más herramientas por fila.
- Las capas de texto se crean desde un campo en lo alto de la pestaña Layers: escribe el texto y pulsa Enter.
- Las opciones de una herramienta se abren con el chevron de la esquina de su celda, en un cajón que ocupa la fila de abajo. El cajón ya no crece dentro de la celda ni descuadra su fila.
- Iconos nuevos, nítidos con la pantalla escalada al 150 % y al 200 %, y del mismo color que el texto. Las herramientas que crean algo, y Find markers, tienen iconos propios dibujados con lo que muestra After Effects; el resto usa Lucide. Precompose y New comp ya no comparten el mismo icono.
- Nueva paleta, igual de monocroma. Textos e iconos tienen al menos un contraste de 4,5:1 con su fondo; algunas etiquetas bajaban a 1,8:1.
- Por debajo de 240 px de ancho, como cuando el panel va acoplado en una columna estrecha, cada herramienta ocupa una fila entera y su nombre y su ajuste caben en una línea.
- Settings es una sola página. **Parent the selection to it** y **Match its duration** son interruptores que se guardan en cuanto los cambias, así que ya no hay Save ni Cancel. Help abre la documentación y el sitio web, y copia la dirección del sitio.

### Corregido
- Add marker podía repetir un número si dos marcadores de la composición ya compartían uno. Ahora toma el primer número libre.
- Hacer clic en una pestaña o en una herramienta ya no deja un contorno a su alrededor. El contorno aparece solo al recorrer el panel con el teclado.

## [4.1.1] - 2026-11-19

### Corregido
- El texto y los iconos se ven bien también con el panel instalado para todos los usuarios, en `C:\Program Files (x86)\Common Files\Adobe\CEP\extensions`, donde lo pone el ZXP Installer de aescripts. El código armaba la URL de cada fuente al abrir el panel, y los paréntesis de esa ruta la invalidaban: el texto salía en la fuente del sistema y cada icono mostraba su nombre, como `layers`. Ahora los estilos van en su propio `style.css`, con URL relativas.

## [4.1.0] - 2026-09-17

### Añadido
- Cada release incluye ahora un `layers-pane-plus-vX.Y.Z.zxp` firmado. El ZXP/UXP Installer gratuito de aescripts + aeplugins lo instala sin modo debug ni claves de registro.

### Cambiado
- Duplicar ya no recorre toda la composición para encontrar cada copia nueva. Hacer 20 copias de 2 capas en una composición de 300 capas pasó de unos 20 segundos a menos de 2 en After Effects 2026.
- Solid, Light y Camera con Auto Parent o Match Layer Duration ya no escriben en todas las capas de la composición para reiniciar la selección.
- El panel lee sus opciones guardadas con una sola petición a After Effects en lugar de una por opción.
- El zip de la release incluye `Add Keys.reg`, que activa `PlayerDebugMode` en CSXS 5 a 22 en Windows con un doble clic.

### Corregido
- El panel abría vacío en After Effects 2022 para macOS, porque CEP 11 en macOS no ejecuta módulos ES cargados desde la carpeta de la extensión. Ahora se carga como script clásico.
- En After Effects 2022 para macOS, ningún botón, pestaña, casilla ni diálogo reaccionaba a los clics, porque CEP no emite ahí eventos de puntero. El panel ahora los genera a partir de los clics del ratón, y no hace nada más donde CEP ya los emite, como en After Effects 2026 para Windows.
- El botón Copy de la ayuda decía «Copied» sin copiar nada, porque After Effects bloquea la API del portapapeles. Ahora copia el enlace, y solo dice «Copied» cuando la copia funciona.

### Seguridad
- El zip de la release ya no incluye el archivo `.debug`, que abría un puerto de Chrome DevTools (8088) en cada instalación con el modo debug activado.

## [4.0.0] - 2026-06-01

### Cambiado
- **Migración de arquitectura mayor:** reconstruida de un script vanilla único a una extensión modular React + TypeScript compilada con Vite. La UI y la lógica host de ExtendScript ahora están separadas y son más fáciles de mantener.
- Interfaz rediseñada (tema monocromático, Google Sans) con componentes accesibles (navegación por teclado y tooltips), manteniendo el layout de pestañas familiar y los iconos propios.
- El grid de acciones ahora es responsive con un máximo de 2 columnas.

### Añadido
- **Movedor de marcadores:** detecta los marcadores existentes en la composición activa y reubícalos individual o grupalmente, trabajando en frames con timecode según los FPS de la composición.

### Compatibilidad
- Versión mínima elevada a After Effects 2022 (22.0) / CEP 11, requerida por el stack de UI moderno y la API de scripting `Layer.id`.

## [3.2.0] - 2025-10-21

### Añadido
- **Funcionalidad de Duplicar Capa(s)** con opciones avanzadas:
  - Duplicar con/sin efectos
  - Duplicar con/sin expresiones
  - Crear múltiples copias (1-100) con una sola acción
  - Sistema inteligente de selección basado en IDs - todas las capas duplicadas permanecen seleccionadas
  - Funciona con selección múltiple de capas
  - Algoritmo de detección robusto que no depende de nombres o índices de capas
- **Funcionalidad de Administrador de Marcadores**:
  - Agregar marcadores a capas seleccionadas o composición en el tiempo actual
  - Eliminar todos los marcadores de capas seleccionadas o composición completa
  - Selector de objetivo (Capa/Comp) con botones de radio
  - Validación inteligente - alertas cuando no hay capas seleccionadas o no existen marcadores
  - Operaciones de marcadores por lotes con contador de retroalimentación
- Sistema de modal unificado - Configuración y Ayuda ahora accesibles a través de un solo modal con pestañas internas
- Menú flotante con efecto de desenfoque en la esquina inferior derecha para acceso rápido a Configuración
- Nuevos estilos de botones: `.button-group-horizontal` para diseño de botones de acción y `.action-btn` para botones de administración de marcadores

### Mejorado
- Rediseño completo de UI con paleta de colores en escala de grises moderna y jerarquía visual mejorada
- Incremento de border-radius en todos los elementos (botones, contenedores, modales) para un aspecto más moderno
- Diseño de scrollbar mejorado - más grande (14px) y más visible para mejor usabilidad
- Header y footer sticky en modal - siempre visibles al hacer scroll en el contenido
- Barra de pestañas ahora cuenta con efecto de desenfoque de fondo para un aspecto moderno de glass-morphism
- Todos los colores centralizados en variables CSS para facilitar la gestión de temas
- Sección de Ayuda rediseñada con diseño basado en cuadrícula y características categorizadas:
  - Herramientas de Creación de Capas
  - Herramientas de Edición de Capas (incluyendo Duplicar y Administrador de Marcadores)
  - Características Inteligentes (Opciones de Duplicación, Duplicación por Lotes, Marcadores de Capa/Comp)
- Validación de Ajustes de Capa ahora incluye capas de footage (imágenes, videos, audio) con mensajes útiles

### Cambiado
- Eliminada pestaña "Options" de la interfaz principal - Configuración ahora accesible vía menú flotante
- Estructura de modal con header "General" y navegación de pestañas organizadas (Configuración primero, luego Ayuda)
- Efectos hover ahora usan solo transiciones de color (removidas animaciones de transformación)
- Ajustes de diseño responsivo para pantallas pequeñas - menú flotante se adapta a pantallas más pequeñas

### Corregido
- Scroll del modal ahora limitado solo al área de contenido, footer permanece fijo
- Función de duplicar capas ahora crea correctamente el número exacto de copias solicitado
- Todas las capas duplicadas seleccionadas apropiadamente después de la operación sin importar la cantidad

### UI/UX
- Renovación completa del sistema de colores con paleta refinada en escala de grises:
  - Fondos más profundos (#0a0a0a) para mejor contraste
  - Estados hover más visibles (#2d2d2d)
  - Bordes sutiles (#2a2a2a) y separadores
  - Contraste de texto mejorado (#e8e8e8)
  - Espaciado y transiciones consistentes (0.25s)
- Estados hover consistentes en todos los elementos interactivos

## [3.1.0] - 2025-08-15

### Añadido
- Opción "Orden Inverso" para secuenciación de capas - crear secuencias en orden inverso de selección
- Detección inteligente de secuencias - la extensión ahora detecta si las capas ya están secuenciadas y pide confirmación antes de re-secuenciar

### Mejorado
- Soporte completo para múltiples capas en capas Sólido, Luz y Cámara con diálogos nativos - Auto Emparentar e Igualar Duración ahora funcionan correctamente con múltiples capas seleccionadas
- Validación mejorada para Ajustes de Capa - ahora muestra advertencia específica cuando se seleccionan múltiples capas, requiriendo solo una selección de capa

### Actualizado
- Enlace de documentación actualizado a nueva ubicación: https://scriptsbydonyaep.vercel.app/extension/layers-pane-plus
- Los iconos de Material Symbols ahora usan peso 200 para mejor consistencia visual

### Corregido
- La función de secuencia ya no causa artefactos visuales (líneas punteadas) al re-secuenciar capas
- Eliminada redundancia de código removiendo funciones no utilizadas y limpiando comentarios

## [3.0.1] - 2025-05-30

### Añadido
- Carga local de la fuente Poppins desde la carpeta `fonts/`
- Opción de alternancia para el botón "Texto" que revela un campo de entrada de texto. Ahora puedes introducir texto personalizado para la nueva capa de texto; si se deja vacío, se crea una capa de texto por defecto como antes
- Opción de "Fotogramas adicionales" para el botón de División que aparece cuando la casilla "Auto eliminar partes divididas" está activada. Esta función incluye botones de incremento/decremento y validación para asegurar que solo se puedan introducir valores positivos
- Menú desplegable con nuevas opciones para el panel

### Cambiado
- Movidos los botones "Ajustes de Composición" y "Ajustes de Capa" a la pestaña "Editar"

### Corregido
- Verificación del tipo de capa para el botón "Ajustes de Capa" que muestra mensajes útiles cuando se usa con capas de Texto o Forma, que no tienen diálogos de configuración nativos en After Effects
- Compatibilidad mejorada y correcciones menores en la inicialización del menú contextual

## [3.0.0] - 2025-02-25

### Añadido
- **Conversión completa a Extensión CEP:** Ahora, este script se entrega como una extensión CEP con una interfaz de usuario actualizada y un flujo de trabajo mejorado
- **Compatibilidad para Auto Emparentar e Igualar Duración con todos los tipos de capas:** Ahora las capas Sólido, Luz y Cámara soportan completamente estas funciones
- **Manejo especial para capas de Luz:** Las capas de luz ahora afectan correctamente a las capas emparentadas sin compensación de posición
- **Opciones de dirección de recorte para la función de división:** Elige si deseas mantener el lado izquierdo o derecho al dividir con la opción de auto eliminar activada
- Retroalimentación visual al copiar enlaces con un icono de verificación blanco
- Diseño responsivo para diferentes tamaños de pantalla
- Componentes de UI modernos, incluyendo casillas de verificación personalizadas y botones de alternancia
- Retroalimentación de selección de texto al copiar enlaces para mejorar la experiencia del usuario

### Cambiado
- Interfaz de usuario completamente renovada con mejor capacidad de respuesta
- Rendimiento mejorado y funcionalidad extendida
- **Migrados los paneles de Ayuda y Configuración de JSX a modales HTML** para una mejor integración y experiencia de usuario
- Trasladadas las opciones de casillas de verificación de JSX a la interfaz HTML para interacción directa sin necesidad de recargar el script
- Opciones reorganizadas en paneles plegables para una interfaz más limpia

### Mejorado
- Sistema de tooltips con títulos descriptivos para todos los elementos interactivos

### Nota
Esta versión representa una evolución significativa respecto al enfoque basado en script anterior.

## [2.1.0]

### Añadido
- Nuevo botón para abrir el diálogo nativo de Ajustes de Composición
- Nuevo botón para abrir el diálogo nativo de Propiedades de Capa
- Soporte para Auto Emparentar e Igualar Duración con capas de Ajuste
- Botones de copiar y abrir enlace en el panel de contacto

### Cambiado
- Interfaz del panel de ayuda mejorada
- Títulos de los paneles simplificados para mejor visualización
- Presentación de la información de contacto optimizada

### Actualizado
- Documentación y textos de ayuda
- Experiencia general del usuario mejorada

## [2.0.1]

### Añadido
- Todos los iconos integrados directamente en el archivo del script

### Eliminado
- Dependencia de la carpeta de recursos externa

### Mejorado
- Estabilidad y compatibilidad del script
- Información de versión actualizada en los elementos de la interfaz

## [2.0]

### Añadido
- Panel de Configuración para personalización del script
- Función de Auto Emparentar Capas
- Funcionalidad de Igualar Duración de Capa
- Creación de Capa de Luz
- Opción de Auto Eliminar Partes Divididas
- Opción de Confirmación de Eliminación

### Mejorado
- Capacidad de respuesta y diseño de la interfaz
- Sistema de documentación y ayuda

## [1.7]

### Añadido
- Nuevo botón para precomponer rápidamente capas seleccionadas

### Cambiado
- Renombrada la función de división de capas para mayor claridad
- Mejorada la función de división de capas para manejar capas específicas o todas según la selección

## [1.6.5]

### Corregido
- Restaurada la alerta para composición activa en la función `splitAllLayers`
- Corregido el ID de comando para crear nueva composición

### Actualizado
- Funcionalidad de división de capas
- Texto de ayuda para el botón de división de capas

## [1.6.4]

### Cambiado
- Ajustada la función `splitAllLayers` para dividir capas sin notificaciones individuales

### Actualizado
- Texto de versión en la interfaz de usuario
- Documentación de ayuda

## [1.6.3]

### Añadido
- Botón para dividir capas
- Botón para crear nueva composición

### Mejorado
- Documentación de ayuda

## [1.6.2]

### Mejorado
- Creación de capas de texto
- Compatibilidad con varias versiones de After Effects

### Corregido
- Problemas de manejo de errores en nombrado de capas

## [1.6.1]

### Actualizado
- Creación de capas para usar comandos nativos de After Effects

### Mejorado
- Manejo de errores y retroalimentación del usuario

## [1.6]

### Mejorado
- Creación de capas sólidas usando diálogo nativo
- Implementado sistema de nombrado único para capas

## [1.5]

### Cambiado
- Reescrita la función de secuenciación de capas

## [1.4]

### Actualizado
- Función de secuenciación para respetar puntos de entrada y salida de capas

## [1.3]

### Añadido
- Función para crear secuencias de capas

## [1.2]

### Añadido
- Iconos a la interfaz de usuario
- Botones para eliminar capas y ayuda

## [1.1]

### Añadido
- Validaciones para cada botón
- Panel hecho acoplable en el espacio de trabajo
- Capacidad para ajustar tamaño de ventana

## [1.0]

### Añadido
- Lanzamiento inicial con funciones básicas de creación de capas
