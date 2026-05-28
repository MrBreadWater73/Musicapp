# Guía Completa para Empezar a Hacer Música: AKAI MPK mini + Ableton Live 12 + Arturia V Collection (Edición en Español, para Principiantes Absolutos)

**TL;DR**
- Tu equipo (MPK mini, Ableton Live 12 y V Collection) es una combinación profesional y suficiente para explorar cualquier género: empieza por aprender el teclado, una escala (Do mayor), una progresión (I–V–vi–IV) y un sintetizador analógico clásico (te recomiendo el **Jun-6 V** como primer "instrumento amigable" y el **KORG MS-20 V** como segundo, para diseñar tus propios sonidos).
- La forma correcta de conectar el MPK mini es activar **Track** (para tocar notas) y **Remote** (para mapear knobs) en *Preferencias → Link/Tempo/MIDI* de Ableton Live 12.4; los 8 knobs del MPK mini MK3 envían por defecto **CC #70 a CC #77** (configurables con el MPK mini 3 Program Editor) y se pueden mapear de dos maneras: con **MIDI Learn de Ableton (Ctrl/Cmd+M)** o con el **MIDI Learn interno del plugin Arturia** (ícono de engranaje → pestaña MIDI → botón Learn).
- Tu camino didáctico es: (1) teoría básica con el teclado en mano, (2) síntesis sustractiva en el MS-20 V, (3) primer beat con Drum Rack + bajo + acordes + melodía, (4) progresar a más sintes y géneros. Dedica 30–45 min diarios; en 3 meses tendrás canciones completas.

---

## Key Findings

1. **Tu controlador es un AKAI MPK mini MK3** (lanzado en 2020, todavía vigente; el 14 de octubre de 2025 Akai lanzó el MPK mini IV con ruedas de pitch/mod, USB-C, salida MIDI DIN y modos Scale/Chord, pero tu MK3 sigue siendo perfectamente capaz). El MK3 tiene 25 mini-teclas, 8 pads MPC retroiluminados con bancos A/B (16 pads efectivos), 8 knobs rotativos sin tope (endless), un joystick 4 direcciones para pitch/mod, arpegiador interno, pantalla OLED, y se programa con el software **MPK mini 3 Program Editor**.
2. **Ableton Live 12** (versión actual 12.4, lanzada el 5 de mayo de 2026) detecta el MPK mini automáticamente al conectarlo por USB; sólo necesitas verificar los toggles *Track* y *Remote* en la pestaña Link/Tempo/MIDI.
3. **Los 8 knobs (K1–K8)** envían por defecto los mensajes **CC#70, 71, 72, 73, 74, 75, 76 y 77** respectivamente (esto es el preset "PGM: MPC" / Programa 1 de fábrica). La fuente primaria para verificarlos/cambiarlos es el **MPK mini 3 Program Editor** que descargas desde akaipro.com.
4. **Plugins Arturia**: cada sintetizador del V Collection tiene su propio **MIDI Learn interno** accesible desde el ícono de engranaje → pestaña MIDI → botón "Learn". Las asignaciones se guardan como una **MIDI Controller Configuration** global a la instancia del plugin (no por preset) y se pueden exportar/importar (archivos .labmidi en Analog Lab, equivalentes en cada plugin).
5. **Para principiantes**, los sintes más recomendables de tu colección son, en orden: **Jun-6 V** (sencillo, sonidos cálidos), **MiniBrute V** (un solo oscilador, muy claro), **Mini V (Minimoog)**, **MS-20 V** (excelente para aprender el camino completo de señal y patching), y **Jup-8 V** (pads y leads clásicos).

---

## Details

# PARTE 1 — TEORÍA MUSICAL DESDE CERO (a fondo)

### 1.1 Las 12 notas, octavas y el teclado

La música occidental usa **12 notas** que se repiten cíclicamente. En notación anglosajona se llaman:

**C – C♯/D♭ – D – D♯/E♭ – E – F – F♯/G♭ – G – G♯/A♭ – A – A♯/B♭ – B**

En notación latina (la que usamos en México y España) son:

**Do – Do♯/Re♭ – Re – Re♯/Mi♭ – Mi – Fa – Fa♯/Sol♭ – Sol – Sol♯/La♭ – La – La♯/Si♭ – Si**

Equivalencias para que no te pierdas:

| Inglés | Español |
|---|---|
| C | Do |
| D | Re |
| E | Mi |
| F | Fa |
| G | Sol |
| A | La |
| B | Si |

El símbolo **♯ (sostenido)** sube la nota medio tono; **♭ (bemol)** la baja medio tono. Por eso C♯ = D♭ (la misma tecla en el piano se puede llamar de dos maneras; esto se llama **enarmonía**).

**El teclado del MPK mini:** mira tu teclado. Verás grupos de **2 teclas negras** y **3 teclas negras** que se alternan. Esta es tu brújula visual:
- A la **izquierda del grupo de 2 teclas negras** está siempre **C (Do)**.
- A la izquierda del grupo de 3 teclas negras está siempre **F (Fa)**.
- Las teclas blancas, de izquierda a derecha, recorren: Do – Re – Mi – Fa – Sol – La – Si – Do…
- Las teclas negras son los sostenidos/bemoles.

**Octava:** la distancia entre una nota y la siguiente con el mismo nombre (de un Do al siguiente Do) se llama octava. En el MPK mini sólo tienes 25 teclas (2 octavas + una nota), pero con los botones **OCT–** y **OCT+** transportas todo el teclado hacia abajo o hacia arriba, accediendo a un rango total de 10 octavas. Practica: pulsa OCT+ tres veces para subir tres octavas y vuelve con OCT– tres veces.

### 1.2 Semitonos, tonos e intervalos

- **Semitono**: la distancia mínima entre dos teclas contiguas (cualquier tecla, blanca o negra). Por ejemplo, de Mi a Fa hay un semitono (no hay tecla negra entre ellas). De Do a Do♯ hay un semitono.
- **Tono (entero)**: dos semitonos. De Do a Re hay un tono (saltando el Do♯).

Los **intervalos** son distancias entre dos notas, medidas en tonos/semitonos:

| Intervalo | Semitonos | Ejemplo desde Do |
|---|---|---|
| Segunda menor (2m) | 1 | Do → Re♭ |
| Segunda mayor (2M) | 2 | Do → Re |
| Tercera menor (3m) | 3 | Do → Mi♭ |
| Tercera mayor (3M) | 4 | Do → Mi |
| Cuarta justa (4J) | 5 | Do → Fa |
| Tritono | 6 | Do → Fa♯ |
| Quinta justa (5J) | 7 | Do → Sol |
| Sexta menor (6m) | 8 | Do → La♭ |
| Sexta mayor (6M) | 9 | Do → La |
| Séptima menor (7m) | 10 | Do → Si♭ |
| Séptima mayor (7M) | 11 | Do → Si |
| Octava | 12 | Do → Do |

