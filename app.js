/* ==========================================================================
   POCKET PRODUCER - LOGICA DE LA APLICACIÓN
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. CONTROL DE NAVEGACIÓN Y COMPORTAMIENTO GENERAL
    // ==========================================================================
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetSection = item.getAttribute('data-section');
            
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));
            
            item.classList.add('active');
            const target = document.getElementById(targetSection);
            if (target) target.classList.add('active');

            // Inicializar el AudioContext en la primera interacción
            initAudio();
        });
    });

    // Racha del Productor (Guardado local persistente)
    let streak = localStorage.getItem('producerStreak') || 0;
    const streakElement = document.getElementById('streakVal');
    if (streakElement) streakElement.textContent = streak;

    // Incrementar racha de ejemplo si es el primer inicio del día
    if (streak === 0 || streak === '0') {
        localStorage.setItem('producerStreak', 1);
        if (streakElement) streakElement.textContent = 1;
    }

    // ==========================================================================
    // 2. MOTOR DE AUDIO (Web Audio API - Sintetizador & Osciloscopio)
    // ==========================================================================
    let audioCtx = null;
    let mainGain = null;
    let filterNode = null;
    let analyserNode = null;
    let oscCanvas = null;
    let oscCanvasCtx = null;
    let isSynthInit = false;

    // Voces activas para polifonía simple
    const activeVoices = {};

    // Parámetros ADSR (Valores en porcentaje 0-100 mapeados a segundos)
    const adsr = {
        attack: 0.1,  // segundos
        decay: 0.3,   // segundos
        sustain: 0.7, // nivel 0.0 a 1.0
        release: 0.4  // segundos
    };

    // Tipo de forma de onda seleccionado
    let currentWaveType = 'sawtooth';

    function initAudio() {
        if (isSynthInit) return;
        
        try {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            
            // Compresor de salida para evitar clipping
            const limiter = audioCtx.createDynamicsCompressor();
            limiter.threshold.setValueAtTime(-1, audioCtx.currentTime);
            limiter.knee.setValueAtTime(0, audioCtx.currentTime);
            limiter.ratio.setValueAtTime(20, audioCtx.currentTime);
            limiter.attack.setValueAtTime(0.005, audioCtx.currentTime);
            limiter.release.setValueAtTime(0.05, audioCtx.currentTime);
            limiter.connect(audioCtx.destination);

            // Ganancia maestra
            mainGain = audioCtx.createGain();
            mainGain.gain.setValueAtTime(0.4, audioCtx.currentTime);
            mainGain.connect(limiter);

            // Filtro Pasa-Bajos principal (VCF)
            filterNode = audioCtx.createBiquadFilter();
            filterNode.type = 'lowpass';
            filterNode.frequency.setValueAtTime(2000, audioCtx.currentTime); // Cutoff inicial
            filterNode.Q.setValueAtTime(1.0, audioCtx.currentTime);          // Resonance inicial
            filterNode.connect(mainGain);

            // Analizador para Osciloscopio
            analyserNode = audioCtx.createAnalyser();
            analyserNode.fftSize = 256;
            filterNode.connect(analyserNode);

            // Inicializar Canvas
            oscCanvas = document.getElementById('oscilloscope');
            if (oscCanvas) {
                oscCanvasCtx = oscCanvas.getContext('2d');
                drawOscilloscope();
            }

            isSynthInit = true;
            console.log('Motor de audio Web Audio API inicializado correctamente.');
        } catch (e) {
            console.warn('El navegador no soporta Web Audio API o está bloqueado.', e);
        }
    }

    // Dibujar osciloscopio en tiempo real
    function drawOscilloscope() {
        if (!analyserNode || !oscCanvasCtx) return;

        requestAnimationFrame(drawOscilloscope);

        const width = oscCanvas.width;
        const height = oscCanvas.height;
        const bufferLength = analyserNode.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        analyserNode.getByteTimeDomainData(dataArray);

        oscCanvasCtx.fillStyle = '#070708';
        oscCanvasCtx.fillRect(0, 0, width, height);

        oscCanvasCtx.lineWidth = 2;
        oscCanvasCtx.strokeStyle = '#06B6D4'; // Signal Cyan
        oscCanvasCtx.shadowColor = 'rgba(6, 182, 212, 0.5)';
        oscCanvasCtx.shadowBlur = 4;
        oscCanvasCtx.beginPath();

        const sliceWidth = width / bufferLength;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
            const v = dataArray[i] / 128.0;
            const y = (v * height) / 2;

            if (i === 0) {
                oscCanvasCtx.moveTo(x, y);
            } else {
                oscCanvasCtx.lineTo(x, y);
            }

            x += sliceWidth;
        }

        oscCanvasCtx.lineTo(width, height / 2);
        oscCanvasCtx.stroke();
        oscCanvasCtx.shadowBlur = 0; // reset
    }

    // Mapeo de índices de piano a notas de frecuencia (C3 = 130.81Hz base)
    const midiNotes = [
        130.81, 138.59, 146.83, 155.56, 164.81, 174.61, 185.00, 196.00, 207.65, 220.00, 233.08, 246.94, // Octava 3 (C3-B3)
        261.63, 277.18, 293.66, 311.13, 329.63, 349.23, 369.99, 392.00, 415.30, 440.00, 466.16, 493.88, // Octava 4 (C4-B4)
        523.25                                                                                           // C5
    ];

    let baseOctaveOffset = 0; // Controlado por OCT- y OCT+

    function playNote(noteIndex) {
        if (!isSynthInit) initAudio();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        // Evitar solapamiento si ya está sonando
        if (activeVoices[noteIndex]) {
            stopNote(noteIndex);
        }

        const frequency = midiNotes[noteIndex] * Math.pow(2, baseOctaveOffset);

        // Crear VCO
        const osc = audioCtx.createOscillator();
        osc.type = currentWaveType;
        osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);

        // Crear VCA de voz individual para aplicar envolvente ADSR
        const voiceGain = audioCtx.createGain();
        voiceGain.gain.setValueAtTime(0, audioCtx.currentTime);

        // Conectar VCO -> VCA de Voz -> Filtro Pasa-Bajos global
        osc.connect(voiceGain);
        voiceGain.connect(filterNode);

        // Disparar Envolvente ADSR
        const now = audioCtx.currentTime;
        
        // Attack
        voiceGain.gain.cancelScheduledValues(now);
        voiceGain.gain.linearRampToValueAtTime(1.0, now + adsr.attack);
        // Decay & Sustain
        voiceGain.gain.setTargetAtTime(adsr.sustain, now + adsr.attack, adsr.decay);

        osc.start(now);

        // Guardar la voz activa
        activeVoices[noteIndex] = {
            oscillator: osc,
            gainNode: voiceGain
        };

        // Resaltar tecla visualmente
        const keyEl = document.querySelector(`.key[data-note="${noteIndex}"]`);
        if (keyEl) keyEl.classList.add('active');
    }

    function stopNote(noteIndex) {
        const voice = activeVoices[noteIndex];
        if (!voice) return;

        const now = audioCtx.currentTime;
        const voiceGain = voice.gainNode;
        const osc = voice.oscillator;

        // Liberar Envolvente ADSR (Release)
        voiceGain.gain.cancelScheduledValues(now);
        voiceGain.gain.setValueAtTime(voiceGain.gain.value, now);
        voiceGain.gain.exponentialRampToValueAtTime(0.0001, now + adsr.release);

        // Detener oscilador una vez terminada la liberación
        setTimeout(() => {
            try {
                osc.stop();
                osc.disconnect();
                voiceGain.disconnect();
            } catch (e) {}
        }, adsr.release * 1000 + 50);

        delete activeVoices[noteIndex];

        // Quitar resaltado de tecla visualmente
        const keyEl = document.querySelector(`.key[data-note="${noteIndex}"]`);
        if (keyEl) keyEl.classList.remove('active');
    }

    // ==========================================================================
    // 3. INTERACCIÓN DE INTERFAZ DEL TECLADO
    // ==========================================================================
    const keys = document.querySelectorAll('.key');
    
    keys.forEach(key => {
        // Soporte para Mouse
        key.addEventListener('mousedown', (e) => {
            e.preventDefault();
            const noteIndex = parseInt(key.getAttribute('data-note'));
            playNote(noteIndex);
        });

        key.addEventListener('mouseup', () => {
            const noteIndex = parseInt(key.getAttribute('data-note'));
            stopNote(noteIndex);
        });

        key.addEventListener('mouseleave', () => {
            const noteIndex = parseInt(key.getAttribute('data-note'));
            stopNote(noteIndex);
        });

        // Soporte Táctil (Móviles)
        key.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const noteIndex = parseInt(key.getAttribute('data-note'));
            playNote(noteIndex);
        });

        key.addEventListener('touchend', (e) => {
            e.preventDefault();
            const noteIndex = parseInt(key.getAttribute('data-note'));
            stopNote(noteIndex);
        });
    });

    // Control de Octavas
    const octLabel = document.getElementById('octLabel');
    const octDown = document.getElementById('octDown');
    const octUp = document.getElementById('octUp');

    if (octDown && octUp) {
        octDown.addEventListener('click', () => {
            if (baseOctaveOffset > -2) {
                baseOctaveOffset--;
                updateOctaveLabel();
            }
        });

        octUp.addEventListener('click', () => {
            if (baseOctaveOffset < 2) {
                baseOctaveOffset++;
                updateOctaveLabel();
            }
        });
    }

    function updateOctaveLabel() {
        const base = 3 + baseOctaveOffset;
        const upper = base + 2;
        octLabel.textContent = `Octava: C${base}-C${upper}`;
    }

    // Selectores de Escalas para Guía Visual
    const scaleSelect = document.getElementById('scaleSelect');
    
    // Escalas relativas a Do (notas permitidas de 0 a 24)
    const scalePatterns = {
        'none': null,
        // Do Mayor (Blancas): 0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24
        'c-major': [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24],
        // La Menor (Blancas): 0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24 (pero partiendo de A/9)
        'a-minor': [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24],
        // Pentatónica Do: Do(0), Re(2), Mi(4), Sol(7), La(9) + octavas
        'c-pentatonic': [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24],
        // Pentatónica La menor: La(9), Do(12), Re(14), Mi(16), Sol(19) + octavas/suboctavas
        'a-pentatonic': [0, 5, 7, 9, 12, 17, 19, 21, 24]
    };

    if (scaleSelect) {
        scaleSelect.addEventListener('change', (e) => {
            const scale = e.target.value;
            applyScaleGuide(scale);
        });
        // Aplicar escala por defecto al cargar
        applyScaleGuide('c-major');
    }

    function applyScaleGuide(scaleKey) {
        const pattern = scalePatterns[scaleKey];
        
        keys.forEach(key => {
            const noteIndex = parseInt(key.getAttribute('data-note'));
            key.classList.remove('scale-guide');
            
            if (pattern) {
                if (pattern.includes(noteIndex)) {
                    key.classList.add('scale-guide');
                }
            }
        });
    }

    // Play de Progresiones Rápidas
    const playProgBtns = document.querySelectorAll('.btn-play-prog');
    playProgBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.progression-item');
            const progNotes = JSON.parse(item.getAttribute('data-prog')); // Ej. [0, 7, 9, 5]
            playChordProgression(progNotes);
        });
    });

    function playChordProgression(chords) {
        if (!isSynthInit) initAudio();
        
        // Desactivar botones temporalmente
        playProgBtns.forEach(b => b.disabled = true);
        
        let delay = 0;
        chords.forEach((rootNote) => {
            setTimeout(() => {
                // Tocar tríada del acorde
                // Nota 1 (Raíz)
                playNote(rootNote);
                // Nota 2 (Tercera - si es La menor/grado 6, es menor, sino es mayor)
                const isMinor = (rootNote === 9 || rootNote === 2); // Am o Dm
                const third = rootNote + (isMinor ? 3 : 4);
                playNote(third);
                // Nota 3 (Quinta)
                const fifth = rootNote + 7;
                playNote(fifth);

                // Apagar después de 1 segundo
                setTimeout(() => {
                    stopNote(rootNote);
                    stopNote(third);
                    stopNote(fifth);
                }, 900);

            }, delay);
            delay += 1100;
        });

        setTimeout(() => {
            playProgBtns.forEach(b => b.disabled = false);
        }, delay);
    }


    // ==========================================================================
    // 3b. TECLADO DE LA COMPUTADORA → PIANO
    // Layout estándar de DAW: A W S E D F T G Y H U J K = C C# D D# E F F# G G# A A# B C'
    // Z = OCT-   X = OCT+   (solo activo en el módulo Teoría)
    // ==========================================================================
    const keyboardMap = {
        'a': 0,  // C
        'w': 1,  // C#
        's': 2,  // D
        'e': 3,  // D#
        'd': 4,  // E
        'f': 5,  // F
        't': 6,  // F#
        'g': 7,  // G
        'y': 8,  // G#
        'h': 9,  // A
        'u': 10, // A#
        'j': 11, // B
        'k': 12  // C'
    };

    // Inyectar badges con la letra del teclado en las teclas mapeadas
    Object.entries(keyboardMap).forEach(([key, noteIndex]) => {
        const keyEl = document.querySelector(`.key[data-note="${noteIndex}"]`);
        if (keyEl) {
            const badge = document.createElement('span');
            badge.className = 'key-badge';
            badge.textContent = key.toUpperCase();
            keyEl.appendChild(badge);
        }
    });

    const pressedKeys = new Set();

    const isTeoriaActive = () => document.getElementById('teoria')?.classList.contains('active');

    document.addEventListener('keydown', (e) => {
        if (!isTeoriaActive()) return;
        if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
        if (e.ctrlKey || e.altKey || e.metaKey) return;

        const key = e.key.toLowerCase();

        if (key === 'z') { octDown?.click(); return; }
        if (key === 'x') { octUp?.click(); return; }

        if (key in keyboardMap && !pressedKeys.has(key)) {
            e.preventDefault();
            pressedKeys.add(key);
            playNote(keyboardMap[key]);
        }
    });

    document.addEventListener('keyup', (e) => {
        const key = e.key.toLowerCase();
        if (key in keyboardMap && pressedKeys.has(key)) {
            pressedKeys.delete(key);
            stopNote(keyboardMap[key]);
        }
    });

    // ==========================================================================
    // 4. INTERACCIONES DE SINTELAB (VCO, VCF, ADSR)
    // ==========================================================================
    // Selectores Wave VCO
    const waveBtns = document.querySelectorAll('.wave-selectors .btn');
    waveBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            waveBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentWaveType = btn.getAttribute('data-wave');
        });
    });

    // Pad Filtro X/Y (VCF)
    const filterPad = document.getElementById('filterPad');
    const padCursor = document.getElementById('padCursor');
    const cutoffValEl = document.getElementById('cutoffVal');
    const resonanceValEl = document.getElementById('resonanceVal');

    let isDraggingPad = false;

    if (filterPad) {
        filterPad.addEventListener('mousedown', (e) => {
            isDraggingPad = true;
            updateFilterFromPad(e);
        });

        window.addEventListener('mousemove', (e) => {
            if (isDraggingPad) updateFilterFromPad(e);
        });

        window.addEventListener('mouseup', () => {
            isDraggingPad = false;
        });

        // Soporte táctil
        filterPad.addEventListener('touchstart', (e) => {
            isDraggingPad = true;
            updateFilterFromPad(e.touches[0]);
        });

        filterPad.addEventListener('touchmove', (e) => {
            if (isDraggingPad) updateFilterFromPad(e.touches[0]);
        });

        filterPad.addEventListener('touchend', () => {
            isDraggingPad = false;
        });
    }

    function updateFilterFromPad(e) {
        if (!filterPad || !filterNode) return;
        
        const rect = filterPad.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;

        // Limitar coordenadas
        x = Math.max(0, Math.min(x, rect.width));
        y = Math.max(0, Math.min(y, rect.height));

        // Mapear cursor visual
        padCursor.style.left = `${(x / rect.width) * 100}%`;
        padCursor.style.top = `${(y / rect.height) * 100}%`;

        // Calcular valores reales del filtro sustractivo
        // Cutoff: 40Hz a 12000Hz (escala logarítmica)
        const pctX = x / rect.width;
        const cutoffFreq = Math.round(40 * Math.pow(12000 / 40, pctX));
        
        // Resonance (Q): 0.5 a 18.0
        const pctY = 1 - (y / rect.height); // Invertir para que arriba sea más resonante
        const resonance = (pctY * 17.5 + 0.5).toFixed(1);

        // Aplicar a nodos Web Audio
        filterNode.frequency.setValueAtTime(cutoffFreq, audioCtx.currentTime);
        filterNode.Q.setValueAtTime(parseFloat(resonance), audioCtx.currentTime);

        // Actualizar textos
        cutoffValEl.textContent = `${cutoffFreq} Hz`;
        resonanceValEl.textContent = resonance;
    }

    // Sliders ADSR
    const adsrInputs = {
        attack: { input: document.getElementById('adsrA'), valText: document.getElementById('adsrAVal'), map: (val) => val / 100 }, // 0 a 1 seg
        decay: { input: document.getElementById('adsrD'), valText: document.getElementById('adsrDVal'), map: (val) => (val / 100) * 2 }, // 0 a 2 seg
        sustain: { input: document.getElementById('adsrS'), valText: document.getElementById('adsrSVal'), map: (val) => val / 100 }, // 0.0 a 1.0 level
        release: { input: document.getElementById('adsrR'), valText: document.getElementById('adsrRVal'), map: (val) => (val / 100) * 3 } // 0 a 3 seg
    };

    Object.keys(adsrInputs).forEach(key => {
        const config = adsrInputs[key];
        if (config.input) {
            config.input.addEventListener('input', (e) => {
                const rawVal = parseInt(e.target.value);
                const mappedVal = config.map(rawVal);
                
                adsr[key] = mappedVal;

                // Formatear valor visual
                if (key === 'sustain') {
                    config.valText.textContent = `${rawVal}%`;
                } else {
                    config.valText.textContent = `${mappedVal.toFixed(2)}s`;
                }
            });
        }
    });


    // ==========================================================================
    // 5. ASISTENTE DE MAPEO DINÁMICO (KNOBS DE FACTORIA)
    // ==========================================================================
    const synthSelect = document.getElementById('synthSelect');
    const knobsGrid = document.getElementById('knobsGrid');

    const mappingPresets = {
        'jun6': [
            { label: 'Filter Cutoff', cc: 'CC #70', value: '80%' },
            { label: 'Resonance', cc: 'CC #71', value: '45%' },
            { label: 'VCF Env Amt', cc: 'CC #72', value: '60%' },
            { label: 'Amp Attack', cc: 'CC #73', value: '10%' },
            { label: 'Amp Release', cc: 'CC #74', value: '35%' },
            { label: 'LFO Rate', cc: 'CC #75', value: '25%' },
            { label: 'Chorus Mode', cc: 'CC #76', value: 'On (I)' },
            { label: 'Master Volume', cc: 'CC #77', value: '85%' }
        ],
        'ms20': [
            { label: 'LPF Cutoff', cc: 'CC #70', value: '55%' },
            { label: 'LPF Peak', cc: 'CC #71', value: '30%' },
            { label: 'HPF Cutoff', cc: 'CC #72', value: '15%' },
            { label: 'HPF Peak', cc: 'CC #73', value: '20%' },
            { label: 'EG2 Attack', cc: 'CC #74', value: '5%' },
            { label: 'EG2 Release', cc: 'CC #75', value: '40%' },
            { label: 'LFO Rate', cc: 'CC #76', value: '50%' },
            { label: 'Master Vol', cc: 'CC #77', value: '80%' }
        ],
        'jup8': [
            { label: 'VCF Cutoff', cc: 'CC #70', value: '70%' },
            { label: 'VCF Resonance', cc: 'CC #71', value: '50%' },
            { label: 'VCO Mod Env', cc: 'CC #72', value: '45%' },
            { label: 'ENV2 Attack', cc: 'CC #73', value: '12%' },
            { label: 'ENV2 Release', cc: 'CC #74', value: '30%' },
            { label: 'LFO Rate', cc: 'CC #75', value: '20%' },
            { label: 'Unison Detune', cc: 'CC #76', value: '15%' },
            { label: 'Master Vol', cc: 'CC #77', value: '90%' }
        ]
    };

    if (synthSelect) {
        synthSelect.addEventListener('change', (e) => {
            renderKnobs(e.target.value);
        });
        renderKnobs('jun6'); // Default
    }

    function renderKnobs(synthKey) {
        if (!knobsGrid) return;
        knobsGrid.innerHTML = '';
        
        const knobs = mappingPresets[synthKey];
        knobs.forEach((k, idx) => {
            const knobItem = document.createElement('div');
            knobItem.className = 'knob-item';
            knobItem.id = `knobItem-${idx}`;
            
            // Simular rotación basada en el valor porcentual aproximado
            let angle = -135; // Inicio en el mínimo
            const percent = parseInt(k.value);
            if (!isNaN(percent)) {
                angle = -135 + (270 * (percent / 100));
            }

            knobItem.innerHTML = `
                <span class="knob-label">${k.label}</span>
                <div class="knob-graphic">
                    <div class="knob-indicator" style="transform: translateX(-50%) rotate(${angle}deg)"></div>
                </div>
                <span class="knob-cc">${k.cc}</span>
            `;
            knobsGrid.appendChild(knobItem);
        });
    }

    // ==========================================================================
    // 6. BEAT MACHINE - DRUM SYNTHS & SECUENCIADOR POR PASOS
    // ==========================================================================
    // Generar sonidos de batería con Web Audio API pura
    function playKick() {
        if (!isSynthInit) initAudio();
        
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        const now = audioCtx.currentTime;
        
        // Barrido rápido de frecuencia (Kick gordo TR-808)
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(0.01, now + 0.15);

        // Envolvente de volumen muy rápido
        gainNode.gain.setValueAtTime(1.0, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.18);

        osc.start(now);
        osc.stop(now + 0.2);
    }

    function playSnare() {
        if (!isSynthInit) initAudio();
        
        const now = audioCtx.currentTime;

        // Ruido blanco filtrado para el sonido de Snare
        const bufferSize = audioCtx.sampleRate * 0.2; // 0.2 segundos
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noiseNode = audioCtx.createBufferSource();
        noiseNode.buffer = buffer;

        // Filtro de ruido
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(1000, now);

        // Envolvente
        const gainNode = audioCtx.createGain();
        gainNode.gain.setValueAtTime(0.7, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.18);

        noiseNode.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        // Añadir una componente tonal rápida (el "snap" del parche de batería)
        const snapOsc = audioCtx.createOscillator();
        const snapGain = audioCtx.createGain();
        snapOsc.type = 'triangle';
        snapOsc.frequency.setValueAtTime(180, now);
        
        snapGain.gain.setValueAtTime(0.4, now);
        snapGain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

        snapOsc.connect(snapGain);
        snapGain.connect(audioCtx.destination);

        noiseNode.start(now);
        snapOsc.start(now);
        snapOsc.stop(now + 0.1);
    }

    function playHat() {
        if (!isSynthInit) initAudio();
        
        const now = audioCtx.currentTime;

        // Sonido metálico rápido (Hi-Hat)
        const bufferSize = audioCtx.sampleRate * 0.05; // 0.05 segundos de decay rápido
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noiseNode = audioCtx.createBufferSource();
        noiseNode.buffer = buffer;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(7500, now);

        const gainNode = audioCtx.createGain();
        gainNode.gain.setValueAtTime(0.4, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.04);

        noiseNode.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        noiseNode.start(now);
    }

    // Interacción de Drum Pads
    const pads = document.querySelectorAll('.pad');
    const bankABtn = document.getElementById('bankA');
    const bankBBtn = document.getElementById('bankB');
    let currentDrumBank = 'A';

    if (bankABtn && bankBBtn) {
        bankABtn.addEventListener('click', () => {
            bankBBtn.classList.remove('active');
            bankABtn.classList.add('active');
            currentDrumBank = 'A';
        });

        bankBBtn.addEventListener('click', () => {
            bankABtn.classList.remove('active');
            bankBBtn.classList.add('active');
            currentDrumBank = 'B';
        });
    }

    pads.forEach(pad => {
        pad.addEventListener('mousedown', () => {
            triggerDrumPad(parseInt(pad.getAttribute('data-pad')));
        });
        pad.addEventListener('touchstart', (e) => {
            e.preventDefault();
            triggerDrumPad(parseInt(pad.getAttribute('data-pad')));
        });
    });

    function triggerDrumPad(padIndex) {
        // Ejecutar los sintetizadores de batería según el pad golpeado
        if (currentDrumBank === 'A') {
            if (padIndex === 0) playKick();
            else if (padIndex === 1) playSnare();
            else if (padIndex === 2 || padIndex === 6) playHat();
            else playSnare(); // Fallback para sonidos intermedios
        } else {
            // Banco B: Sonidos alternativos (más agudos o distorsionados)
            if (padIndex === 0) playKick();
            else playSnare();
        }

        // Resaltado visual en UI
        const padEl = document.querySelector(`.pad[data-pad="${padIndex}"]`);
        if (padEl) {
            padEl.classList.add('active');
            setTimeout(() => padEl.classList.remove('active'), 120);
        }
    }

    // Lógica del Secuenciador por Pasos
    const seqPlayBtn = document.getElementById('seqPlayBtn');
    const seqTempoInput = document.getElementById('seqTempo');
    const steps = document.querySelectorAll('.step');

    let isSeqPlaying = false;
    let seqIntervalId = null;
    let currentSeqStep = 0;
    
    // Matriz de secuenciador (3 filas x 16 pasos)
    const seqMatrix = {
        kick: Array(16).fill(false),
        snare: Array(16).fill(false),
        hat: Array(16).fill(false)
    };

    // Activar/desactivar pasos al hacer clic
    steps.forEach(step => {
        step.addEventListener('click', () => {
            const row = step.closest('.seq-row').getAttribute('data-drum');
            const stepIdx = parseInt(step.getAttribute('data-step'));
            
            seqMatrix[row][stepIdx] = !seqMatrix[row][stepIdx];
            step.classList.toggle('active', seqMatrix[row][stepIdx]);

            if (!isSynthInit) initAudio();
        });
    });

    if (seqPlayBtn) {
        seqPlayBtn.addEventListener('click', () => {
            if (isSeqPlaying) {
                stopSequencer();
            } else {
                startSequencer();
            }
        });
    }

    function startSequencer() {
        if (!isSynthInit) initAudio();
        
        isSeqPlaying = true;
        seqPlayBtn.textContent = '■ Stop';
        seqPlayBtn.classList.remove('btn-accent');
        seqPlayBtn.classList.add('btn-secondary');

        const bpm = parseInt(seqTempoInput.value) || 100;
        // Calcular tiempo de intervalo en milisegundos para semicorcheas (1/16)
        // (60000 / BPM) / 4 semicorcheas por pulso
        const intervalTime = 60000 / bpm / 4;

        currentSeqStep = 0;
        
        seqIntervalId = setInterval(() => {
            // Quitar resaltado de todos los pasos
            steps.forEach(s => s.classList.remove('playing'));

            // Resaltar columna activa del grid
            const activeStepElements = document.querySelectorAll(`.step[data-step="${currentSeqStep}"]`);
            activeStepElements.forEach(s => s.classList.add('playing'));

            // Tocar batería si el paso está encendido
            if (seqMatrix.kick[currentSeqStep]) playKick();
            if (seqMatrix.snare[currentSeqStep]) playSnare();
            if (seqMatrix.hat[currentSeqStep]) playHat();

            // Avanzar al siguiente paso en bucle
            currentSeqStep = (currentSeqStep + 1) % 16;
        }, intervalTime);
    }

    function stopSequencer() {
        isSeqPlaying = false;
        seqPlayBtn.textContent = '► Play';
        seqPlayBtn.classList.remove('btn-secondary');
        seqPlayBtn.classList.add('btn-accent');

        clearInterval(seqIntervalId);
        steps.forEach(s => s.classList.remove('playing'));
    }


    // ==========================================================================
    // 7. SOPORTE DE WEBMIDI API (INTEGRACIÓN NATIVA CON AKAI MPK MINI)
    // ==========================================================================
    const midiIndicator = document.getElementById('midiIndicator');
    const midiText = document.getElementById('midiText');

    function initWebMIDI() {
        if (navigator.requestMIDIAccess) {
            navigator.requestMIDIAccess()
                .then(onMIDISuccess, onMIDIFailure);
        } else {
            console.warn('WebMIDI API no está soportada en este navegador.');
            if (midiText) midiText.textContent = 'MIDI: No soportado';
        }
    }

    function onMIDISuccess(midiAccess) {
        const inputs = midiAccess.inputs.values();
        let hasDevice = false;

        for (let input of inputs) {
            input.onmidimessage = handleMIDIMessage;
            hasDevice = true;
            console.log(`Dispositivo MIDI conectado: ${input.name}`);
            if (midiText) midiText.textContent = `MIDI: ${input.name}`;
        }

        if (hasDevice) {
            midiIndicator.classList.remove('red');
            midiIndicator.classList.add('green');
        }

        // Escuchar por desconexión / conexión de hardware en caliente
        midiAccess.onstatechange = (e) => {
            if (e.port.type === 'input') {
                if (e.port.state === 'connected') {
                    e.port.onmidimessage = handleMIDIMessage;
                    midiIndicator.classList.remove('red');
                    midiIndicator.classList.add('green');
                    if (midiText) midiText.textContent = `MIDI: ${e.port.name}`;
                } else {
                    midiIndicator.classList.remove('green');
                    midiIndicator.classList.add('red');
                    if (midiText) midiText.textContent = 'MIDI: Desconectado';
                }
            }
        };
    }

    function onMIDIFailure(err) {
        console.warn('Fallo al solicitar acceso WebMIDI.', err);
        if (midiText) midiText.textContent = 'MIDI: Error de Acceso';
    }

    function handleMIDIMessage(event) {
        const data = event.data;
        const status = data[0];
        const d1 = data[1]; // Nota o Número de CC
        const d2 = data[2]; // Velocity o Valor CC

        const command = status & 0xf0;
        const channel = status & 0x0f;

        // 1. Mensaje de Nota Encendida (Note On)
        if (command === 0x90 && d2 > 0) {
            // Es una tecla o pad
            if (channel === 9) {
                // Mensaje en Canal 10 (cero-indexado es 9) -> Tradicionalmente los pads de batería del MPK mini
                const padIndex = mapMIDINoteToPad(d1);
                if (padIndex !== null) triggerDrumPad(padIndex);
            } else {
                // Teclas normales del teclado
                const noteIndex = mapMIDINoteToPianoIndex(d1);
                if (noteIndex !== null) playNote(noteIndex);
            }
        }
        // 2. Mensaje de Nota Apagada (Note Off)
        else if (command === 0x80 || (command === 0x90 && d2 === 0)) {
            if (channel !== 9) {
                const noteIndex = mapMIDINoteToPianoIndex(d1);
                if (noteIndex !== null) stopNote(noteIndex);
            }
        }
        // 3. Mensaje de Control de Cambio (Control Change - Knobs)
        else if (command === 0xB0) {
            const ccNumber = d1;
            const ccValue = d2; // 0 a 127
            
            // Escuchar knobs por defecto del MPK mini (CC 70 a 77)
            if (ccNumber >= 70 && ccNumber <= 77) {
                const knobIndex = ccNumber - 70; // 0 a 7
                handleKnobCC(knobIndex, ccValue);
            }
        }
    }

    // Traducir número de nota MIDI absoluto a índice de piano (0 a 24)
    function mapMIDINoteToPianoIndex(midiNote) {
        // Supongamos que base baseOctaveOffset = 0 corresponde a C3 (nota MIDI 48)
        // Buscamos mapearlo dinámicamente según la octava configurada
        const baseMidiNote = 48 + (baseOctaveOffset * 12);
        const index = midiNote - baseMidiNote;
        
        if (index >= 0 && index <= 24) {
            return index;
        }
        return null;
    }

    // Traducir número de nota MIDI de pad a índice (0 a 7)
    function mapMIDINoteToPad(midiNote) {
        // Pads envían por defecto notas específicas (C1=36 a G1=43 en Bank A)
        // Si el usuario usa otro preset, mapeamos las notas más comunes
        const padNotes = [36, 38, 40, 41, 43, 45, 47, 48]; // Bank A de fábrica
        const idx = padNotes.indexOf(midiNote);
        if (idx !== -1) return idx;
        
        // Alternativo (Bank B de fábrica C2=48 a G2=55)
        const padNotesB = [48, 50, 52, 53, 55, 57, 59, 60];
        const idxB = padNotesB.indexOf(midiNote);
        if (idxB !== -1) return idxB;

        return null;
    }

    // Procesar Knob físico movido
    function handleKnobCC(knobIndex, value) {
        // Resaltar visualmente el knob correspondiente en el asistente
        const knobItem = document.getElementById(`knobItem-${knobIndex}`);
        if (knobItem) {
            knobItem.classList.add('active');
            setTimeout(() => knobItem.classList.remove('active'), 500);

            // Mapear ángulo de rotación de la aguja del knob visual (0 a 127 mapped to -135 to 135 deg)
            const indicator = knobItem.querySelector('.knob-indicator');
            if (indicator) {
                const angle = -135 + (270 * (value / 127));
                indicator.style.transform = `translateX(-50%) rotate(${angle}deg)`;
            }
        }

        // Mapear controles físicos del MPK mini para operar el Sintetizador Didáctico de la app en vivo!
        if (knobIndex === 0) {
            // Knob 1 -> VCF Cutoff del Didáctico (40 a 12000 Hz)
            if (filterNode) {
                const cutoff = Math.round(40 * Math.pow(12000 / 40, value / 127));
                filterNode.frequency.setValueAtTime(cutoff, audioCtx.currentTime);
                if (cutoffValEl) cutoffValEl.textContent = `${cutoff} Hz`;
                
                // Mover cursor en el Pad X/Y
                if (padCursor && filterPad) {
                    padCursor.style.left = `${(value / 127) * 100}%`;
                }
            }
        } 
        else if (knobIndex === 1) {
            // Knob 2 -> VCF Peak/Resonance (0.5 a 18.0)
            if (filterNode) {
                const resonance = (0.5 + (value / 127) * 17.5).toFixed(1);
                filterNode.Q.setValueAtTime(parseFloat(resonance), audioCtx.currentTime);
                if (resonanceValEl) resonanceValEl.textContent = resonance;

                // Mover cursor en el Pad X/Y (arriba es resonante)
                if (padCursor && filterPad) {
                    padCursor.style.top = `${100 - (value / 127) * 100}%`;
                }
            }
        }
        else if (knobIndex === 2) {
            // Knob 3 -> ADSR Attack (0.01 a 1.0 seg)
            const attack = value / 127;
            adsr.attack = attack;
            const inputA = document.getElementById('adsrA');
            const txtA = document.getElementById('adsrAVal');
            if (inputA) inputA.value = Math.round(attack * 100);
            if (txtA) txtA.textContent = `${attack.toFixed(2)}s`;
        }
        else if (knobIndex === 3) {
            // Knob 4 -> ADSR Release (0.01 a 3.0 seg)
            const release = (value / 127) * 3;
            adsr.release = release;
            const inputR = document.getElementById('adsrR');
            const txtR = document.getElementById('adsrRVal');
            if (inputR) inputR.value = Math.round((release / 3) * 100);
            if (txtR) txtR.textContent = `${release.toFixed(2)}s`;
        }
    }

    // Inicializar WebMIDI al cargar
    initWebMIDI();

    // Registro de Service Worker para capacidades Offline PWA
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(reg => console.log('Service Worker registrado con éxito:', reg.scope))
                .catch(err => console.warn('Error al registrar Service Worker:', err));
        });
    }
});
