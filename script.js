// Terminal data and command handlers
(function () {
    const terminalOverlay = document.getElementById('terminal-overlay');
    const log = document.getElementById('terminal-log');
    const input = document.getElementById('terminal-input');
    const openBtn = document.getElementById('open-terminal');
    const closeBtn = document.getElementById('close-terminal');
    let booted = false;
    const commands = {
        help: {
            description: 'List available commands',
            run() {
                printLines([
                    'Available commands:',
                    'help – show this help',
                    'about – summary about me',
                    'skills – list of skills',
                    'projects – list projects',
                    'view face-it – show Face It project',
                    'view dashboard – show Industrial Dashboard',
                    'view ui-components – show UI components library',
                    'experience – work experience',
                    'hobbies – hobbies & interests',
                    'contact – contact info',

                    'clear – clear terminal',
                    'whoami – detailed professional identity',
                    'ls <directory> – list directory contents',
                    'pwd – current working directory',
                    'date – current date and time',
                    'uptime – portfolio running time',
                    'theme <name> – 6 beautiful themes: dark, cyber, mono, neon, sunset, ocean',
                    'dog – easter egg',
                    'atavi – easter egg',
                    'konami – secret unlock'
                ]);
            }
        },
        clear: {
            description: 'Clear terminal',
            run() {
                log.innerHTML = '';
            }
        },
        about: {
            description: 'About me',
            run() {
                printLines([
                    "Hi, I'm Suhasini Singyan.",
                    'Dynamic Senior Software Engineer specialising in scalable authentication systems and cross-platform interfaces.',
                    'Expert in React.js & Node.js, passionate about optimising UI performance and creating intuitive user experiences.'
                ]);
            }
        },
        skills: {
            description: 'Show skills',
            run() {
                printLines([
                    'Languages: JavaScript (ES6+), TypeScript, HTML5, CSS3, Java',
                    'Frontend: React.js, Next.js, Redux, Tailwind CSS, Material-UI',
                    'Backend & DB: Node.js, Express.js, MongoDB, RESTful APIs, WebSockets',
                    'Tools: Git, GitHub, VS Code, Postman, Figma'
                ]);
            }
        },
        projects: {
            description: 'List projects',
            run() {
                printLines([
                    '1. face-it – Facial recognition attendance system',
                    '2. dashboard – Industrial dashboard (PLC/VFD)',
                    '3. ui-components – Internal component library'
                ]);
            }
        },
        'view face-it': {
            description: 'Detailed view of Face It project',
            run() {
                printLines([
                    'Face It! – Facial recognition attendance system',
                    '• Built a real-time facial recognition system for automated attendance with 99% accuracy.',
                    '• Implements camera capture, face detection and recognition, and stores attendance records.',
                    '• Technologies: React.js, Node.js, Flask, OpenCV.'
                ]);
            }
        },
        'view dashboard': {
            description: 'Detailed view of Industrial Dashboard project',
            run() {
                printLines([
                    'Industrial Dashboard – PLC/VFD control interface',
                    '• Real-time dashboard for monitoring and controlling industrial PLC and VFD devices.',
                    '• Simulated sensor data, interactive charts, and control commands.',
                    '• Technologies: React.js, Node.js, Modbus, WebSockets.'
                ]);
            }
        },
        'view ui-components': {
            description: 'Detailed view of UI components library',
            run() {
                printLines([
                    '@leena/ui-components – Enterprise Web Application v2',
                    '• Large-scale React application with advanced features',
                    '• Multi-language support (i18n) with RTL layout',
                    '• Real-time messaging with WebSocket integration',
                    '• Advanced UI components with custom theming',
                    '• Desktop and webview compatibility',
                    '• Comprehensive error boundary handling',
                    '• Progressive Web App capabilities',
                    '• Technologies: React 18, TypeScript, Redux Toolkit, Material-UI v6, Socket.IO, i18next'
                ]);
            }
        },
        'view raspberry': {
            description: 'Detailed view of Raspberry Pi Attendance System',
            run() {
                printLines([
                    'Raspberry Pi Attendance System (OpenCV)',
                    '• Lightweight, CPU-optimized facial recognition system',
                    '• Fast CPU-based face detection using OpenCV YuNet',
                    '• Head pose estimation with 5-point landmarks',
                    '• Local-based Face recognition (no cloud dependencies)',
                    '• MJPEG video streaming interface',
                    '• Real-time attendance logging',
                    '• Low resource consumption design',
                    '• Technologies: Python, OpenCV, Flask, SQLite, YuNet detector, LBPH recognition'
                ]);
            }
        },
        experience: {
            description: 'Work experience',
            run() {
                printLines([
                    'Sr. Software Engineer, Leena.ai (Aug 2021–Present)',
                    '  - Built token-based auth with rotation & reuse detection.',
                    '  - Designed cross-platform chat interface.',
                    '  - Refactored dashboards for performance.',
                    '',
                    'Founding Engineer, Frontrow (Sep 2020–Aug 2021)',
                    '  - Delivered scalable web & mobile apps with secure video access.',
                    '  - Designed video-first UI and payment flows.',
                    '',
                    'Software Engineer, HashedIn by Deloitte (Aug 2019–Aug 2020)',
                    '  - Developed e-commerce features for Cultfit.',
                    '  - Introduced TypeScript and modern UI styling.'
                ]);
            }
        },
        hobbies: {
            description: 'Show hobbies & interests',
            run() {
                printLines([
                    'Hobbies:',
                    '• Exploring IoT devices and DIY electronics',
                    '• Sketching concept art',
                    '• Reading sci-fi novels'
                ]);
            }
        },
        contact: {
            description: 'Contact information',
            run() {
                printLines([
                    'You can reach me at:',
                    'Email: ssumisingyan@gmail.com',
                    'Phone: +91 78382 12455',
                    'LinkedIn: https://www.linkedin.com/in/suhasinisingyan'
                ]);
            }
        },

        dog: {
            description: 'Easter egg',
            run() {
                printLines([
                    '   /\\_/\\',
                    '  ( •.• )',
                    '  / >🍖   A wild dog appears! Keep coding!'
                ]);
            }
        },
        atavi: {
            description: 'Easter egg',
            run() {
                printLines([
                    'Atavi Perfume',
                    'A personal passion project exploring fragrance chemistry.',
                    'This command reveals a secret: follow your nose and your curiosity!'
                ]);
            }
        },

        // New commands from neo-matrix-pro
        whoami: {
            description: 'Detailed professional identity',
            run() {
                printLines([
                    'Who Am I:',
                    'Senior Software Engineer at Leena.ai',
                    'React.js & Node.js Expert',
                    'Specialized in scalable authentication systems & cross-platform interfaces',
                    '4+ years building impactful solutions from IoT to enterprise applications'
                ]);
            }
        },

        ls: {
            description: 'List directory contents',
            run(command) {
                const args = command.split(' ').slice(1);
                const path = args.join(' ');

                if (!path || path === 'projects/' || path === 'projects') {
                    printLines([
                        'Projects Directory:',
                        'drwxr-xr-x  face-it/           Facial Recognition System',
                        'drwxr-xr-x  industrial-dashboard/ Industrial Dashboard',
                        'drwxr-xr-x  react-components/   React UI Library',
                        'drwxr-xr-x  auth-system/        Authentication System',
                        'drwxr-xr-x  cross-platform-app/ React Native App'
                    ]);
                } else if (path === 'skills/' || path === 'skills') {
                    printLines([
                        'Skills Directory:',
                        '-rw-r--r--  frontend.json       React, TypeScript, Redux',
                        '-rw-r--r--  backend.json        Node.js, Express, MongoDB',
                        '-rw-r--r--  iot.json            Raspberry Pi, Computer Vision',
                        '-rw-r--r--  devops.json         Git, Docker, AWS, CI/CD'
                    ]);
                } else {
                    printLines([`ls: cannot access '${path}': No such file or directory`]);
                }
            }
        },

        pwd: {
            description: 'Show current working directory',
            run() {
                printLines(['/home/suhasini/portfolio']);
            }
        },

        date: {
            description: 'Display current date and time',
            run() {
                const now = new Date();
                const options = {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                };
                printLines([now.toLocaleDateString('en-US', options)]);
            }
        },

        uptime: {
            description: 'Show portfolio running time',
            run() {
                const startTime = new Date('2024-01-01T00:00:00');
                const now = new Date();
                const diff = now - startTime;
                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

                printLines([`Portfolio running for: ${days} days, ${hours} hours, ${minutes} minutes`]);
            }
        },

        history: {
            description: 'Show command history',
            run() {
                // Get command history from localStorage or use a default empty array
                const commandHistory = JSON.parse(localStorage.getItem('terminal_history') || '[]');
                if (commandHistory.length === 0) {
                    printLines(['No command history available']);
                } else {
                    const historyLines = commandHistory.map((cmd, index) => `${index + 1}  ${cmd}`);
                    printLines(historyLines);
                }
            }
        },

        theme: {
            description: 'Switch UI theme',
            run(command) {
                const args = command.split(' ').slice(1);
                const theme = args[0];

                if (['dark', 'cyber', 'mono', 'neon', 'sunset', 'ocean'].includes(theme)) {
                    document.body.setAttribute('data-theme', theme);
                    const descriptions = {
                        dark: 'Professional navy & mint',
                        cyber: 'Cyberpunk electric blue & pink',
                        mono: 'GitHub inspired clean design',
                        neon: 'Classic terminal green glow',
                        sunset: 'Warm pink & orange vibes',
                        ocean: 'Deep cyan & purple depths'
                    };
                    printLines([`Theme switched to ${theme} - ${descriptions[theme]}`]);
                } else {
                    printLines([
                        'Available themes:',
                        '  dark - Professional navy & mint (default)',
                        '  cyber - Cyberpunk electric blue & pink',
                        '  mono - GitHub inspired clean design',
                        '  neon - Classic terminal green glow',
                        '  sunset - Warm pink & orange vibes',
                        '  ocean - Deep cyan & purple depths',
                        '',
                        'Usage: theme <name>'
                    ]);
                }
            }
        },

        konami: {
            description: 'Secret unlock',
            run() {
                printLines([
                    'root access granted (konami)',
                    'Secret theme unlocked. Try theme cyber.',
                    '🎉 You found the secret! 🎉'
                ]);
            }
        }
    };

    // Konami Code Easter Egg
    let konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiBuffer = [];

    document.addEventListener('keydown', (e) => {
        konamiBuffer.push(e.key);
        if (konamiBuffer.length > 10) konamiBuffer.shift();

        if (konamiSequence.every((key, index) => konamiBuffer[index] === key)) {
            printLines(['🎉 Konami Code Activated! 🎉', 'root access granted']);
            konamiBuffer = [];
        }
    });

    function printLines(lines) {
        lines.forEach(line => {
            const p = document.createElement('p');
            p.textContent = line;
            log.appendChild(p);
        });
        log.scrollTop = log.scrollHeight;
    }
    function bootSequence() {
        booted = true;
        const messages = [
            'Booting Terminal OS…',
            'Loading modules…',
            'Initializing interface…',
            'Welcome, Suhasini!'
        ];
        let i = 0;
        function next() {
            if (i < messages.length) {
                printLines([messages[i++]]);
                setTimeout(next, 700);
            }
        }
        next();
    }
    function handleCommand(command) {
        const cmd = command.trim();
        const [verb, ...args] = cmd.split(' ');
        const commandKey = verb.toLowerCase();

        if (commandKey in commands) {
            commands[commandKey].run(cmd);
        } else {
            printLines([`Unknown command: ${commandKey}`]);
        }
    }
    // Simple Show/Hide Navigation
    const openTerminalPageBtn = document.getElementById('open-terminal-page');
    const terminalPage = document.getElementById('terminal-page');
    const backToPortfolioBtn = document.getElementById('back-to-portfolio');
    const mainContent = document.getElementById('main-content');


    function showPortfolio() {
        console.log('Showing portfolio');
        terminalPage.style.display = "none"
        mainContent.style.display = 'block';
        document.title = 'Suhasini Singyan Portfolio';
        
        // Clean up neo terminal input to prevent focus issues
        const neoInputEl = document.querySelector('input[style*="left: -9999px"]');
        if (neoInputEl) {
            neoInputEl.remove();
        }
        
        // Always scroll to top when showing portfolio
        window.scrollTo(0, 0);
    }

    function showTerminal() {
        console.log('Showing terminal');
        mainContent.style.display = 'none';
        terminalPage.style.display = "block"

        document.title = 'Suhasini\'s Terminal - Portfolio';
        // Initialize terminal after a short delay
        setTimeout(() => {
            initNeoTerminal();
        }, 100);
    }

    // Handle navigation - Open Terminal
    if (openTerminalPageBtn) {
        openTerminalPageBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Open terminal clicked');
            showTerminal();
        });
    }

    // Handle navigation - Back to Portfolio
    if (backToPortfolioBtn) {
        backToPortfolioBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Back to portfolio clicked');
            showPortfolio();
        });
    }

    // Initialize - show portfolio first
    showPortfolio();

    // Typing animation for contact section
    function initTypingAnimation() {
        const typingElement = document.querySelector('.typing-text');
        if (!typingElement) return;

        const messages = [
            'Usually online 9 AM - 6 PM IST',
            'Quick to respond!',
            'Available for freelance',
            'Open to collaborations',
            'Let\'s build something amazing!'
        ];

        let messageIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentMessage = messages[messageIndex];

            if (isDeleting) {
                typingElement.textContent = currentMessage.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentMessage.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentMessage.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                messageIndex = (messageIndex + 1) % messages.length;
                typeSpeed = 500; // Pause before next message
            }

            setTimeout(type, typeSpeed);
        }

        type();
    }

    // Start typing animation when page loads
    initTypingAnimation();

    openBtn && openBtn.addEventListener('click', () => {
        terminalOverlay.classList.remove('hidden');
        input.focus();
        if (!booted) {
            bootSequence();
        }
    });
    closeBtn.addEventListener('click', () => {
        terminalOverlay.classList.add('hidden');
    });
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const value = input.value;
            printLines(['> ' + value]);
            
            // Save command to history
            if (value.trim()) {
                const history = JSON.parse(localStorage.getItem('terminal_history') || '[]');
                history.push(value.trim());
                // Keep only last 50 commands
                if (history.length > 50) {
                    history.shift();
                }
                localStorage.setItem('terminal_history', JSON.stringify(history));
            }
            
            handleCommand(value);
            input.value = '';
        }
    });
    // Removed chip click handlers and showDetailedInfo function as they were causing unwanted scrolling behavior
    
    // Prevent H2 clicking from causing unwanted scroll behavior after terminal navigation
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'H2' || e.target.tagName === 'H3' || e.target.tagName === 'H1') {
            e.preventDefault();
            e.stopPropagation();
            console.log('Prevented heading click scroll behavior');
        }
        
        // Prevent any potential unwanted navigation or scrolling
        if (e.target.tagName === 'A' && e.target.getAttribute('href') === '#') {
            e.preventDefault();
            console.log('Prevented # anchor navigation');
        }
    }, true);

    // Interactive Effects Functions
    function createSparkle(x, y) {
        const sparkles = document.getElementById('sparkles');
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.textContent = '✨';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkles.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 3000);
    }

    function animateCreatures() {
        const creatures = document.querySelectorAll('.creature');
        creatures.forEach((creature, index) => {
            // Hover effects
            creature.addEventListener('mouseenter', () => {
                createSparkle(
                    creature.offsetLeft + creature.offsetWidth / 2,
                    creature.offsetTop + creature.offsetHeight / 2
                );
            });

            // Click effects
            creature.addEventListener('click', () => {
                const messages = [
                    '🐱 Meow! Keep coding!',
                    '🤖 Beep boop! Great job!',
                    '👻 Boo! You found me!',
                    '🚀 To the moon!'
                ];

                // Add bounce animation
                creature.classList.add('clicked');
                setTimeout(() => creature.classList.remove('clicked'), 600);

                // Create temporary message
                const message = document.createElement('div');
                message.textContent = messages[index] || '✨ Hello!';
                message.style.cssText = `
                    position: fixed;
                    left: ${creature.offsetLeft}px;
                    top: ${creature.offsetTop - 40}px;
                    color: var(--green);
                    font-family: 'SF Mono', monospace;
                    font-size: 14px;
                    pointer-events: none;
                    z-index: 1003;
                    animation: fadeInUp 2s ease-out forwards;
                    text-shadow: 0 0 8px var(--green);
                    font-weight: bold;
                `;
                document.body.appendChild(message);

                // Multiple sparkles
                for (let i = 0; i < 5; i++) {
                    setTimeout(() => {
                        createSparkle(
                            creature.offsetLeft + Math.random() * 60,
                            creature.offsetTop + Math.random() * 60
                        );
                    }, i * 100);
                }

                // Remove message after animation
                setTimeout(() => message.remove(), 2000);
            });
        });
    }

    function updateSystemStats() {
        const cpuUsage = document.getElementById('cpu-usage');
        const memUsage = document.getElementById('mem-usage');

        setInterval(() => {
            const cpu = Math.floor(Math.random() * 40) + 20;
            const mem = Math.floor(Math.random() * 30) + 50;
            cpuUsage.textContent = cpu + '%';
            memUsage.textContent = mem + '%';
        }, 2000);
    }

    // Neo Terminal Implementation
    function initNeoTerminal() {
        console.log('Initializing neo terminal');
        const neoTerminal = document.getElementById('neo-terminal');
        if (!neoTerminal) {
            console.error('Neo terminal element not found');
            return;
        }

        // Clear any existing content
        neoTerminal.innerHTML = '';

        // Start interactive features
        animateCreatures();
        updateSystemStats();

        // Terminal state
        let neoHistory = JSON.parse(localStorage.getItem('neo_history') || '[]');
        let neoHIndex = neoHistory.length;
        let neoInputEl = null;

        const neoPrint = (html) => {
            const div = document.createElement('div');
            div.style.marginBottom = '0.5rem';
            div.innerHTML = html;
            neoTerminal.appendChild(div);
            neoTerminal.scrollTop = neoTerminal.scrollHeight;
        };

        const neoEscapeHtml = (s) => s.replace(/[&<>"']/g, m => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[m]));

        function neoPromptLine() {
            // Remove existing prompt
            const existingPrompts = neoTerminal.querySelectorAll('.neo-prompt-line');
            existingPrompts.forEach(prompt => prompt.remove());

            const wrap = document.createElement('div');
            wrap.className = 'neo-prompt-line';
            wrap.innerHTML = `<span style="color: var(--green);">suhasini@portfolio</span>:<span style="color: var(--slate);">~</span>$ <span id="neo-cursor-target"></span><span style="display: inline-block; width: 10px; height: 1.2em; background: var(--green); margin-left: 0.2rem; animation: blink 1s steps(1,end) infinite;"></span>`;
            neoTerminal.appendChild(wrap);

            // Create invisible input
            if (neoInputEl) neoInputEl.remove();
            neoInputEl = document.createElement('input');
            neoInputEl.style.position = 'absolute';
            neoInputEl.style.opacity = '0';
            neoInputEl.style.pointerEvents = 'none';
            neoInputEl.style.left = '-9999px';
            document.body.appendChild(neoInputEl);
            neoInputEl.focus();

            const cursorTarget = wrap.querySelector('#neo-cursor-target');
            let buffer = '';

            function render() { cursorTarget.textContent = buffer; }

            neoInputEl.onkeydown = (e) => {
                if (e.key === 'Enter') {
                    neoPrint(`<span style="color: var(--green);">suhasini@portfolio</span>:<span style="color: var(--slate);">~</span>$ ${neoEscapeHtml(buffer)}`);
                    const cmd = buffer.trim();
                    if (cmd) {
                        neoHistory.push(cmd);
                        localStorage.setItem('neo_history', JSON.stringify(neoHistory));
                    }
                    neoHIndex = neoHistory.length;
                    neoHandleCommand(cmd);
                    buffer = '';
                    render();
                } else if (e.key === 'Backspace') {
                    buffer = buffer.slice(0, -1);
                    render();
                } else if (e.key === 'ArrowUp') {
                    neoHIndex = Math.max(0, neoHIndex - 1);
                    buffer = neoHistory[neoHIndex] || '';
                    render();
                    e.preventDefault();
                } else if (e.key === 'ArrowDown') {
                    neoHIndex = Math.min(neoHistory.length, neoHIndex + 1);
                    buffer = neoHistory[neoHIndex] || '';
                    render();
                    e.preventDefault();
                } else if (e.key.length === 1) {
                    buffer += e.key;
                    render();
                }
            };

            neoInputEl.onblur = () => {
                setTimeout(() => neoInputEl.focus(), 0);
            };
        }

        function neoHandleCommand(cmd) {
            if (!cmd) {
                neoPromptLine();
                return;
            }

            const [verb, ...args] = cmd.split(/\s+/);

            switch (verb) {
                case 'help':
                    neoPrint(`<div style="color: var(--lightest-slate); margin: 1rem 0;">
                        Available commands:<br>
                        <b>whoami</b>, <b>about</b>, <b>skills</b>, <b>projects</b>, <b>view &lt;slug&gt;</b>, <b>experience</b><br>
                        <b>ls &lt;directory&gt;</b><br>
                        <b>pwd</b>, <b>date</b>, <b>uptime</b><br>
                        <b>contact</b><br>
                        <b>theme &lt;name&gt;</b>, <b>themes</b> - 6 beautiful themes: dark, cyber, mono, neon, sunset, ocean<br>
                        <b>history</b>, <b>clear</b><br>
                        Easter eggs: <b>dog</b>, <b>atavi</b>, <b>konami</b>
                    </div>`);
                    break;
                case 'clear':
                    neoTerminal.innerHTML = '';
                    break;
                case 'whoami':
                    neoPrint(`<div style="border: 1px solid var(--lightest-navy); border-radius: 8px; margin: 1rem 0; overflow: hidden;">
                        <div style="padding: 0.6rem 0.9rem; background: rgba(255,255,255,0.04); color: var(--lightest-slate);"><b>Who Am I</b><span style="float: right; color: var(--slate);">identity</span></div>
                        <div style="padding: 0.9rem; color: var(--slate);">
                            <b>Senior Software Engineer at Leena.ai</b><br>
                            React.js & Node.js Expert<br>
                            Specialized in scalable authentication systems & cross-platform interfaces<br>
                            4+ years building impactful solutions from IoT to enterprise applications
                        </div>
                    </div>`);
                    break;
                case 'about':
                    neoPrint(`<div style="color: var(--slate); margin: 1rem 0;">
                        Senior Software Engineer — Frontend & Systems.<br>
                        Fast, reliable, and product-focused. React/TS specialist with hardware/IoT depth.
                    </div>`);
                    break;
                case 'dog':
                    neoPrint(`<pre style="color: var(--green); margin: 1rem 0;">
 /^-----^\\
 V  o o  V   Leo says hi! 🐕
  |  Y  |    stay curious.
   \\ Q /
   / - \\
   |    \\
   |     \\     </pre>`);
                    break;
                case 'atavi':
                    neoPrint(`<pre style="color: var(--green); margin: 1rem 0;">
     .-========-.
    /  ______   \\   ATAVI — custom perfume mini 🌸
   |  /      \\  |   artisanal bottles & packaging
   | |  () () | |   by Suhasini
   |  \\  __  /  |
    \\  '----'  /
     '-.____.-'</pre>`);
                    break;
                case 'konami':
                    neoPrint(`<div style="border: 1px solid var(--lightest-navy); border-radius: 8px; margin: 1rem 0; overflow: hidden;">
                        <div style="padding: 0.6rem 0.9rem; background: rgba(255,255,255,0.04); color: var(--lightest-slate);"><b>root access granted</b><span style="float: right; color: var(--slate);">konami</span></div>
                        <div style="padding: 0.9rem; color: var(--slate);">
                            Secret theme unlocked. Try <b>theme cyber</b>. 🎉
                        </div>
                    </div>`);
                    break;
                case 'skills':
                    neoPrint(`<div style="border: 1px solid var(--lightest-navy); border-radius: 8px; margin: 1rem 0; overflow: hidden;">
                        <div style="padding: 0.6rem 0.9rem; background: rgba(255,255,255,0.04); color: var(--lightest-slate);"><b>Skills</b><span style="float: right; color: var(--slate);">proficiency</span></div>
                        <div style="padding: 0.9rem; color: var(--slate);">
                            <b>Languages:</b> JavaScript (ES6+), TypeScript, HTML5, CSS3, Python<br>
                            <b>Frontend:</b> React.js, Next.js, Redux, Material-UI, Styled-components<br>
                            <b>Backend:</b> Node.js, Express.js, Flask, MongoDB, RESTful APIs, WebSockets<br>
                            <b>Tools:</b> Git, GitHub, VS Code, Docker, Postman, Figma<br>
                            <b>IoT/Hardware:</b> Raspberry Pi, Modbus RTU, Computer Vision, OpenCV
                        </div>
                    </div>`);
                    break;
                case 'projects':
                    neoPrint(`<div style="color: var(--slate); margin: 1rem 0;">
                        <b>Featured Projects:</b><br><br>
                        1. <b style="color: var(--green);">Face It!</b> – Facial recognition attendance system<br>
                           &nbsp;&nbsp;&nbsp;React, TypeScript, Face-API.js, 99% accuracy<br><br>
                        2. <b style="color: var(--green);">Industrial Dashboard</b> – PLC/VFD control interface<br>
                           &nbsp;&nbsp;&nbsp;Flask, Modbus RTU, Real-time monitoring<br><br>
                        3. <b style="color: var(--green);">@leena/web-app</b> – Enterprise React application<br>
                           &nbsp;&nbsp;&nbsp;React 18, TypeScript, Redux Toolkit, Socket.IO<br><br>
                        4. <b style="color: var(--green);">Raspberry Pi Attendance</b> – CPU-optimized OpenCV system<br>
                           &nbsp;&nbsp;&nbsp;Python, OpenCV, YuNet Detector, Edge computing<br><br>
                        <span style="color: var(--secondary);">Use</span> <b>view &lt;project-name&gt;</b> <span style="color: var(--secondary);">for details</span>
                    </div>`);
                    break;
                case 'experience':
                    neoPrint(`<div style="border: 1px solid var(--lightest-navy); border-radius: 8px; margin: 1rem 0; overflow: hidden;">
                        <div style="padding: 0.6rem 0.9rem; background: rgba(255,255,255,0.04); color: var(--lightest-slate);"><b>Experience</b><span style="float: right; color: var(--slate);">highlights</span></div>
                        <div style="padding: 0.9rem; color: var(--slate);">
                            <b style="color: var(--green);">Sr. Software Engineer, Leena.ai</b> <span style="color: var(--secondary);">(Aug 2021–Present)</span><br>
                            • Built token-based auth with rotation & reuse detection<br>
                            • Designed cross-platform chat interface<br>
                            • Refactored dashboards for 40% performance improvement<br><br>
                            <b style="color: var(--green);">Founding Engineer, Frontrow</b> <span style="color: var(--secondary);">(Sep 2020–Aug 2021)</span><br>
                            • Delivered scalable web & mobile apps with secure video access<br>
                            • Designed video-first UI and payment flows<br><br>
                            <b style="color: var(--green);">Software Engineer, HashedIn by Deloitte</b> <span style="color: var(--secondary);">(Aug 2019–Aug 2020)</span><br>
                            • Developed e-commerce features for Cultfit platform<br>
                            • Introduced TypeScript for improved maintainability
                        </div>
                    </div>`);
                    break;
                case 'ls':
                    const lsArgs = args.join(' ');
                    if (!lsArgs || lsArgs === 'projects' || lsArgs === 'projects/') {
                        neoPrint(`<div style="color: var(--slate); margin: 1rem 0; font-family: monospace;">
                            <b style="color: var(--green);">Projects Directory:</b><br>
                            drwxr-xr-x  <b>face-it/</b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Facial Recognition System<br>
                            drwxr-xr-x  <b>industrial-dashboard/</b>&nbsp;Industrial Dashboard<br>
                            drwxr-xr-x  <b>react-components/</b>&nbsp;&nbsp;&nbsp;&nbsp;React UI Library<br>
                            drwxr-xr-x  <b>auth-system/</b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Authentication System<br>
                            drwxr-xr-x  <b>rpi-attendance/</b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Raspberry Pi System
                        </div>`);
                    } else if (lsArgs === 'skills' || lsArgs === 'skills/') {
                        neoPrint(`<div style="color: var(--slate); margin: 1rem 0; font-family: monospace;">
                            <b style="color: var(--green);">Skills Directory:</b><br>
                            -rw-r--r--  <b>frontend.json</b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;React, TypeScript, Redux<br>
                            -rw-r--r--  <b>backend.json</b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Node.js, Express, MongoDB<br>
                            -rw-r--r--  <b>iot.json</b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Raspberry Pi, Computer Vision<br>
                            -rw-r--r--  <b>devops.json</b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Git, Docker, AWS, CI/CD
                        </div>`);
                    } else {
                        neoPrint(`<span style="color: var(--accent);">ls: cannot access '${neoEscapeHtml(lsArgs)}': No such file or directory</span>`);
                    }
                    break;

                case 'pwd':
                    neoPrint(`<span style="color: var(--secondary);">/home/suhasini/portfolio</span>`);
                    break;
                case 'date':
                    const now = new Date();
                    const options = { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit'
                    };
                    neoPrint(`<span style="color: var(--secondary);">${now.toLocaleDateString('en-US', options)}</span>`);
                    break;
                case 'uptime':
                    const startTime = new Date('2024-01-01T00:00:00');
                    const nowTime = new Date();
                    const diff = nowTime - startTime;
                    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                    neoPrint(`<span style="color: var(--secondary);">Portfolio running for: ${days} days, ${hours} hours, ${minutes} minutes</span>`);
                    break;
                case 'history':
                    const neoCommandHistory = JSON.parse(localStorage.getItem('neo_history') || '[]');
                    if (neoCommandHistory.length === 0) {
                        neoPrint(`<span style="color: var(--slate);">No command history available</span>`);
                    } else {
                        const historyOutput = neoCommandHistory.map((cmd, index) => 
                            `<span style="color: var(--secondary);">${index + 1}</span>  <span style="color: var(--slate);">${neoEscapeHtml(cmd)}</span>`
                        ).join('<br>');
                        neoPrint(`<div style="margin: 1rem 0;">${historyOutput}</div>`);
                    }
                    break;
                case 'theme':
                    const themeArg = args[0];
                    if (['dark', 'cyber', 'mono', 'neon', 'sunset', 'ocean'].includes(themeArg)) {
                        document.body.setAttribute('data-theme', themeArg);
                        const themeDescriptions = {
                            dark: 'Brittany Chiang inspired - professional navy & mint',
                            cyber: 'Cyberpunk vibes - electric blue & hot pink',
                            mono: 'GitHub inspired - clean blue & red accents',
                            neon: 'Terminal green - classic hacker aesthetic',
                            sunset: 'Warm vibes - pink & orange gradients',
                            ocean: 'Deep sea - cyan & purple depths'
                        };
                        neoPrint(`<div style="color: var(--green); margin: 1rem 0;">
                            ✨ Theme switched to <b>${themeArg}</b><br>
                            <span style="color: var(--secondary); font-size: 14px; font-style: italic;">${themeDescriptions[themeArg]}</span>
                        </div>`);
                    } else {
                        neoPrint(`<div style="color: var(--accent); margin: 1rem 0;">
                            <b>Available themes:</b><br>
                            <span style="color: var(--slate);">• <b>dark</b> - Professional navy & mint (default)</span><br>
                            <span style="color: var(--slate);">• <b>cyber</b> - Cyberpunk electric blue & pink</span><br>
                            <span style="color: var(--slate);">• <b>mono</b> - GitHub inspired clean design</span><br>
                            <span style="color: var(--slate);">• <b>neon</b> - Classic terminal green glow</span><br>
                            <span style="color: var(--slate);">• <b>sunset</b> - Warm pink & orange vibes</span><br>
                            <span style="color: var(--slate);">• <b>ocean</b> - Deep cyan & purple depths</span><br><br>
                            <span style="color: var(--secondary);">Usage:</span> <b>theme &lt;name&gt;</b>
                        </div>`);
                    }
                    break;

                case 'themes':
                    neoPrint(`<div style="margin: 1rem 0;">
                        <b style="color: var(--green);">🎨 Available Themes:</b><br><br>
                        
                        <div style="margin: 0.5rem 0; padding: 0.5rem; border-left: 3px solid #64ffda; background: rgba(100,255,218,0.1);">
                            <b style="color: #64ffda;">dark</b> <span style="color: var(--slate);">(default)</span><br>
                            <span style="color: var(--secondary); font-size: 13px;">Professional navy & mint - Inspired by Brittany Chiang</span>
                        </div>
                        
                        <div style="margin: 0.5rem 0; padding: 0.5rem; border-left: 3px solid #00d4ff; background: rgba(0,212,255,0.1);">
                            <b style="color: #00d4ff;">cyber</b><br>
                            <span style="color: var(--secondary); font-size: 13px;">Cyberpunk vibes - Electric blue & hot pink</span>
                        </div>
                        
                        <div style="margin: 0.5rem 0; padding: 0.5rem; border-left: 3px solid #58a6ff; background: rgba(88,166,255,0.1);">
                            <b style="color: #58a6ff;">mono</b><br>
                            <span style="color: var(--secondary); font-size: 13px;">GitHub inspired - Clean blue & red accents</span>
                        </div>
                        
                        <div style="margin: 0.5rem 0; padding: 0.5rem; border-left: 3px solid #39ff14; background: rgba(57,255,20,0.1);">
                            <b style="color: #39ff14;">neon</b><br>
                            <span style="color: var(--secondary); font-size: 13px;">Terminal green - Classic hacker aesthetic</span>
                        </div>
                        
                        <div style="margin: 0.5rem 0; padding: 0.5rem; border-left: 3px solid #ff6b9d; background: rgba(255,107,157,0.1);">
                            <b style="color: #ff6b9d;">sunset</b><br>
                            <span style="color: var(--secondary); font-size: 13px;">Warm vibes - Pink & orange gradients</span>
                        </div>
                        
                        <div style="margin: 0.5rem 0; padding: 0.5rem; border-left: 3px solid #06b6d4; background: rgba(6,182,212,0.1);">
                            <b style="color: #06b6d4;">ocean</b><br>
                            <span style="color: var(--secondary); font-size: 13px;">Deep sea - Cyan & purple depths</span>
                        </div>
                        
                        <br><span style="color: var(--secondary);">💡 Use:</span> <b>theme &lt;name&gt;</b> to switch
                    </div>`);
                    break;
                case 'contact':
                    neoPrint(`<div style="color: var(--slate); margin: 1rem 0;">
                        📧 Email: <a href="mailto:ssumisingyan@gmail.com" style="color: var(--green);">ssumisingyan@gmail.com</a><br>
                        🔗 LinkedIn: <a href="https://www.linkedin.com/in/suhasinisingyan" target="_blank" style="color: var(--green);">linkedin.com/in/suhasinisingyan</a><br>
                        💻 GitHub: <a href="https://github.com/suhasini23" target="_blank" style="color: var(--green);">github.com/suhasini23</a>
                    </div>`);
                    break;
                default:
                    neoPrint(`<span style="color: var(--accent);">command not found: ${neoEscapeHtml(verb)}</span>`);
            }

            neoPromptLine();
        }

        // Initialize with welcome message
        neoPrint('<div style="color: var(--green); margin-bottom: 1rem;">🚀 Welcome to Suhasini\'s Interactive Terminal OS!</div>');
        neoPrint('<div style="color: var(--slate); margin-bottom: 1rem;">Type <b>help</b> for available commands. Try some easter eggs! 🎉</div>');
        neoPrint('<div style="color: var(--secondary); margin-bottom: 1rem;">💡 Tip: Hover over the floating creatures for surprises!</div>');
        neoPromptLine();

        // Click to focus
        neoTerminal.addEventListener('click', (e) => {
            if (neoInputEl) neoInputEl.focus();
        });
    }
})();

// Pause contact orbit animations on hover
document.addEventListener('DOMContentLoaded', function() {
    const contactItems = document.querySelectorAll('.contact-item');
    
    contactItems.forEach(item => {
        const bubble = item.querySelector('.contact-bubble');
        
        if (bubble) {
            bubble.addEventListener('mouseenter', function() {
                // Pause the orbital animation
                item.style.animationPlayState = 'paused';
            });
            
            bubble.addEventListener('mouseleave', function() {
                // Resume the orbital animation
                item.style.animationPlayState = 'running';
            });
        }
    });
});