**Ejercicio**: en el MPK mini, toca Do y luego Sol (saltando 7 semitonos). Esa quinta justa es la "columna vertebral" de casi toda la música occidental.

### 1.3 Escalas: el ADN de la música

Una **escala** es una secuencia de notas en un orden específico que define el "color emocional" de tu canción.

**Escala mayor (alegre, luminosa)** — fórmula: **T – T – S – T – T – T – S** (T = tono, S = semitono)

Aplicado a Do: **Do – Re – Mi – Fa – Sol – La – Si – Do** (todas teclas blancas). Por eso Do mayor es la "escala de la inocencia": no tiene alteraciones.

Aplicando la misma fórmula desde Sol: **Sol – La – Si – Do – Re – Mi – Fa♯ – Sol** (un sostenido).

**Escala menor natural (melancólica, oscura)** — fórmula: **T – S – T – T – S – T – T**

Aplicado a La: **La – Si – Do – Re – Mi – Fa – Sol – La** (también todas blancas). La menor es la **relativa menor** de Do mayor: comparten las mismas notas pero el "centro emocional" cambia.

**Escalas pentatónicas** — sólo 5 notas, casi imposible que suenen "mal":
- **Pentatónica mayor de Do**: Do – Re – Mi – Sol – La
- **Pentatónica menor de La**: La – Do – Re – Mi – Sol

> **Truco para principiantes**: si quieres improvisar sin pensar, configura el arpegiador del MPK mini en modo aleatorio sobre estas 5 notas y siempre sonará "bien".

**Modos (resumen breve)**: hay 7 modos clásicos derivados de la escala mayor. No te abrumes; al inicio basta con saber que existen:
- **Jónico** = mayor (alegre)
- **Dórico** = jazz/funk (menor con sabor)
- **Frigio** = flamenco/oriental
- **Lidio** = etéreo, soundtracks
- **Mixolidio** = blues/rock
- **Eólico** = menor natural (triste)
- **Locrio** = raro, tensión extrema

### 1.4 Acordes: armonía vertical

Un **acorde** = 3 o más notas sonando simultáneamente. Los acordes básicos son **tríadas** (3 notas).

**Construcción de tríadas** desde una nota raíz, apilando terceras:

| Tipo | Fórmula (en semitonos desde la raíz) | Carácter |
|---|---|---|
| Mayor | 0 – 4 – 7 | Alegre |
| Menor | 0 – 3 – 7 | Triste |
| Disminuido | 0 – 3 – 6 | Tenso, inestable |
| Aumentado | 0 – 4 – 8 | Misterioso, suspendido |

**Ejemplos en Do**:
- **Do mayor (C)**: Do – Mi – Sol
- **Do menor (Cm)**: Do – Mi♭ – Sol
- **Do disminuido (C°)**: Do – Mi♭ – Sol♭
- **Do aumentado (C+)**: Do – Mi – Sol♯

**Acordes de séptima** — añade una cuarta nota:
- **Séptima mayor (Cmaj7)**: Do – Mi – Sol – Si (sofisticado, jazzy)
- **Séptima dominante (C7)**: Do – Mi – Sol – Si♭ (bluesy, "quiere resolver")
- **Séptima menor (Cm7)**: Do – Mi♭ – Sol – Si♭ (suave, lounge)

**Inversiones**: cuando la nota más grave no es la raíz. Por ejemplo, Do mayor en **primera inversión** es Mi–Sol–Do; en **segunda inversión** es Sol–Do–Mi. Las inversiones hacen que las transiciones entre acordes suenen más fluidas porque mueven menos los dedos.

### 1.5 Armonización de la escala mayor: los 7 acordes diatónicos

Si construyes una tríada sobre cada grado de la escala de Do mayor, obtienes:

| Grado | Acorde | Notas | Cifrado romano |
|---|---|---|---|
| I | Do mayor | Do–Mi–Sol | I |
| II | Re menor | Re–Fa–La | ii |
| III | Mi menor | Mi–Sol–Si | iii |
| IV | Fa mayor | Fa–La–Do | IV |
| V | Sol mayor | Sol–Si–Re | V |
| VI | La menor | La–Do–Mi | vi |
| VII | Si disminuido | Si–Re–Fa | vii° |

**Regla nemotécnica**: en toda escala mayor, los acordes son **M-m-m-M-M-m-d** (Mayor-menor-menor-Mayor-Mayor-menor-disminuido). Memoriza esto y podrás armonizar cualquier tonalidad.

### 1.6 Progresiones de acordes (los "recetarios" del pop, rock y reggaetón)

Estas son las progresiones más útiles para empezar. Te las doy en Do mayor (todas teclas blancas, fácil de tocar):

**1. I – V – vi – IV** ("la progresión pop por excelencia"). En Do: **Do – Sol – Lam – Fa**. Está en miles de canciones desde Journey y Bob Marley hasta Adele, "Despacito" y "Bailando" de Enrique Iglesias. Funciona en pop, rock, reggaetón, baladas.

**2. I – IV – V** (la fórmula del blues, rock'n'roll, country). En Do: **Do – Fa – Sol**. Tres acordes, miles de canciones (Bad Moon Rising, Hound Dog, Three Little Birds).

**3. vi – IV – I – V** (variación melancólica de la anterior). En Do: **Lam – Fa – Do – Sol**. Suena emotiva, pop-punk, baladas.

**4. ii – V – I** (la madre de todo el jazz). En Do: **Rem – Sol – Do**. Esencial si quieres explorar jazz, bossa, neo-soul.

**5. I – vi – IV – V** ("doo-wop", años 50). En Do: **Do – Lam – Fa – Sol**. Suena romántica y nostálgica.

**6. i – VII – VI – V** (rock épico, menor). En La menor: **Lam – Sol – Fa – Mi**. Esta progresión descendente está en "Hit the Road Jack", "Stray Cat Strut" y mucho metal/rock.

> **Práctica concreta en el MPK mini**: Pon el tempo a 80 BPM. Crea un clip MIDI de 4 compases. Toca cada acorde durante un compás (4 tiempos). Repite la progresión I–V–vi–IV en Do en bucle. Ya estás haciendo música.

### 1.7 Tonalidades y círculo de quintas

El **círculo de quintas** es una herramienta visual que organiza las 12 tonalidades en círculo, separadas por intervalos de quinta justa. Empieza en Do (arriba, 0 alteraciones) y avanza en sentido horario sumando un sostenido por paso:

**Do (0) → Sol (1♯ = Fa♯) → Re (2♯) → La (3♯) → Mi (4♯) → Si (5♯) → Fa♯ (6♯)**

En sentido antihorario sumas bemoles:

**Do (0) → Fa (1♭ = Si♭) → Si♭ (2♭) → Mi♭ (3♭) → La♭ (4♭) → Re♭ (5♭) → Sol♭ (6♭)**

