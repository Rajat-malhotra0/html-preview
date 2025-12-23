document.addEventListener("DOMContentLoaded", () => {
    const htmlInput = document.getElementById("html-input");
    const previewFrame = document.getElementById("preview-frame");
    const themeToggle = document.getElementById("theme-toggle");
    const newTabBtn = document.getElementById("new-tab-btn");
    const htmlElement = document.documentElement;
    const themeIcon = themeToggle.querySelector("i");

    // Default content
    const defaultContent = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BERT: A Study in Language Understanding</title>
    <script src="https://cdn.tailwindcss.com"><\/script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        serif: ['Merriweather', 'serif'],
                        sans: ['Inter', 'sans-serif'],
                    },
                    colors: {
                        'ink-900': '#1a202c',
                        'ink-700': '#2d3748',
                        'paper': '#fdfbf7', // Warm paper-like off-white
                        'highlight': '#fefcbf', // Marker yellow
                        'accent': '#2b6cb0', // Academic blue
                    }
                }
            }
        }
    <\/script>
    <style>
        body {
            background-color: #fdfbf7;
            color: #1a202c;
            line-height: 1.8;
        }
        h1, h2, h3, h4 {
            font-family: 'Merriweather', serif;
            letter-spacing: -0.025em;
        }
        p {
            font-family: 'Merriweather', serif; /* Serif for body text for reading experience */
            font-weight: 300;
            font-size: 1.125rem;
        }
        .ui-text {
            font-family: 'Inter', sans-serif;
        }
        .reading-width {
            max-width: 65ch;
            margin-left: auto;
            margin-right: auto;
        }
        .drop-cap::first-letter {
            font-size: 3.5rem;
            font-weight: 700;
            float: left;
            line-height: 0.8;
            margin-right: 0.5rem;
            color: #2b6cb0;
        }
        .marker-highlight {
            background: linear-gradient(120deg, #fefcbf 0%, #fefcbf 100%);
            background-repeat: no-repeat;
            background-size: 100% 40%;
            background-position: 0 88%;
            display: inline;
        }
        .tab-btn.active {
            border-bottom: 2px solid #2b6cb0;
            color: #2b6cb0;
        }
        .masked-token {
            background-color: #1a202c;
            color: #fdfbf7;
            padding: 0.1em 0.4em;
            border-radius: 0.25em;
            font-family: 'Inter', sans-serif;
            font-size: 0.9em;
        }
        .interactive-section {
            font-family: 'Inter', sans-serif;
        }
        /* Custom scrollbar for code blocks */
        .code-block::-webkit-scrollbar {
            height: 8px;
        }
        .code-block::-webkit-scrollbar-thumb {
            background-color: #4a5568;
            border-radius: 4px;
        }
    </style>
</head>
<body class="antialiased">

    <!-- Minimalist Nav -->
    <nav class="fixed w-full bg-paper/90 backdrop-blur-sm z-50 border-b border-gray-200 ui-text">
        <div class="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
            <span class="font-bold text-lg tracking-tight text-ink-900">BERT<span class="text-accent">.guide</span></span>
            <div class="space-x-6 text-sm font-medium text-gray-500 hidden md:block">
                <a href="#prologue" class="hover:text-accent transition">Prologue</a>
                <a href="#mechanics" class="hover:text-accent transition">Mechanics</a>
                <a href="#evidence" class="hover:text-accent transition">Evidence</a>
                <a href="#practice" class="hover:text-accent transition">Practice</a>
            </div>
        </div>
    </nav>

    <main class="pt-32 pb-24 px-6">
        
        <!-- Header Section -->
        <header class="reading-width mb-20 text-center">
            <div class="inline-block px-3 py-1 mb-6 text-xs font-semibold tracking-wider text-accent uppercase bg-blue-50 rounded-full ui-text">
                Natural Language Processing
            </div>
            <h1 class="text-5xl md:text-6xl font-bold text-ink-900 mb-8 leading-tight">
                A Revolution in <br/> <i class="text-accent">Understanding.</i>
            </h1>
            <p class="text-xl text-ink-700 italic">
                How Bidirectional Encoder Representations from Transformers changed the way machines read.
            </p>
        </header>

        <!-- Prologue -->
        <section id="prologue" class="reading-width mb-24">
            <p class="drop-cap mb-6">
                Language is inherently complex. Context flows not just forward, but backward. To understand a word, one must look at its neighbors on all sides. Before 2018, language models read text linearly—like a human reading a book for the first time, left to right. They missed the forest for the trees.
            </p>
            <p class="mb-6">
                Then came <span class="marker-highlight font-semibold">BERT</span>. Developed by researchers at Google, it introduced a simple yet profound idea: what if a model could read the entire sentence at once? By processing context bidirectionally, BERT achieved a depth of understanding previously thought impossible, shattering records across the entire field of NLP.
            </p>
        </section>

        <hr class="max-w-xs mx-auto border-gray-300 mb-24" />

        <!-- Mechanics (Tabs) -->
        <section id="mechanics" class="max-w-4xl mx-auto mb-24">
            <div class="text-center mb-12">
                <h2 class="text-3xl font-bold mb-4">The Mechanics of Insight</h2>
                <p class="ui-text text-gray-600">Dissecting the architecture of the Transformer.</p>
            </div>

            <div class="bg-white border border-gray-200 rounded-lg shadow-sm ui-text overflow-hidden">
                <div class="flex border-b border-gray-100 bg-gray-50/50">
                    <button class="tab-btn px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-800 active" data-tab="bidirectionality">Bidirectionality</button>
                    <button class="tab-btn px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-800" data-tab="pre-training">The Training</button>
                    <button class="tab-btn px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-800" data-tab="attention">Self-Attention</button>
                </div>
                
                <div id="tab-content" class="p-8 md:p-12 min-h-[400px]">
                    <!-- Bidirectionality Content -->
                    <div id="bidirectionality-content" class="tab-panel animate-fade-in">
                        <div class="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h3 class="text-2xl font-bold mb-4 font-serif">Seeing the Whole Picture</h3>
                                <p class="text-base text-gray-600 mb-6 font-serif">
                                    Traditional models (like GPT) are unidirectional; they predict the next word based only on previous words. BERT is different. It uses a "Masked Language Model" objective, allowing it to see both sides of a "masked" word simultaneously.
                                </p>
                                <div class="bg-blue-50 p-4 rounded-md border-l-4 border-accent text-sm font-medium text-blue-900">
                                    "Polysemy resolution is BERT's superpower. It knows 'bank' means 'river bank' vs 'financial bank' based on the <em>entire</em> sentence."
                                </div>
                            </div>
                            <div class="bg-gray-100 p-6 rounded-xl text-center">
                                <div class="space-y-4 font-mono text-sm">
                                    <div class="bg-white p-3 rounded shadow-sm opacity-50">
                                        OpenAI GPT<br/><span class="text-xs text-gray-500">Left-to-Right</span> -->
                                    </div>
                                    <div class="bg-white p-3 rounded shadow-sm border-2 border-accent relative">
                                        <div class="absolute -left-2 top-1/2 -translate-y-1/2 bg-accent text-white px-2 py-0.5 rounded text-xs">&larr;</div>
                                        <div class="absolute -right-2 top-1/2 -translate-y-1/2 bg-accent text-white px-2 py-0.5 rounded text-xs">&rarr;</div>
                                        <strong>BERT</strong><br/><span class="text-xs text-accent">Bidirectional</span>
                                    </div>
                                    <div class="bg-white p-3 rounded shadow-sm opacity-50">
                                        ELMo<br/><span class="text-xs text-gray-500">Hybrid (L-to-R + R-to-L)</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Pre-training Content -->
                    <div id="pre-training-content" class="tab-panel hidden animate-fade-in">
                        <h3 class="text-2xl font-bold mb-6 font-serif">The Cloze Test</h3>
                        <p class="text-base text-gray-600 mb-8 font-serif leading-relaxed">
                            BERT learns by essentially solving fill-in-the-blank puzzles on a massive scale (Wikipedia + BookCorpus). It uses two specific strategies:
                        </p>
                        <div class="grid md:grid-cols-2 gap-6">
                            <div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
                                <div class="text-accent font-bold mb-2">Task 01</div>
                                <h4 class="text-lg font-bold mb-2">Masked LM</h4>
                                <p class="text-sm text-gray-600 mb-4">Randomly masks 15% of tokens. BERT must predict the original vocabulary id of the masked word based only on its context.</p>
                                <div class="bg-gray-900 text-white p-3 rounded font-mono text-xs">
                                    The man went to the <span class="bg-yellow-500 text-black px-1">[MASK]</span> to buy milk.
                                </div>
                            </div>
                            <div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
                                <div class="text-accent font-bold mb-2">Task 02</div>
                                <h4 class="text-lg font-bold mb-2">Next Sentence Prediction</h4>
                                <p class="text-sm text-gray-600 mb-4">Given pairs of sentences (A and B), BERT predicts if B naturally follows A. This teaches relationship understanding.</p>
                                <div class="bg-gray-900 text-white p-3 rounded font-mono text-xs">
                                   [CLS] Sentence A [SEP] Sentence B
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Attention Content -->
                    <div id="attention-content" class="tab-panel hidden animate-fade-in">
                        <div class="flex flex-col md:flex-row gap-8">
                            <div class="flex-1">
                                <h3 class="text-2xl font-bold mb-4 font-serif">Attention is All You Need</h3>
                                <p class="text-base text-gray-600 mb-4 font-serif">
                                    At the heart of BERT lies the <strong>Transformer encoder</strong>. The key innovation is "Self-Attention," a mechanism that allows the model to weigh the importance of different words in the input phrase relative to one another.
                                </p>
                                <p class="text-base text-gray-600 font-serif">
                                    It calculates an attention score for every word against every other word, creating a dense map of linguistic relationships.
                                </p>
                            </div>
                            <div class="flex-1 bg-gray-50 rounded-lg flex items-center justify-center p-8">
                                <!-- CSS-only Visualization of Attention -->
                                <div class="w-full space-y-2">
                                    <div class="flex justify-between text-sm font-mono font-bold text-gray-400 uppercase tracking-widest mb-2">
                                        <span>Source</span>
                                        <span>Attention</span>
                                        <span>Target</span>
                                    </div>
                                    <div class="flex justify-between items-center group">
                                        <span class="w-16 font-serif">The</span>
                                        <div class="flex-1 h-1 bg-gray-200 mx-4 rounded relative overflow-hidden">
                                            <div class="absolute top-0 left-0 h-full bg-accent w-[10%]"></div>
                                        </div>
                                        <span class="w-16 text-right font-serif opacity-50">animal</span>
                                    </div>
                                    <div class="flex justify-between items-center group">
                                        <span class="w-16 font-serif font-bold text-accent">animal</span>
                                        <div class="flex-1 h-1 bg-gray-200 mx-4 rounded relative overflow-hidden">
                                            <div class="absolute top-0 left-0 h-full bg-accent w-[90%]"></div>
                                        </div>
                                        <span class="w-16 text-right font-serif font-bold text-ink-900">it</span>
                                    </div>
                                    <div class="flex justify-between items-center group">
                                        <span class="w-16 font-serif">didn't</span>
                                        <div class="flex-1 h-1 bg-gray-200 mx-4 rounded relative overflow-hidden">
                                            <div class="absolute top-0 left-0 h-full bg-accent w-[20%]"></div>
                                        </div>
                                        <span class="w-16 text-right font-serif opacity-50">sleep</span>
                                    </div>
                                    <p class="text-xs text-center text-gray-400 mt-2">"It" attends strongly to "animal".</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Chart Section -->
        <section id="evidence" class="reading-width mb-24">
            <h2 class="text-3xl font-bold mb-8">The Empirical Evidence</h2>
            <p class="mb-8">
                The release of BERT was a watershed moment. It didn't just improve upon state-of-the-art; it surpassed human-level performance on specific benchmarks like SQuAD (Stanford Question Answering Dataset).
            </p>
            
            <figure class="my-10">
                <div class="relative h-[300px] w-full">
                    <canvas id="performanceChart"></canvas>
                </div>
                <figcaption class="text-center text-sm text-gray-500 mt-4 ui-text">
                    GLUE Score Improvement (Dev Set). BERT-Large represents a huge leap over previous SOTA.
                </figcaption>
            </figure>
        </section>

        <!-- Interactive Application Section -->
        <section id="practice" class="max-w-5xl mx-auto bg-ink-900 text-paper p-8 md:p-16 rounded-2xl shadow-2xl interactive-section">
            <div class="grid lg:grid-cols-2 gap-12">
                <div>
                     <div class="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-black bg-highlight rounded-full">
                        INTERACTIVE DEMO
                    </div>
                    <h2 class="text-3xl font-bold text-white mb-6 font-serif">Masked Language Modeling</h2>
                    <p class="text-gray-400 mb-8 leading-relaxed">
                        Experience the core pre-training task yourself. We've simulated a small BERT model running in the browser. Type a sentence, use the token <code class="text-accent bg-gray-800 px-1 rounded">[MASK]</code>, and see what the model predicts.
                    </p>

                    <div class="space-y-4">
                        <div class="relative">
                            <input id="mask-input" type="text" 
                                class="w-full bg-gray-800 border border-gray-700 rounded-lg p-4 pl-4 pr-12 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition font-mono" 
                                value="The quick brown fox jumps over the [MASK] dog.">
                        </div>
                        <button id="mask-predict-btn" class="px-6 py-3 bg-accent hover:bg-blue-600 text-white font-medium rounded-lg transition w-full md:w-auto">
                            Generate Prediction
                        </button>
                    </div>
                </div>

                <div class="relative bg-black rounded-lg p-6 font-mono text-sm border border-gray-800 shadow-inner code-block overflow-hidden">
                    <div class="flex justify-between text-gray-500 mb-4 text-xs uppercase tracking-widest border-b border-gray-800 pb-2">
                        <span>Terminal Output</span>
                        <span>Python 3.9</span>
                    </div>
                    <div class="space-y-2">
                        <p class="text-green-400">$ python run_bert.py</p>
                        <p class="text-gray-400">Loading weights...</p>
                        <p class="text-gray-400">Tokenizing input...</p>
                        <div id="mask-output" class="hidden">
                            <p class="text-white">> Context: "The quick brown fox jumps over the <span class="text-highlight">[MASK]</span> dog."</p>
                            <p class="text-white mt-2">> Prediction: <span class="text-highlight font-bold" id="prediction-word">lazy</span></p>
                            <p class="text-gray-500 text-xs mt-1">Confidence: 98.4%</p>
                        </div>
                        <div id="loading-spinner" class="hidden">
                           <p class="text-accent animate-pulse">Processing tensors...</p> 
                        </div>
                    </div>
                </div>
            </div>
        </section>

    </main>

    <footer class="bg-white border-t border-gray-200 py-12 ui-text">
        <div class="max-w-4xl mx-auto px-6 text-center text-gray-400 text-sm">
            <p class="font-serif italic text-gray-600 text-lg mb-4">"Language is the dress of thought."</p>
            <p>&copy; 2025 Education Notes. Designed for readability.</p>
        </div>
    </footer>

    <script>
        // Tab Logic
        const tabs = document.querySelectorAll('.tab-btn');
        const panels = document.querySelectorAll('.tab-panel');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active', 'border-b-2', 'border-accent', 'text-accent'));
                tab.classList.add('active');
                
                const target = tab.dataset.tab;
                panels.forEach(panel => {
                    panel.classList.add('hidden');
                    if(panel.id === \`\${target}-content\`) {
                        panel.classList.remove('hidden');
                    }
                });
            });
        });

        // Chart Logic
        const ctx = document.getElementById('performanceChart').getContext('2d');
        Chart.defaults.font.family = 'Inter';
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['ELMo', 'GPT', 'BERT Base', 'BERT Large'],
                datasets: [{
                    label: 'GLUE Score',
                    data: [71.0, 75.1, 79.6, 82.1],
                    backgroundColor: [
                        '#e2e8f0',
                        '#cbd5e0', 
                        '#90cdf4', 
                        '#2b6cb0'
                    ],
                    borderRadius: 4,
                    barPercentage: 0.6,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#1a202c',
                        titleFont: { family: 'Merriweather' },
                        bodyFont: { family: 'Inter' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 60,
                        grid: { color: '#f3f4f6' },
                        ticks: { font: { family: 'Inter' } }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', weight: 500 } }
                    }
                }
            }
        });

        // Demo Logic
        const input = document.getElementById('mask-input');
        const btn = document.getElementById('mask-predict-btn');
        const output = document.getElementById('mask-output');
        const spinner = document.getElementById('loading-spinner');
        const predWord = document.getElementById('prediction-word');

        btn.addEventListener('click', () => {
            output.classList.add('hidden');
            spinner.classList.remove('hidden');

            const text = input.value.toLowerCase();
            let prediction = 'unknown';

            setTimeout(() => {
                if(text.includes('jumps over')) prediction = 'lazy';
                else if(text.includes('capital of france')) prediction = 'paris';
                else if(text.includes('sky is')) prediction = 'blue';
                else if(text.includes('life')) prediction = 'beautiful';
                else prediction = 'magic';

                predWord.textContent = prediction;
                spinner.classList.add('hidden');
                output.classList.remove('hidden');
            }, 800);
        });
    <\/script>
</body>
</html>`;

    // Initialize editor with default content
    htmlInput.value = defaultContent;
    updatePreview();

    // Event Listeners
    htmlInput.addEventListener("input", debounce(updatePreview, 300));
    themeToggle.addEventListener("click", toggleTheme);
    newTabBtn.addEventListener("click", openInNewTab);

    // Functions
    function debounce(func, wait) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    function updatePreview() {
        const content = htmlInput.value;
        const frameDoc =
            previewFrame.contentDocument || previewFrame.contentWindow.document;

        frameDoc.open();
        frameDoc.write(content);
        frameDoc.close();
    }

    function toggleTheme() {
        const currentTheme = htmlElement.getAttribute("data-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";

        htmlElement.setAttribute("data-theme", newTheme);

        // Update icon
        if (newTheme === "dark") {
            themeIcon.classList.remove("fa-moon");
            themeIcon.classList.add("fa-sun");
        } else {
            themeIcon.classList.remove("fa-sun");
            themeIcon.classList.add("fa-moon");
        }
    }

    function openInNewTab() {
        const content = htmlInput.value;
        const newWindow = window.open();
        if (newWindow) {
            newWindow.document.open();
            newWindow.document.write(content);
            newWindow.document.close();
        } else {
            alert(
                "Please allow popups for this website to open the preview in a new tab."
            );
        }
    }
});