Cada tonalidad mayor tiene su **relativa menor** (misma armadura, "tónica" 3 semitonos abajo): Do mayor ↔ La menor; Sol mayor ↔ Mi menor; Fa mayor ↔ Re menor.

**Para qué sirve esto en la práctica**: cuando un cantante te diga "no llego a esa nota, súbela un tono", girarás el círculo y sabrás qué acordes usar.

### 1.8 Ritmo: el pulso, los compases y las figuras

- **Pulso (beat)**: el latido constante de la música, lo que hace que muevas el pie.
- **Tempo (BPM)**: cuántos pulsos hay por minuto. 60 BPM = lento (balada), 90 BPM = hip-hop, 120 BPM = house, 140 BPM = techno/dubstep, 174 BPM = drum & bass.
- **Compás**: agrupación de pulsos. El más común es **4/4** (cuatro tiempos por compás). El 4/4 cubre el 95% del pop, rock, electrónica, reggaetón, hip-hop. El 3/4 es vals; el 6/8 es balada lenta o cumbia.

**Figuras (duraciones)** en 4/4:

| Figura | Inglés | Dura | Por compás |
|---|---|---|---|
| Redonda | Whole | 4 tiempos | 1 |
| Blanca | Half | 2 tiempos | 2 |
| Negra | Quarter | 1 tiempo | 4 |
| Corchea | Eighth | ½ tiempo | 8 |
| Semicorchea | Sixteenth | ¼ tiempo | 16 |

En Ableton el **piano roll** te muestra una rejilla; la subdivisión más fina común es la semicorchea (1/16). Cuando programas un beat de hi-hat en semicorcheas constantes a 120 BPM, tienes el groove típico del house.

> **En Ableton Live 12**: el tempo aparece arriba a la izquierda. Haz clic y escribe "100". El metrónomo se activa con el icono al lado.

### 1.9 Cómo aplicar todo esto sentado al MPK mini

1. **Localiza Do central (C3 o C4 según octava)**: la tecla blanca a la izquierda del primer grupo de 2 teclas negras desde la mitad del teclado.
2. **Toca la escala de Do mayor** subiendo: Do-Re-Mi-Fa-Sol-La-Si-Do. Hazlo lento, con metrónomo a 60 BPM, una nota por tiempo.
3. **Construye Do mayor con tres dedos**: pulgar en Do, dedo medio en Mi, meñique en Sol. Mantén el acorde 4 tiempos.
4. **Progresión I–V–vi–IV** con la mano izquierda: Do (Do-Mi-Sol), Sol (Sol-Si-Re), Lam (La-Do-Mi), Fa (Fa-La-Do). Practica las transiciones lentas.
5. **Improvisa con la mano derecha** usando solamente la pentatónica de Do (Do-Re-Mi-Sol-La) mientras suena la progresión. Cualquier combinación sonará bien.

---

# PARTE 2 — SÍNTESIS Y DISEÑO DE SONIDO (didáctico)

### 2.1 ¿Qué es síntesis sustractiva?

La **síntesis sustractiva** es el método de creación de sonido más extendido. La idea: empezar con un sonido rico en armónicos (un oscilador) y "esculpirlo" quitando frecuencias con un filtro y dándole forma temporal con una envolvente. Es como un escultor que parte de un bloque de mármol y le va quitando material.

**El flujo de señal clásico**:

**OSCILADOR → FILTRO → AMPLIFICADOR (VCA)**

…controlados todos por **envolventes** y **LFOs**.

### 2.2 Osciladores y formas de onda

El oscilador genera el "material crudo". Las formas de onda más comunes:

| Forma | Sonido | Uso típico |
|---|---|---|
| **Sinusoidal (sine)** | Suave, puro, "flauta cibernética" | Subgraves, sub-bass, sonidos limpios |
| **Triangular (triangle)** | Suave pero con más armónicos que la sinusoidal | Bajos suaves, leads dulces |
| **Diente de sierra (sawtooth/saw)** | Brillante, "gordo", lleno de armónicos | Strings, leads, bajos potentes, supersaws de EDM |
| **Cuadrada (square)** | Hueca, "clarinetesca" | Bajos retro, sonidos de videojuego |
| **Pulso (pulse)** | Como cuadrada pero asimétrica; el ancho (PWM) cambia el timbre | Leads expresivos, animación |
| **Ruido (noise)** | "Ssshhh", sin tono definido | Vientos, percusiones, transientes |

En el **MS-20 V** los osciladores se llaman **VCO 1 y VCO 2**. Cada uno te deja elegir entre triangular, diente de sierra, pulso/cuadrada y ruido (VCO 1) o sierra, cuadrada, pulso y modulador de anillo (VCO 2).

### 2.3 Filtros

El filtro decide **qué frecuencias deja pasar y cuáles bloquea**.

- **Pasa-bajos (LPF, Low-Pass Filter)**: deja pasar las graves, corta las agudas. El más usado. Cuando bajas el "cutoff" el sonido se vuelve más oscuro y "redondo".
- **Pasa-altos (HPF, High-Pass Filter)**: lo contrario. Corta los graves; útil para sacar bajos del medio del mix o crear sonidos "delgados".
- **Pasa-banda (BPF)**: deja pasar sólo un rango medio; suena "nasal", telefónico.

**Dos perillas críticas**:
- **Cutoff (frecuencia de corte)**: el punto donde el filtro empieza a actuar. Es la perilla que más vas a girar en tu vida.
- **Resonance (resonancia / Peak en el MS-20)**: enfatiza las frecuencias justo en el cutoff, creando un pico. A baja resonancia, el filtro es suave; a alta resonancia, suena "silbado", agresivo, característico del acid house. Al máximo puede auto-oscilar (el filtro mismo emite tono).

El MS-20 V tiene **dos filtros en serie**: un HPF y un LPF, ambos con sus propias perillas de Cutoff y Peak. Esto es lo que le da su sonido tan agresivo y único.

### 2.4 Envolventes (ADSR)

Una **envolvente** moldea cómo cambia un parámetro **en el tiempo**, desde que pulsas una tecla hasta que la sueltas. La más común es la **ADSR**:

- **A — Attack (Ataque)**: cuánto tarda el sonido en llegar al volumen máximo después de pulsar la tecla. Attack rápido = pluck (pizzicato, piano). Attack lento = pad, strings.
- **D — Decay (Caída)**: cuánto tarda en bajar desde el máximo hasta el nivel de sustain.
- **S — Sustain (Sostenido)**: el volumen que mantiene mientras tienes la tecla pulsada. Es un *nivel*, no un tiempo.
- **R — Release (Liberación)**: cuánto tarda el sonido en apagarse después de soltar la tecla.

**Ejemplos prácticos**:
- **Sonido de piano/pluck**: A=0, D=medio, S=0, R=corto.
- **Pad atmosférico**: A=largo (2–4 s), D=corto, S=alto, R=largo.
- **Bajo punchy**: A=0, D=corto, S=medio, R=corto.
- **Stab orquestal**: A=0, D=largo, S=0, R=0.

Casi todos los sintetizadores tienen **dos envolventes**: una para el VCA (volumen) y otra para el VCF (filtro). La envolvente del filtro abre/cierra el cutoff en el tiempo, creando ese sonido característico de "wow" al inicio de la nota.

En el MS-20 V hay **EG1** (envolvente más simple, sólo Delay-Attack-Release, normalmente para modular pitch) y **EG2** (ADSR completa, normalmente para filtro y VCA).

### 2.5 LFO y modulación

Un **LFO (Low Frequency Oscillator)** es un oscilador, pero tan lento que no produce tono audible; se usa para **mover otros parámetros** automáticamente.

Ejemplos:
- LFO → pitch del oscilador = **vibrato**.
- LFO → volumen = **tremolo**.
- LFO → cutoff del filtro = **wah-wah automático** o "wobble" de dubstep.
- LFO → pan = sonido que va de izquierda a derecha.

Las formas de onda del LFO suelen ser triangular, sinusoidal, sierra, cuadrada o S&H (sample and hold, valores aleatorios).

En el MS-20 V el LFO se llama **MG (Modulation Generator)** y puede generar onda triangular o cuadrada.

### 2.6 Cómo se mapea esto en el KORG MS-20 V (tu sinte de la captura)

El MS-20 V emula al KORG MS-20 original, un sintetizador semi-modular monstruoso de los años 70. De izquierda a derecha en el panel:

1. **VCO 1 y VCO 2**: tus dos osciladores. Cada uno tiene un selector de octava (32', 16', 8', 4') y forma de onda.
2. **VCO Mixer**: niveles independientes para cada oscilador.
3. **High Pass Filter (HPF/VCHPF)**: con **Cutoff Frequency** y **Peak** (resonancia).
4. **Low Pass Filter (LPF/VCLPF)**: igual, Cutoff + Peak.
5. **EG1 (Envelope Generator 1)**: Delay – Attack – Release.
6. **EG2**: Hold – Attack – Decay – Sustain – Release.
7. **Modulation Generator (MG)**: el LFO. Tiene Frequency y dos formas de onda.
8. **External Signal Processor (ESP)**: permite procesar audio externo a través del filtro del MS-20. Aquí está la magia del "screaming" del MS-20.
9. **Patch bay** (en la mitad inferior): cables virtuales que conectan cualquier salida con cualquier entrada. Aquí es donde el MS-20 brilla: puedes hacer cosas locas como mandar el filtro al pitch del oscilador.

> **Tip MS-20**: El MS-20 V tiene un **botón "Limit Resonance"** en la barra inferior. Déjalo activado al inicio para evitar que el filtro se auto-oscile a volúmenes peligrosos cuando subas la resonancia.

### 2.7 Tu colección Arturia: qué hace cada sinte y por dónde empezar

Lista comentada de los sintes que tienes (priorizada para principiantes):

**🟢 EMPIEZA AQUÍ (fáciles, sonido inmediato)**:
- **Jun-6 V** (emula el Roland Juno-6/60): pocos controles, sonido cálido inconfundible, célebre por sus pads y bajos con el chorus encendido. **Es el mejor sinte para tu primer mes.** Géneros: synthwave, pop, indie, lo-fi.
- **MiniBrute V**: un solo oscilador, pero con "metalizer", filtro Steiner-Parker y un sonido potente y agresivo. Excelente para bajos de techno/EDM.
- **Mini V (Minimoog)**: el rey del sonido analógico. 3 osciladores, filtro Moog 24 dB. Leads y bajos legendarios (Bob Marley, Kraftwerk, Dr. Dre).

**🟡 SIGUIENTE NIVEL (más controles, más versátiles)**:
- **KORG MS-20 V**: el sinte de tu captura. Semi-modular, agresivo, perfecto para acid, techno, sonidos experimentales. **Es ideal para entender cómo funciona la síntesis desde cero porque ves todo el camino de la señal.**
- **Jup-8 V (Jupiter-8)**: el polysynth icónico de los 80. Pads cremosos ("Thriller", "Radio Ga Ga"), brass, leads. Géneros: synthpop, retrowave, ambient.
- **Prophet-5 V**: el otro gran polysynth analógico (Sequential Circuits). Sonidos cálidos, riquísimos. Ideal para bajos, pads y leads de los 80.
- **SEM V (Oberheim SEM)**: simple pero con el característico filtro multi-modo Oberheim. Excelente para bajos analógicos y stabs.
- **Acid V**: emula la Roland TB-303, la "caja de plata" mágica del acid house. Si te atrae el techno, acid, EDM, este sinte y su secuenciador integrado son oro. Incluye 14 algoritmos de distorsión y un secuenciador polimétrico de 64 pasos.

**🟠 AVANZADOS (más profundos, más complejos)**:
- **CS-80 V4 (Yamaha CS-80)**: el sinte de "Blade Runner". Pads expresivos, polifónico, con aftertouch polifónico. Imprescindible para soundtracks cinematográficos.
- **OP-Xa V (Oberheim OB-Xa)**: brass, pads y leads de los 80 (Van Halen, Michael Jackson, Prince).
- **Matrix-12 V2**: monstruo de modulación, lleno de posibilidades.
- **ARP 2600 V3**: semi-modular educativo, el sinte de R2-D2.
- **Modular V3**: el clásico modular gigante (Moog modular).
- **MiniFreak V**: digital + analógico híbrido, wavetable, muy moderno y experimental.

**🔵 SINTES DIGITALES / FM / ESPECIALES**:
- **DX7 V**: síntesis FM. El sonido digital cristalino de los 80 (Whitney Houston, Take On Me). Difícil de programar desde cero; usa presets al inicio.
- **CZ V**: síntesis de distorsión de fase (Casio CZ). Sonidos digitales metálicos, vintage.
- **Synclavier V, Emulator II V, CMI V**: samplers/sintes digitales de gama alta de los 80. Sonidos lo-fi vintage, hip-hop, vintage soundtracks.
- **SQ80 V (Ensoniq SQ80)**: ondas digitales + filtros analógicos. Pads atmosféricos.
- **Synthi V (EMS Synthi)**: experimental, modular con matriz de pines.
- **Buchla Easel V**: filosofía "Western" de la síntesis (timbres, no notas). Para experimentación.
- **Prophet-VS V**: síntesis vectorial, mezclando 4 osciladores con joystick.
- **Vocoder V**: para procesar voz.

**Para qué sirve cada tipo (cheat sheet)**:
- **Bajos potentes**: Mini V, MiniBrute V, Jup-8 V, Prophet-5 V, Acid V, MS-20 V.
- **Leads (melodías solistas)**: Mini V, MS-20 V, Prophet-5, CS-80, OP-Xa.
- **Pads (acordes sostenidos atmosféricos)**: Jun-6 V, Jup-8 V, CS-80 V4, Matrix-12, Prophet-VS.
- **Plucks (notas cortas, percusivas)**: Jun-6 V, Prophet-5, SEM V.
- **Sonidos digitales/FM**: DX7 V, CZ V, Synclavier V.
- **Acid/techno**: Acid V, MS-20 V.
- **Texturas experimentales**: Synthi V, Buchla Easel V, Modular V3, MiniFreak V.

---

# PARTE 3 — CONFIGURACIÓN PASO A PASO: MPK mini + Ableton Live 12 + Arturia

### 3.1 Conexión física

1. Conecta el MPK mini al puerto USB de tu computadora con el cable incluido (USB-B a USB-A). No necesita adaptador de corriente; se alimenta por USB.
2. Si usas hub USB, asegúrate de que sea uno **alimentado** (con su propia fuente).
3. Espera que se enciendan los pads y la pantalla OLED. Tu Mac/PC reconoce el MPK mini automáticamente (es **class-compliant**, no necesita drivers).

### 3.2 Preferencias MIDI en Ableton Live 12

1. Abre Ableton Live 12 (la versión actual es 12.4, lanzada el 5 de mayo de 2026).
2. **Mac**: `Live → Settings` (o `Cmd+,`). **Windows**: `Options → Preferences` (o `Ctrl+,`).
3. Selecciona la pestaña **Link/Tempo/MIDI** (en versiones recientes se llama Link, Tempo & MIDI).
4. En **MIDI Ports** (parte inferior), busca tu MPK mini. Aparecerá dos veces: como **Input: MPK mini 3** y **Output: MPK mini 3**.
5. En la fila del **Input**, activa los toggles **Track** y **Remote** (ambos a "On").
6. En la fila del **Output**, activa **Remote** (esto permite a Ableton enviar feedback al display OLED si fuera necesario).
7. **No actives Sync** ni en input ni en output (sólo lo necesitarías si usaras MIDI clock externo).
8. En **Control Surface** (parte superior), el MPK mini MK3 **no tiene script nativo de Ableton**, así que déjalo en "None" o, si Ableton lo detectó como "MPK mini mk3", déjalo así.
9. Cierra Preferencias.

**Verificación**: en la esquina superior derecha de Ableton verás dos indicadores MIDI (uno de entrada y otro de salida). Pulsa una tecla del MPK mini: el indicador izquierdo debe parpadear.

### 3.3 Cargar un instrumento Arturia y armar la pista

1. Crea una pista MIDI: `Create → Insert MIDI Track` (o `Cmd/Ctrl+Shift+T`).
2. Abre el **Browser** (`Cmd/Ctrl+Alt+B` o flecha arriba a la izquierda).
3. Ve a **Plug-Ins → Arturia** (o **VST3 → Arturia**, según cómo instalaste el V Collection).
4. Arrastra el sinte que quieras (recomiendo empezar con **Jun-6 V**) a la pista MIDI.
5. Se abrirá la interfaz gráfica del plugin. Si no, haz clic en el icono de "wrench/llave inglesa" o doble clic en el nombre del plugin.
6. En la pista MIDI, verifica:
   - **MIDI From**: `All Ins` (o tu MPK mini específicamente).
   - **Monitor**: `Auto` o `In`.
   - **Botón Arm (círculo rojo)**: activado.
7. Toca una tecla del MPK mini: debe sonar el sinte.

**Si no escuchas nada**:
- Verifica el Audio output en Preferences → Audio. Selecciona tu interfaz de audio o los altavoces de la laptop.
- Sube el volumen del Master y del track.
- Asegúrate de que la pista esté armada (round-record button rojo encendido).

### 3.4 Drum Rack: tus pads como batería

1. Crea otra pista MIDI nueva.
2. En el Browser, ve a **Instruments → Drum Rack**.
3. Arrastra "Drum Rack" a la pista. Verás una rejilla de 4x4 pads vacíos.
4. En el Browser, ve a **Drums** (categoría). Encontrarás **Kits** preparados. Algunos buenos para empezar:
   - **Kit-Core 808** (hip-hop, trap).
   - **Kit-Core 909** (house, techno).
   - **Kit-Core Acoustic** (rock, pop).
5. Arrastra un kit completo al Drum Rack y los pads se llenarán automáticamente.

**Mapeo de los pads del MPK mini con los pads del Drum Rack**:
- Los pads del MPK mini MK3 envían por defecto las notas **C1 a G1** (Bank A, pads 1–8) y **G♯1 a D♯2** (Bank B). Esto coincide con la disposición predeterminada del Drum Rack en Ableton.
- **Bank A** (pad 1 → Kick C1, pad 2 → Snare D1, pad 3 → Hi-Hat F♯1, etc.) generalmente alinea kick, snare, hat y percusión.
- Si los pads no disparan los sonidos correctos, mantén pulsado **PROG SELECT** en el MPK mini y pulsa Pad 1 para cargar el preset "PGM: MPC" (programa 1 de fábrica).
- Si quieres alineación exacta con Live, usa el **MPK mini 3 Program Editor** (lo veremos más adelante).

### 3.5 Mapeo de los 8 knobs

**Datos clave sobre los knobs del MPK mini MK3**:
- Por defecto (Preset 1 "PGM: MPC"), los knobs K1–K8 envían **CC#70, CC#71, CC#72, CC#73, CC#74, CC#75, CC#76 y CC#77** respectivamente (la fuente primaria para verificar y modificar esto es el **MPK mini 3 Program Editor** que descargas desde akaipro.com).
- Son **endless rotary** (sin tope físico) y por defecto operan en **modo absoluto**.

Hay **dos formas** de hacer que los knobs controlen un sinte Arturia. Aprende las dos y úsalas según convenga:

#### Método A — MIDI Learn de Ableton (Ctrl/Cmd+M)

Útil para mapear cualquier parámetro de Ableton (volumen de pista, send de reverb, dry/wet de un effect) o cualquier macro de un Drum Rack/Instrument Rack.

1. En Ableton, pulsa **Cmd+M (Mac) / Ctrl+M (Windows)** para entrar en modo MIDI Map. La interfaz se tiñe de azul.
2. Haz clic en el parámetro que quieres controlar (por ejemplo, el knob de volumen de un track, o un Macro de un Drum Rack).
3. Mueve el knob físico del MPK mini que quieres asignar (digamos K1).
4. Aparecerá la asignación en el panel lateral izquierdo (lista de mappings) mostrando "Ch. 1, CC 70 → Track 1 Volume".
5. Repite para los demás knobs.
6. Sal del modo MIDI Map con **Cmd/Ctrl+M** otra vez.
7. **Guarda tu Live Set**: los mapeos se guardan **dentro del proyecto**. Para tenerlos en todos los proyectos nuevos, crea un **template** (`File → Save Live Set as Template`).

**Limitación importante**: con este método **no puedes mapear directamente parámetros internos del plugin Arturia** (como el Cutoff del MS-20). Para eso usa el Método B, O bien añade un **Instrument Rack** alrededor del plugin Arturia, expón Macros (8 perillas), MIDI Learn de Ableton hacia esas Macros, y luego dentro del plugin asigna las Macros a los parámetros que quieras (clic derecho → Map Macro 1, etc.).

#### Método B — MIDI Learn interno del plugin Arturia (recomendado para los sintes)

Esta es la forma directa y más potente:

1. Abre el plugin Arturia (por ejemplo, MS-20 V o Jun-6 V).
2. En la **barra superior** del plugin, haz clic en el **ícono del engranaje (cogwheel) a la derecha**. Esto abre el **Side Panel** (panel lateral).
3. Selecciona la pestaña **MIDI**.
4. Haz clic en el botón **Learn**. Los parámetros disponibles se vuelven **morados**; los ya asignados aparecen **rojos**.
5. Haz clic en un parámetro morado del plugin (por ejemplo, Cutoff del LPF en el MS-20).
6. Mueve el knob físico del MPK mini que quieras asignar (digamos K1).
7. El parámetro se vuelve rojo: la asignación está hecha.
8. Repite para todos los parámetros.
9. Para **desasignar**, **clic derecho** (Control-click en Mac) sobre el parámetro asignado.
10. Sal del modo Learn pulsando "Learn" de nuevo.

**Persistencia**: las asignaciones se guardan en la **MIDI Controller Configuration** del plugin (no en cada preset). Puedes **guardar/exportar tu configuración** desde el mismo panel MIDI con un nombre (en Analog Lab los archivos son `.labmidi`; cada plugin tiene su equivalente). Así puedes recargar tu config en cualquier proyecto.

> ⚠️ **Caveat real**: usuarios en foros Arturia reportan que en algunos DAWs las configs MIDI no persisten entre sesiones si no se guardan explícitamente con nombre. Acostúmbrate a **guardar siempre tu config** con nombre (algo como "MPK mini Default") después de hacer asignaciones nuevas.

### 3.6 Asignación recomendada de los 8 knobs

Esta es una propuesta universal que funciona en casi cualquier sinte:

| Knob | CC default | Función sugerida | Por qué |
|---|---|---|---|
| **K1** | CC 70 | **Filter Cutoff** | Lo que más vas a mover; abre/cierra el brillo |
| **K2** | CC 71 | **Filter Resonance** | Añade "carácter" al filtro |
| **K3** | CC 72 | **Amp Envelope Attack** | Define si el sonido es plucky o sostenido |
| **K4** | CC 73 | **Amp Envelope Release** | Define si el sonido se corta o resuena |
| **K5** | CC 74 | **LFO Rate / Vibrato Depth** | Movimiento, vida |
| **K6** | CC 75 | **Oscillator Detune / Mix** | Anchura/grosor del sonido |
| **K7** | CC 76 | **Reverb Send (en Ableton)** | Espacialidad |
| **K8** | CC 77 | **Master Volume del plugin** | Control rápido de nivel |

**Específico para el MS-20 V**:

| Knob | Parámetro MS-20 V |
|---|---|
| K1 | LPF Cutoff Frequency |
| K2 | LPF Peak (resonance) |
| K3 | HPF Cutoff Frequency |
| K4 | HPF Peak |
| K5 | EG2 Attack |
| K6 | EG2 Release |
| K7 | MG Frequency (LFO rate) |
| K8 | Master Volume |

**Específico para el Jun-6 V (Juno-6)**:

| Knob | Parámetro Jun-6 V |
|---|---|
| K1 | VCF Frequency (Cutoff) |
| K2 | VCF Resonance |
| K3 | VCF Envelope amount |
| K4 | VCA Envelope Attack |
| K5 | VCA Envelope Release |
| K6 | LFO Rate |
| K7 | Chorus On/Off / Mode |
| K8 | Master Volume |

**Específico para el Jup-8 V**:

| Knob | Parámetro Jup-8 V |
|---|---|
| K1 | VCF Cutoff |
| K2 | VCF Resonance |
| K3 | VCO Modulation |
| K4 | ENV-2 Attack |
| K5 | ENV-2 Release |
| K6 | LFO Rate |
| K7 | Unison Detune |
| K8 | Master Volume |

### 3.7 MPK mini 3 Program Editor (software de Akai)

El MPK mini almacena **8 presets/programas** internos. Cada uno define las notas de los pads, los CCs de los knobs, los rangos del joystick y las opciones del arpegiador.

1. Descarga el **MPK mini 3 Program Editor** desde `akaipro.com/mpk-mini-mk3` (sección Downloads).
2. Instálalo y ábrelo con el MPK mini conectado.
3. En la pantalla principal verás un mapa del controlador. Haz clic en cualquier knob para asignarle un CC distinto (por ejemplo, si quieres que K1 sea CC #74 en lugar de CC #70).
4. Para los pads, edita el **MIDI Note Number** y el **MIDI Channel**.
5. Edita la velocity curve si quieres pads más o menos sensibles.
6. Pulsa **Send** para enviar el preset al MPK mini, y **Save** para guardarlo en tu computadora.
7. Para cargar un programa desde el MPK mini: mantén **PROG SELECT** y pulsa Pad 1–8 (corresponden a Programs 1–8).

**Recomendación**: deja el **Programa 1 (PGM: MPC)** intacto como tu default. Programa el 2 con tus asignaciones personalizadas. Así siempre tienes un fallback.

### 3.8 Grabar clips MIDI y editar en el Piano Roll

1. Asegúrate de que tu pista MIDI con el sinte cargado esté armada (botón rojo).
2. En la **Session View** (vista de sesión, la rejilla con cuadros), haz doble clic en una de las casillas vacías de tu pista para crear un **MIDI clip vacío**.
3. O en la **Arrangement View** (vista de arreglo, timeline horizontal), pulsa Record (el círculo rojo grande, F9) y empieza a tocar. Se grabará automáticamente.
4. Para activar el metrónomo: clic en el icono junto al Record.
5. Para fijar tempo: clic en el número de BPM y escribe (por ejemplo, 100).
6. Para editar el clip, haz doble clic: se abre el **Piano Roll** (rejilla con notas).

**En el Piano Roll**:
- Las notas son rectángulos sobre el teclado virtual.
- Doble clic en un espacio vacío crea una nueva nota.
- Arrastra los bordes para acortar/alargar.
- Selecciona varias notas con clic-drag.
- La **Velocity** (intensidad) está en la franja inferior.
- Pulsa `B` para activar/desactivar el lápiz.

### 3.9 El Arpegiador del MPK mini

1. Pulsa el botón **ARP** en el MPK mini para activarlo.
2. Mantén pulsado **ARP + Tap Tempo** para acceder a los parámetros:
   - **Time Division**: 1/4, 1/8, 1/16, etc.
   - **Mode**: Up (ascendente), Down (descendente), Inclusive, Exclusive, Random, Order.
   - **Octave Range**: 1, 2, 3, 4.
   - **Latch**: cuando está activo, el arpegio sigue sonando aunque sueltes las teclas.
3. Mantén pulsado un acorde (por ejemplo Do mayor: Do-Mi-Sol) y el MPK mini te arpegía las notas a la división de tiempo elegida.
4. **Importante**: el arpegiador del MPK mini envía notas MIDI a Ableton, así que cuando grabas, las notas arpegiadas se registran como notas individuales en el piano roll.

> **Tip creativo**: activa LATCH + ARP en modo Random sobre la escala pentatónica de Do (Do-Re-Mi-Sol-La) → tienes un loop melódico aleatorio infinito sin tocar nada.

---

# PARTE 4 — PROYECTO PRÁCTICO: TU PRIMERA CANCIÓN

Vamos a hacer una pista de **2 compases (8 segundos a 120 BPM)** con beat, bajo, acordes y melodía. Géneros aplicables: house, synthwave, pop.

### Setup inicial
1. Abre Ableton Live 12, nuevo proyecto.
2. Pon el tempo a **100 BPM** (ese tempo trabaja para casi todo).
3. Asegúrate de que estés en **4/4** (es el default).

### Pista 1 — Drum Rack (los pads)
1. Crea pista MIDI, arrástrale un Drum Rack vacío.
2. Carga el kit `Kit-Core 808.adg` (Browser → Drums → Drum Kits → 808).
3. Crea un clip MIDI de 2 compases (haz doble clic en una casilla, abre piano roll, ajusta el loop a 2 compases).
4. Programa este patrón básico **four-on-the-floor**:
   - **Kick (C1)**: tiempos 1, 2, 3, 4 de cada compás (4 negras seguidas).
   - **Clap/Snare (D1)**: tiempos 2 y 4.
   - **Closed Hi-Hat (F♯1)**: en cada corchea (1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5).
   - **Open Hi-Hat (A♯1)**: a contratiempo del kick (las "y" de cada tiempo, sólo si quieres).
5. Pulsa Play. Tienes un beat de house básico.

### Pista 2 — Bajo (Mini V o MiniBrute V)
1. Crea pista MIDI 2, arrastra **Mini V** (o **MiniBrute V**).
2. Carga un preset de bajo (Browser → Mini V → presets → Bass → algo tipo "Fat Bass" o "Sub Bass").
3. Crea un clip MIDI de 2 compases en esta pista.
4. Programa una línea de bajo simple siguiendo la progresión I–V–vi–IV en Do:
   - **Compás 1, tiempos 1–2**: nota Do2 (C2). **Tiempos 3–4**: nota Sol1 (G1, una quinta abajo del Sol2).
   - **Compás 2, tiempos 1–2**: nota La1 (A1). **Tiempos 3–4**: nota Fa1 (F1).
5. Ajusta la octava a tu gusto.

### Pista 3 — Acordes (Jun-6 V)
1. Crea pista MIDI 3, arrastra **Jun-6 V**.
2. Carga un preset de pad o brass (algo como "Lush Pad" o "Brass").
3. Crea un clip MIDI de 2 compases.
4. Programa los acordes (un acorde por cada 2 tiempos):
   - **Compás 1, t.1–2**: acorde Do mayor (Do4-Mi4-Sol4). **T.3–4**: Sol mayor (Sol4-Si4-Re5).
   - **Compás 2, t.1–2**: La menor (La4-Do5-Mi5). **T.3–4**: Fa mayor (Fa4-La4-Do5).
5. Reduce la velocity de las notas a 80–90 para que no se coman el bajo.

### Pista 4 — Melodía (KORG MS-20 V o Mini V)
1. Crea pista MIDI 4, arrastra MS-20 V.
2. Carga un preset de lead (algo brillante, "Lead", "Square Lead", "Saw Lead").
3. **Toca en vivo** con el MPK mini mientras suenan las otras pistas. Improvisa usando sólo la **pentatónica de Do** (Do-Re-Mi-Sol-La) entre las octavas 4 y 5.
4. Cuando encuentres una frase que te guste, pulsa Record (F9) y vuelve a tocarla. Se grabará.

### Conecta los knobs y dale dinámica
1. En la pista 4 (MS-20 V), abre el plugin.
2. Pulsa el engranaje → MIDI → Learn.
3. Asigna K1 al **LPF Cutoff** y K2 al **LPF Peak (resonance)**.
4. Pulsa Play del proyecto entero.
5. Mientras suena, gira K1 lentamente: el cutoff se abrirá y cerrará. Gira K2: añade resonancia. **Esto es síntesis en vivo**.

### Estructura una canción
1. En la **Arrangement View** (vista de timeline), duplica este loop de 2 compases varias veces:
   - **Intro (4 compases)**: sólo drums.
   - **Verso (8 compases)**: drums + bajo.
   - **Pre-coro (4 compases)**: drums + bajo + acordes.
   - **Coro (8 compases)**: todo + melodía.
   - **Outro (4 compases)**: drums + acordes desvaneciéndose.
2. Añade un **Reverb** y un **EQ** a cada pista (Browser → Audio Effects → Reverb / EQ Eight).
3. Exporta: `File → Export Audio/Video`. Selecciona "Master", formato WAV o MP3.

---

# PARTE 5 — PLAN DE APRENDIZAJE Y PRÓXIMOS PASOS

### Mes 1: fundamentos
- **Semana 1–2**: Teoría — las 12 notas, intervalos, escala mayor de Do, acordes mayor/menor. Práctica diaria: 20 minutos de tocar la escala de Do mayor con metrónomo a 60 BPM.
- **Semana 3**: Aprende a tocar las progresiones I–V–vi–IV y I–IV–V en Do mayor. Sólo con la mano derecha al principio.
- **Semana 4**: Configura Ableton + MPK mini. Carga el Jun-6 V. Practica grabar clips MIDI cortos.

### Mes 2: síntesis básica
- **Semana 5**: Aprende síntesis sustractiva en el MS-20 V o el Jun-6 V. Diseña un bajo desde cero (oscilador sawtooth + LPF cerrado + envelope corta).
- **Semana 6**: Diseña un pad (oscilador detuned + LPF medio + envelope larga + chorus).
- **Semana 7**: Aprende a programar beats en el Drum Rack. Dos patrones por género: house, hip-hop, pop.
- **Semana 8**: Tu primer track completo de 2 minutos siguiendo el proyecto de Parte 4.

### Mes 3: arreglo, mezcla, expansión
- **Semana 9–10**: Aprende los efectos básicos de Ableton: EQ Eight, Compressor, Reverb, Delay, Auto Filter.
- **Semana 11**: Explora otros sintes de tu colección. Una semana = un sinte. Empieza por Mini V, sigue con Prophet-5 V.
- **Semana 12**: Mezcla y master un track tuyo. Aprende a usar el "Limiter" en el bus master.

### Buenas prácticas
1. **Toca todos los días**, aunque sea 15 minutos. La constancia vence al talento.
2. **Termina canciones**, aunque sean malas. Una canción terminada vale 10 borradores.
3. **Limita las opciones**: usa 1–2 sintes por canción al inicio. Demasiada elección paraliza.
4. **Imita**: elige una canción que te guste, descifra sus acordes y haz una versión propia. Aprenderás muchísimo.
5. **Aprende a usar el metrónomo desde el día uno**.
6. **Guarda templates** en Ableton con tus pistas favoritas pre-configuradas.
7. **Aprende los atajos clave de Ableton 12**: Cmd/Ctrl+Shift+T (nueva MIDI track), Cmd/Ctrl+M (MIDI Map), Cmd/Ctrl+B (mostrar/ocultar Device view), F9 (record), Space (play/stop).
8. **Usa Splice** (incluido **60 días de acceso al plan Splice Creator** al registrar tu MPK mini) para samples y loops cuando no tengas inspiración.

### Recursos para profundizar
- **Teoría musical en español**: Cresciente (cresciente.net), Miguitarraelectrica.com, Composicionmusical.es.
- **Síntesis**: canal YouTube de Marc Doty (AutomaticGainsay) para el MS-20; canal de Tyler Coffin (Groove3) para tutoriales específicos de cada sinte Arturia.
- **Ableton oficial**: Ableton Learning Music (learningmusic.ableton.com), tutoriales gratis con teoría aplicada.
- **Comunidad**: Reddit r/ableton, r/synthesizers, foros de Arturia.

---

## Recommendations (decisiones concretas)

1. **Empieza HOY con esto**: conecta el MPK mini, abre Ableton, carga **Jun-6 V** en una pista MIDI nueva, y toca la progresión Do–Sol–Lam–Fa durante 10 minutos. Ya estás haciendo música.
2. **Tu sinte #1 para los próximos 30 días**: el **Jun-6 V**. Simple, sonoro, te dará confianza. **No te metas con el MS-20 V hasta que entiendas qué hace un filtro pasa-bajos**.
3. **Configura el Programa 2 del MPK mini** con los CCs reorganizados según tu gusto, pero **deja intacto el Programa 1** como respaldo.
4. **Mapea los knobs con el MIDI Learn interno de Arturia (Método B)** para los sintes; usa MIDI Learn de Ableton (Método A) sólo para parámetros del DAW (volumen, sends, efectos).
5. **Si después de 2 meses sientes que el Jun-6 te queda corto**, salta al Mini V o al Prophet-5 V (más controles, más profundidad). No instales todavía OB-Xa, Matrix-12 ni Modular V3: te abrumarán.
6. **Géneros a explorar**, en orden ideal: lo-fi/synthwave (con Jun-6 + DX7 V) → house/techno (con MS-20 V + Acid V) → pop/baladas (con Jup-8 V + CS-80 V4) → experimental (Buchla, Synthi).

**Métricas que te dicen "es momento de cambiar de paso"**:
- Si puedes tocar las 4 progresiones más comunes en Do mayor sin mirar el teclado → pasa a otra tonalidad (Sol mayor o Re mayor).
- Si puedes diseñar un bajo desde un preset "Init" en el MS-20 V → estás listo para Prophet-5 o Jup-8.
- Si tienes 3 canciones terminadas de 2 minutos → es momento de aprender mezcla y mastering.
- Si dominas la mezcla y haces tracks completos de calidad → es momento de pensar en performance en vivo o publicación en Spotify/SoundCloud.

---

## Caveats (cosas que debes saber con honestidad)

1. **Modelo del MPK mini**: esta guía asume el **MPK mini MK3** (el modelo más probable que tienes si lo compraste entre 2020 y 2025). Si compraste recientemente, podrías tener el **MPK mini IV**, que Akai lanzó el **14 de octubre de 2025**: tiene ruedas de pitch/mod en lugar del joystick, USB-C, salida MIDI DIN, modos Scale/Chord, una nueva pantalla a color, y se entrega con scripts pre-hechos para Ableton Live, Logic Pro, FL Studio y Cubase. Los principios son los mismos; la disposición de algunos botones cambia.
2. **CCs por defecto**: los **CC#70–77** son los defaults del Programa 1 "PGM: MPC". Si tu MPK mini fue editado por alguien antes que tú, los CCs pueden ser otros. **La forma definitiva de verificarlos es: (a) entrar a MIDI Learn en Ableton (Cmd/Ctrl+M) y observar qué número aparece** al girar cada knob, o **(b) abrir el MPK mini 3 Program Editor de Akai** (gratuito en akaipro.com), donde puedes leer y modificar el CC de cada knob individualmente.
3. **MIDI Learn interno Arturia y persistencia**: aunque la documentación oficial dice que la "MIDI Controller Configuration" es global a la instancia del plugin, en la práctica hay reportes de inconsistencias en algunos DAWs. **Guarda siempre tu configuración con nombre** para asegurar la persistencia.
4. **NKS y MPK mini**: Akai anunció integración NKS (Native Kontrol Standard) para que el MPK mini funcione mejor con plugins Native Instruments. **Esto no aplica directamente al V Collection de Arturia**; los plugins Arturia no son NKS-ready en la misma medida. Para Arturia usa MIDI Learn interno o un controlador Arturia (KeyLab) que tiene integración nativa con Analog Lab.
5. **CPU**: los sintes V Collection son pesados, especialmente Jup-8 V, CS-80 V4 y Modular V3. Si Ableton te empieza a fallar o se traba el audio, **aumenta el buffer size** (Preferences → Audio) a 256 o 512 samples.
6. **Versiones**: Ableton Live 12 al 28 de mayo de 2026 está en versión **12.4** (lanzada el 5 de mayo de 2026), con novedades como **Link Audio** y dispositivos actualizados. El V Collection más reciente es la **V Collection 11** (lanzada en septiembre de 2025, con 45 instrumentos virtuales — incluye Synthx V/Synthex y otros añadidos respecto a V Collection X, que era la versión 10 con 39 instrumentos lanzada en diciembre de 2023). Algunos plugins han recibido updates (Jup-8 V4, CS-80 V4, etc.). Si compraste el V Collection hace tiempo, verifica updates en el **Arturia Software Center**.
7. **Tu lista de sintes** indica que tienes una colección amplia, probablemente V Collection 9 o superior (porque incluye MS-20 V, que se agregó en V Collection 9). No tienes **Pigments** (sinte buque insignia de Arturia, wavetable híbrido) ni **Analog Lab V** (navegador unificado de presets) mencionados explícitamente, pero suelen venir incluidos con el V Collection — revisa en el Arturia Software Center si los tienes instalados.
8. **Esta guía no reemplaza la práctica**: leer sobre música es como leer sobre nadar. Tienes que mojarte las manos. Si después de leer esto no abres Ableton hoy mismo y tocas algo, la guía no sirvió de nada.

**¡Éxito, productor! Que tu primer track suene horrible es la mejor señal: significa que ya empezaste.**