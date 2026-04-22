// Language switching functionality
let currentLanguage = 'en';

function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
    updateLanguage();
    updateDirection();
    updateLangButton();
}

function updateLanguage() {
    const elements = document.querySelectorAll('[data-en][data-ar]');
    
    elements.forEach(element => {
        const text = element.getAttribute(`data-${currentLanguage}`);
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            const placeholder = element.getAttribute(`data-${currentLanguage}-placeholder`);
            if (placeholder) {
                element.placeholder = placeholder;
            }
        } else if (element.tagName === 'OPTION') {
            element.textContent = text;
        } else {
            element.textContent = text;
        }
    });
}

function updateDirection() {
    const html = document.documentElement;
    const body = document.body;
    
    if (currentLanguage === 'ar') {
        html.setAttribute('dir', 'rtl');
        body.setAttribute('dir', 'rtl');
    } else {
        html.setAttribute('dir', 'ltr');
        body.setAttribute('dir', 'ltr');
    }
}

function updateLangButton() {
    const langIcon = document.querySelector('.lang-icon');
    if (langIcon) {
        langIcon.textContent = currentLanguage.toUpperCase();
    }
    
    // Save language preference
    localStorage.setItem('preferredLanguage', currentLanguage);
}

// Load saved language preference
function loadLanguagePreference() {
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ar')) {
        currentLanguage = savedLanguage;
        updateLanguage();
        updateDirection();
        updateLangButton();
    }
}

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Load language preference on page load
    loadLanguagePreference();

    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offset = 80; // Fixed header height
                const targetPosition = targetSection.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
            
            navMenu.classList.remove('active');
        });
    });

    // Smooth scroll for any anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offset = 80;
                const targetPosition = targetSection.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Modal functionality
const modal = document.getElementById('toolModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');

function openTool(toolName) {
    const toolConfigs = {
        'text-generator': {
            title: { en: 'AI Text Generator', ar: 'مولد النصوص' },
            content: createTextGeneratorInterface()
        },
        'image-generator': {
            title: { en: 'AI Image Generator', ar: 'مولد الصور' },
            content: createImageGeneratorInterface()
        },
        'code-generator': {
            title: { en: 'AI Code Generator', ar: 'مولد الأكواد' },
            content: createCodeGeneratorInterface()
        },
        'translator': {
            title: { en: 'AI Translator', ar: 'مترجم الذكاء الاصطناعي' },
            content: createTranslatorInterface()
        },
        'summarizer': {
            title: { en: 'Text Summarizer', ar: 'ملخص النصوص' },
            content: createSummarizerInterface()
        },
        'sentiment': {
            title: { en: 'Sentiment Analysis', ar: 'تحليل المشاعر' },
            content: createSentimentInterface()
        },
        'keywords': {
            title: { en: 'Keyword Extractor', ar: 'مستخرج الكلمات المفتاحية' },
            content: createKeywordsInterface()
        },
        'math': {
            title: { en: 'AI Math Solver', ar: 'حل المسائل الرياضية' },
            content: createMathInterface()
        }
    };

    const config = toolConfigs[toolName];
    if (config) {
        modalTitle.textContent = config.title[currentLanguage];
        modalBody.innerHTML = config.content;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Apply current language to modal content
        setTimeout(() => {
            updateLanguage();
        }, 100);
        
        // Initialize tool-specific functionality
        initializeTool(toolName);
    }
}

function closeTool() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        closeTool();
    }
});

// Tool Interface Creators
function createTextGeneratorInterface() {
    return `
        <div class="tool-interface">
            <div class="input-group">
                <label for="textPrompt" data-en="Enter your prompt or topic:" data-ar="أدخل طلبك أو موضوعك:">Enter your prompt or topic:</label>
                <textarea id="textPrompt" data-en-placeholder="e.g., Write a short story about a robot learning to paint..." data-ar-placeholder="مثال: اكتب قصة قصيرة عن روبوت يتعلم الرسم..." placeholder="e.g., Write a short story about a robot learning to paint..."></textarea>
            </div>
            <div class="input-group">
                <label for="textLength" data-en="Text Length:" data-ar="طول النص:">Text Length:</label>
                <select id="textLength">
                    <option value="short" data-en="Short (100-200 words)" data-ar="قصير (100-200 كلمة)">Short (100-200 words)</option>
                    <option value="medium" data-en="Medium (200-500 words)" data-ar="متوسط (200-500 كلمة)">Medium (200-500 words)</option>
                    <option value="long" data-en="Long (500+ words)" data-ar="طويل (500+ كلمة)">Long (500+ words)</option>
                </select>
            </div>
            <div class="input-group">
                <label for="textTone" data-en="Tone:" data-ar="النبرة:">Tone:</label>
                <select id="textTone">
                    <option value="professional" data-en="Professional" data-ar="احترافي">Professional</option>
                    <option value="casual" data-en="Casual" data-ar="عادي">Casual</option>
                    <option value="creative" data-en="Creative" data-ar="إبداعي">Creative</option>
                    <option value="formal" data-en="Formal" data-ar="رسمي">Formal</option>
                </select>
            </div>
            <button class="btn-primary" onclick="generateText()" data-en="Generate Text" data-ar="توليد النص">Generate Text</button>
            <div id="textResult" class="result-area" style="display: none;"></div>
        </div>
    `;
}

function createImageGeneratorInterface() {
    return `
        <div class="tool-interface">
            <div class="input-group">
                <label for="imagePrompt" data-en="Describe the image you want to generate:" data-ar="صف الصورة التي تريد إنشاءها:">Describe the image you want to generate:</label>
                <textarea id="imagePrompt" data-en-placeholder="e.g., A beautiful sunset over mountains with a lake reflection..." data-ar-placeholder="مثال: غروب الشمس الجميل فوق الجبال مع انعكاس البحيرة..." placeholder="e.g., A beautiful sunset over mountains with a lake reflection..."></textarea>
            </div>
            <div class="input-group">
                <label for="imageStyle" data-en="Art Style:" data-ar="النمط الفني:">Art Style:</label>
                <select id="imageStyle">
                    <option value="realistic" data-en="Realistic" data-ar="واقعي">Realistic</option>
                    <option value="cartoon" data-en="Cartoon" data-ar="كرتون">Cartoon</option>
                    <option value="abstract" data-en="Abstract" data-ar="تجريدي">Abstract</option>
                    <option value="watercolor" data-en="Watercolor" data-ar="ألوان مائية">Watercolor</option>
                    <option value="digital" data-en="Digital Art" data-ar="فن رقمي">Digital Art</option>
                </select>
            </div>
            <button class="btn-primary" onclick="generateImage()" data-en="Generate Image" data-ar="توليد الصورة">Generate Image</button>
            <div id="imageResult" class="result-area" style="display: none;">
                <div class="loading">
                    <div class="spinner"></div>
                    <span>Generating image...</span>
                </div>
            </div>
        </div>
    `;
}

function createCodeGeneratorInterface() {
    return `
        <div class="tool-interface">
            <div class="input-group">
                <label for="codePrompt" data-en="Describe the code you want to generate:" data-ar="صف الكود الذي تريد إنشاءه:">Describe the code you want to generate:</label>
                <textarea id="codePrompt" data-en-placeholder="e.g., Create a function that sorts an array of numbers..." data-ar-placeholder="مثال: إنشاء دالة تقوم بترتيب مصفوفة من الأرقام..." placeholder="e.g., Create a function that sorts an array of numbers..."></textarea>
            </div>
            <div class="input-group">
                <label for="codeLanguage" data-en="Programming Language:" data-ar="لغة البرمجة:">Programming Language:</label>
                <select id="codeLanguage">
                    <option value="javascript" data-en="JavaScript" data-ar="JavaScript">JavaScript</option>
                    <option value="python" data-en="Python" data-ar="Python">Python</option>
                    <option value="java" data-en="Java" data-ar="Java">Java</option>
                    <option value="cpp" data-en="C++" data-ar="C++">C++</option>
                    <option value="html" data-en="HTML" data-ar="HTML">HTML</option>
                    <option value="css" data-en="CSS" data-ar="CSS">CSS</option>
                </select>
            </div>
            <button class="btn-primary" onclick="generateCode()" data-en="Generate Code" data-ar="توليد الكود">Generate Code</button>
            <div id="codeResult" class="result-area" style="display: none;"></div>
        </div>
    `;
}

function createTranslatorInterface() {
    return `
        <div class="tool-interface">
            <div class="input-group">
                <label for="sourceText" data-en="Text to translate:" data-ar="النص المترجم:">Text to translate:</label>
                <textarea id="sourceText" data-en-placeholder="Enter text you want to translate..." data-ar-placeholder="أدخل النص الذي تريد ترجمته..." placeholder="Enter text you want to translate..."></textarea>
            </div>
            <div class="input-group">
                <label for="sourceLang" data-en="Source Language:" data-ar="اللغة المصدر:">Source Language:</label>
                <select id="sourceLang">
                    <option value="auto" data-en="Auto-detect" data-ar="اكتشاف تلقائي">Auto-detect</option>
                    <option value="en" data-en="English" data-ar="الإنجليزية">English</option>
                    <option value="es" data-en="Spanish" data-ar="الإسبانية">Spanish</option>
                    <option value="fr" data-en="French" data-ar="الفرنسية">French</option>
                    <option value="de" data-en="German" data-ar="الألمانية">German</option>
                    <option value="it" data-en="Italian" data-ar="الإيطالية">Italian</option>
                    <option value="pt" data-en="Portuguese" data-ar="البرتغالية">Portuguese</option>
                    <option value="ru" data-en="Russian" data-ar="الروسية">Russian</option>
                    <option value="zh" data-en="Chinese" data-ar="الصينية">Chinese</option>
                    <option value="ja" data-en="Japanese" data-ar="اليابانية">Japanese</option>
                    <option value="ar" data-en="Arabic" data-ar="العربية">Arabic</option>
                </select>
            </div>
            <div class="input-group">
                <label for="targetLang" data-en="Target Language:" data-ar="اللغة الهدف:">Target Language:</label>
                <select id="targetLang">
                    <option value="en" data-en="English" data-ar="الإنجليزية">English</option>
                    <option value="es" data-en="Spanish" data-ar="الإسبانية">Spanish</option>
                    <option value="fr" data-en="French" data-ar="الفرنسية">French</option>
                    <option value="de" data-en="German" data-ar="الألمانية">German</option>
                    <option value="it" data-en="Italian" data-ar="الإيطالية">Italian</option>
                    <option value="pt" data-en="Portuguese" data-ar="البرتغالية">Portuguese</option>
                    <option value="ru" data-en="Russian" data-ar="الروسية">Russian</option>
                    <option value="zh" data-en="Chinese" data-ar="الصينية">Chinese</option>
                    <option value="ja" data-en="Japanese" data-ar="اليابانية">Japanese</option>
                    <option value="ar" data-en="Arabic" data-ar="العربية">Arabic</option>
                </select>
            </div>
            <button class="btn-primary" onclick="translateText()" data-en="Translate" data-ar="ترجمة">Translate</button>
            <div id="translationResult" class="result-area" style="display: none;"></div>
        </div>
    `;
}

function createSummarizerInterface() {
    return `
        <div class="tool-interface">
            <div class="input-group">
                <label for="summaryText" data-en="Text to summarize:" data-ar="النص المطلوب تلخيصه:">Text to summarize:</label>
                <textarea id="summaryText" data-en-placeholder="Paste or type the text you want to summarize..." data-ar-placeholder="لصق أو اكتب النص الذي تريد تلخيصه..." placeholder="Paste or type the text you want to summarize..." style="min-height: 200px;"></textarea>
            </div>
            <div class="input-group">
                <label for="summaryLength" data-en="Summary Length:" data-ar="طول الملخص:">Summary Length:</label>
                <select id="summaryLength">
                    <option value="brief" data-en="Brief (1-2 sentences)" data-ar="موجز (1-2 جملة)">Brief (1-2 sentences)</option>
                    <option value="short" data-en="Short (1 paragraph)" data-ar="قصير (1 فقرة)">Short (1 paragraph)</option>
                    <option value="medium" data-en="Medium (2-3 paragraphs)" data-ar="متوسط (2-3 فقرات)">Medium (2-3 paragraphs)</option>
                    <option value="detailed" data-en="Detailed (multiple paragraphs)" data-ar="مفصل (عدة فقرات)">Detailed (multiple paragraphs)</option>
                </select>
            </div>
            <button class="btn-primary" onclick="summarizeText()" data-en="Summarize" data-ar="تلخيص">Summarize</button>
            <div id="summaryResult" class="result-area" style="display: none;"></div>
        </div>
    `;
}

function createSentimentInterface() {
    return `
        <div class="tool-interface">
            <div class="input-group">
                <label for="sentimentText" data-en="Text to analyze:" data-ar="النص المطلوب تحليله:">Text to analyze:</label>
                <textarea id="sentimentText" data-en-placeholder="Enter text to analyze its sentiment..." data-ar-placeholder="أدخل النص لتحليل مشاعره..." placeholder="Enter text to analyze its sentiment..."></textarea>
            </div>
            <button class="btn-primary" onclick="analyzeSentiment()" data-en="Analyze Sentiment" data-ar="تحليل المشاعر">Analyze Sentiment</button>
            <div id="sentimentResult" class="result-area" style="display: none;"></div>
        </div>
    `;
}

function createKeywordsInterface() {
    return `
        <div class="tool-interface">
            <div class="input-group">
                <label for="keywordsText" data-en="Text to extract keywords from:" data-ar="النص المطلوب استخراج الكلمات المفتاحية منه:">Text to extract keywords from:</label>
                <textarea id="keywordsText" data-en-placeholder="Enter text to extract important keywords..." data-ar-placeholder="أدخل النص لاستخراج الكلمات المفتاحية المهمة..." placeholder="Enter text to extract important keywords..."></textarea>
            </div>
            <div class="input-group">
                <label for="keywordCount" data-en="Number of keywords:" data-ar="عدد الكلمات المفتاحية:">Number of keywords:</label>
                <select id="keywordCount">
                    <option value="5" data-en="5 keywords" data-ar="5 كلمات مفتاحية">5 keywords</option>
                    <option value="10" data-en="10 keywords" data-ar="10 كلمات مفتاحية">10 keywords</option>
                    <option value="15" data-en="15 keywords" data-ar="15 كلمة مفتاحية">15 keywords</option>
                    <option value="20" data-en="20 keywords" data-ar="20 كلمة مفتاحية">20 keywords</option>
                </select>
            </div>
            <button class="btn-primary" onclick="extractKeywords()" data-en="Extract Keywords" data-ar="استخراج الكلمات المفتاحية">Extract Keywords</button>
            <div id="keywordsResult" class="result-area" style="display: none;"></div>
        </div>
    `;
}

function createMathInterface() {
    return `
        <div class="tool-interface">
            <div class="input-group">
                <label for="mathProblem" data-en="Enter your math problem:" data-ar="أدخل مسألتك الرياضية:">Enter your math problem:</label>
                <textarea id="mathProblem" data-en-placeholder="e.g., Solve for x: 2x + 5 = 15, or Calculate the integral of x^2..." data-ar-placeholder="مثال: حل من أجل x: 2x + 5 = 15، أو احسب تكامل x^2..." placeholder="e.g., Solve for x: 2x + 5 = 15, or Calculate the integral of x^2..."></textarea>
            </div>
            <div class="input-group">
                <label for="mathType" data-en="Problem Type:" data-ar="نوع المسألة:">Problem Type:</label>
                <select id="mathType">
                    <option value="algebra" data-en="Algebra" data-ar="الجبر">Algebra</option>
                    <option value="calculus" data-en="Calculus" data-ar="حساب التفاضل والتكامل">Calculus</option>
                    <option value="geometry" data-en="Geometry" data-ar="الهندسة">Geometry</option>
                    <option value="statistics" data-en="Statistics" data-ar="الإحصاء">Statistics</option>
                    <option value="general" data-en="General Math" data-ar="رياضيات عامة">General Math</option>
                </select>
            </div>
            <button class="btn-primary" onclick="solveMath()" data-en="Solve Problem" data-ar="حل المسألة">Solve Problem</button>
            <div id="mathResult" class="result-area" style="display: none;"></div>
        </div>
    `;
}

// Tool Functions
function initializeTool(toolName) {
    // Tool-specific initialization can be added here
    console.log(`Initialized ${toolName} tool`);
}

// Text Generator
function generateText() {
    const prompt = document.getElementById('textPrompt').value;
    const length = document.getElementById('textLength').value;
    const tone = document.getElementById('textTone').value;
    const resultDiv = document.getElementById('textResult');
    
    // Bilingual messages
    const messages = {
        en: {
            emptyPrompt: 'Please enter a prompt',
            generating: 'Generating text...'
        },
        ar: {
            emptyPrompt: 'الرجاء إدخال طلب',
            generating: 'جاري توليد النص...'
        }
    };
    
    const currentMessages = messages[currentLanguage];
    
    if (!prompt.trim()) {
        alert(currentMessages.emptyPrompt);
        return;
    }
    
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `<div class="loading"><div class="spinner"></div><span>${currentMessages.generating}</span></div>`;
    
    // Simulate AI text generation
    setTimeout(() => {
        const generatedText = generateMockText(prompt, length, tone);
        resultDiv.innerHTML = generatedText;
    }, 2000);
}

function generateMockText(prompt, length, tone) {
    const samples = {
        short: {
            professional: `Based on your prompt about "${prompt}", here's a concise professional response that addresses the key points with clarity and precision.`,
            casual: `Hey! So about "${prompt}" - here's a quick take that's easy to understand and gets straight to the point.`,
            creative: `Imagine "${prompt}" as a canvas of possibilities, where each word paints a vibrant picture of innovation and inspiration.`,
            formal: `In consideration of "${prompt}", the following formal analysis provides a structured examination of the subject matter.`
        },
        medium: {
            professional: `Regarding "${prompt}", this comprehensive analysis examines multiple facets of the topic. The professional approach ensures thorough coverage while maintaining clarity and relevance. Key considerations include strategic implications, practical applications, and potential outcomes that align with industry standards and best practices.`,
            casual: `Let's talk about "${prompt}"! It's actually pretty interesting when you dive into it. There are several angles to consider, and I think you'll find that it connects to a lot of things you might not have thought about initially. The cool part is how it all comes together.`,
            creative: `"${prompt}" unfolds like a story waiting to be told, with each chapter revealing new dimensions of possibility. The creative landscape here is rich with potential, offering endless opportunities for exploration and discovery. As we delve deeper, we find that the boundaries blur between imagination and reality.`,
            formal: `In formal consideration of "${prompt}", it is imperative to examine the subject through multiple analytical frameworks. This systematic approach ensures comprehensive coverage while maintaining academic rigor. The subsequent analysis will address various aspects including theoretical foundations, practical implications, and future considerations.`
        },
        long: {
            professional: `In this extensive analysis of "${prompt}", we will examine the topic from multiple professional perspectives. The comprehensive approach ensures thorough coverage of all relevant aspects, beginning with foundational concepts and progressing to advanced applications. 

First, let's consider the strategic implications of "${prompt}" in today's competitive landscape. The market dynamics suggest that organizations must adapt quickly to emerging trends and technologies. This requires a deep understanding of both current capabilities and future possibilities.

Furthermore, the practical applications of "${prompt}" extend across various industries and sectors. From healthcare to finance, from education to manufacturing, the impact is both profound and far-reaching. Case studies demonstrate that successful implementation requires careful planning, stakeholder engagement, and continuous improvement.

Looking ahead, the future of "${prompt}" appears promising, with ongoing research and development opening new avenues for innovation. Organizations that embrace these changes will be well-positioned to thrive in an increasingly complex and dynamic environment.`,
            casual: `So you want to know about "${prompt}"? Let me break it down for you in a way that makes sense. It's actually one of those topics that's way more interesting than it might seem at first glance.

Think about it this way - "${prompt}" affects pretty much everything we do, even when we don't realize it. Like, when you're scrolling through your phone or ordering coffee online, there's this whole system working behind the scenes that makes it all possible. And that's just scratching the surface.

What's really cool is how it's changing over time. A few years ago, nobody was really talking about "${prompt}" the way we are now. Now it's everywhere - in schools, at work, even in our hobbies. And the best part? We're just getting started with what's possible.

So whether you're just curious or looking to get serious about it, "${prompt}" is definitely worth paying attention to. Trust me, you'll be hearing a lot more about it in the coming months and years.`,
            creative: `"${prompt}" emerges from the mists of possibility like a phoenix rising from ashes, bringing with it the promise of transformation and renewal. In the grand tapestry of human experience, few threads shine as brightly or weave as intricate patterns as this remarkable phenomenon.

Picture, if you will, a world where "${prompt}" dances on the edges of imagination, where reality and fantasy intertwine in an endless waltz of discovery. Each moment brings new revelations, each insight opens doorways to previously uncharted territories of thought and expression.

The creative spirit finds in "${prompt}" a kindred soul - a mirror reflecting our deepest aspirations and highest ideals. It speaks to the part of us that yearns for more, that refuses to accept limitations, that believes in the power of human potential to transcend boundaries and redefine what's possible.

As we journey through this landscape of infinite possibility, we discover that "${prompt}" is not merely a destination but a way of traveling - a lens through which we can view the world with fresh eyes and an open heart. The adventure continues, inviting us to explore, create, and imagine beyond the horizons of what we thought we knew.`,
            formal: `In this formal examination of "${prompt}", we shall undertake a comprehensive analysis that addresses multiple dimensions of the subject matter. The systematic approach employed herein ensures rigorous treatment of all relevant aspects while maintaining academic standards of precision and clarity.

The theoretical framework underpinning "${prompt}" necessitates careful consideration of foundational principles and their subsequent applications. This analysis will proceed by first establishing the conceptual boundaries within which our discussion will operate, followed by an examination of empirical evidence and theoretical implications.

Furthermore, the methodological considerations inherent in studying "${prompt}" require particular attention. Various approaches have been proposed, each with distinct advantages and limitations. This review will critically evaluate these methodologies, assessing their suitability for different research contexts and objectives.

The implications of "${prompt}" extend beyond immediate practical applications to encompass broader societal and cultural considerations. These ramifications must be understood within their historical context while also projecting forward to anticipate future developments and challenges.

In conclusion, this formal analysis demonstrates the complexity and significance of "${prompt}" as a subject worthy of continued scholarly attention and practical application. The findings presented herein contribute to our understanding while also identifying areas for future research and development.`
        }
    };
    
    return samples[length][tone] || samples.medium.professional;
}

// Image Generator
function generateImage() {
    const prompt = document.getElementById('imagePrompt').value;
    const style = document.getElementById('imageStyle').value;
    const resultDiv = document.getElementById('imageResult');
    
    // Bilingual messages
    const messages = {
        en: {
            emptyPrompt: 'Please enter a description for the image',
            generating: 'Generating image...',
            generatedImage: 'Generated Image',
            style: 'Style',
            demoText: 'This is a demo placeholder. In a real implementation, this would display the AI-generated image based on your prompt and style preferences.'
        },
        ar: {
            emptyPrompt: 'الرجاء إدخال وصف للصورة',
            generating: 'جاري توليد الصورة...',
            generatedImage: 'الصورة المولدة',
            style: 'النمط',
            demoText: 'هذا عنصر نائب تجريبي. في التطبيق الحقيقي، سيتم عرض الصورة المولدة بالذكاء الاصطناعي بناءً على طلبك وتفضيلات النمط.'
        }
    };
    
    const currentMessages = messages[currentLanguage];
    
    if (!prompt.trim()) {
        alert(currentMessages.emptyPrompt);
        return;
    }
    
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `<div class="loading"><div class="spinner"></div><span>${currentMessages.generating}</span></div>`;
    
    // Simulate image generation
    setTimeout(() => {
        resultDiv.innerHTML = `
            <div style="text-align: center;">
                <div style="width: 100%; height: 300px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
                    <div style="text-align: center; color: white;">
                        <i class="fas fa-image" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                        <p>${currentMessages.generatedImage}: "${prompt}"</p>
                        <p style="font-size: 0.9rem; opacity: 0.8;">${currentMessages.style}: ${style}</p>
                    </div>
                </div>
                <p style="color: var(--text-secondary);">${currentMessages.demoText}</p>
            </div>
        `;
    }, 3000);
}

// Code Generator
function generateCode() {
    const prompt = document.getElementById('codePrompt').value;
    const language = document.getElementById('codeLanguage').value;
    const resultDiv = document.getElementById('codeResult');
    
    // Bilingual messages
    const messages = {
        en: {
            emptyPrompt: 'Please describe the code you want to generate',
            generating: 'Generating code...'
        },
        ar: {
            emptyPrompt: 'الرجاء وصف الكود الذي تريد إنشاءه',
            generating: 'جاري توليد الكود...'
        }
    };
    
    const currentMessages = messages[currentLanguage];
    
    if (!prompt.trim()) {
        alert(currentMessages.emptyPrompt);
        return;
    }
    
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `<div class="loading"><div class="spinner"></div><span>${currentMessages.generating}</span></div>`;
    
    setTimeout(() => {
        const code = generateMockCode(prompt, language);
        resultDiv.innerHTML = `<pre style="background: var(--dark-bg); padding: 1rem; border-radius: 8px; overflow-x: auto;"><code>${code}</code></pre>`;
    }, 2000);
}

function generateMockCode(prompt, language) {
    const codeSamples = {
        javascript: `// Generated JavaScript code for: ${prompt}
function processData(input) {
    // Process the input data
    const result = input.map(item => {
        return {
            ...item,
            processed: true,
            timestamp: new Date().toISOString()
        };
    });
    
    return result;
}

// Example usage
const data = [{ id: 1, name: 'Sample' }];
const output = processData(data);
console.log(output);`,
        
        python: `# Generated Python code for: ${prompt}
def process_data(input_data):
    """
    Process the input data and return results
    """
    result = []
    for item in input_data:
        processed_item = {
            **item,
            'processed': True,
            'timestamp': datetime.now().isoformat()
        }
        result.append(processed_item)
    
    return result

# Example usage
if __name__ == "__main__":
    data = [{'id': 1, 'name': 'Sample'}]
    output = process_data(data)
    print(output)`,
        
        java: `// Generated Java code for: ${prompt}
import java.util.*;
import java.time.LocalDateTime;

public class DataProcessor {
    
    public static List<Map<String, Object>> processData(List<Map<String, Object>> input) {
        List<Map<String, Object>> result = new ArrayList<>();
        
        for (Map<String, Object> item : input) {
            Map<String, Object> processedItem = new HashMap<>(item);
            processedItem.put("processed", true);
            processedItem.put("timestamp", LocalDateTime.now().toString());
            result.add(processedItem);
        }
        
        return result;
    }
    
    public static void main(String[] args) {
        List<Map<String, Object>> data = new ArrayList<>();
        Map<String, Object> sample = new HashMap<>();
        sample.put("id", 1);
        sample.put("name", "Sample");
        data.add(sample);
        
        List<Map<String, Object>> output = processData(data);
        System.out.println(output);
    }
}`,
        
        html: `<!-- Generated HTML for: ${prompt} -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated Page</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        .container { max-width: 800px; margin: 0 auto; }
        .card { border: 1px solid #ddd; padding: 20px; border-radius: 8px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="card">
            <h1>Generated Content</h1>
            <p>This is a demo page generated based on: ${prompt}</p>
        </div>
    </div>
</body>
</html>`,
        
        css: `/* Generated CSS for: ${prompt} */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}

.card {
    background: #f8f9fa;
    border: 1px solid #dee2e6;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
    transition: transform 0.3s ease;
}

.card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.btn {
    background: #007bff;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}`
    };
    
    return codeSamples[language] || codeSamples.javascript;
}

// Translator
function translateText() {
    const sourceText = document.getElementById('sourceText').value;
    const sourceLang = document.getElementById('sourceLang').value;
    const targetLang = document.getElementById('targetLang').value;
    const resultDiv = document.getElementById('translationResult');
    
    // Bilingual error messages
    const errorMessages = {
        en: {
            emptyText: 'Please enter text to translate',
            sameLanguage: 'Source and target languages must be different',
            translating: 'Translating...',
            original: 'Original',
            translation: 'Translation'
        },
        ar: {
            emptyText: 'الرجاء إدخال النص للترجمة',
            sameLanguage: 'يجب أن تكون اللغة المصدر والهدف مختلفة',
            translating: 'جاري الترجمة...',
            original: 'الأصلي',
            translation: 'الترجمة'
        }
    };
    
    const messages = errorMessages[currentLanguage];
    
    if (!sourceText.trim()) {
        alert(messages.emptyText);
        return;
    }
    
    if (sourceLang === targetLang) {
        alert(messages.sameLanguage);
        return;
    }
    
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `<div class="loading"><div class="spinner"></div><span>${messages.translating}</span></div>`;
    
    setTimeout(() => {
        const translation = simulateTranslation(sourceText, sourceLang, targetLang);
        resultDiv.innerHTML = `
            <div style="margin-bottom: 1rem;">
                <strong>${messages.original} (${getLanguageName(sourceLang)}):</strong>
                <p style="background: var(--dark-bg); padding: 1rem; border-radius: 8px; margin-top: 0.5rem;">${sourceText}</p>
            </div>
            <div>
                <strong>${messages.translation} (${getLanguageName(targetLang)}):</strong>
                <p style="background: var(--dark-bg); padding: 1rem; border-radius: 8px; margin-top: 0.5rem;">${translation}</p>
            </div>
        `;
    }, 1500);
}

function simulateTranslation(text, sourceLang, targetLang) {
    // This is a mock translation - in reality, you'd use a translation API
    const translations = {
        'en-es': 'Hola, este es un texto de ejemplo traducido al español.',
        'en-fr': 'Bonjour, ceci est un texte d\'exemple traduit en français.',
        'en-de': 'Hallo, dies ist ein Beispieltext, der ins Deutsche übersetzt wurde.',
        'es-en': 'Hello, this is an example text translated to English.',
        'fr-en': 'Hello, this is an example text translated to English.',
        'de-en': 'Hello, this is an example text translated to English.'
    };
    
    const key = `${sourceLang}-${targetLang}`;
    return translations[key] || `[Translated to ${getLanguageName(targetLang)}]: ${text}`;
}

function getLanguageName(code) {
    const languages = {
        'en': 'English',
        'es': 'Spanish',
        'fr': 'French',
        'de': 'German',
        'it': 'Italian',
        'pt': 'Portuguese',
        'ru': 'Russian',
        'zh': 'Chinese',
        'ja': 'Japanese',
        'ar': 'Arabic',
        'auto': 'Auto-detect'
    };
    return languages[code] || code;
}

// Summarizer
function summarizeText() {
    const text = document.getElementById('summaryText').value;
    const length = document.getElementById('summaryLength').value;
    const resultDiv = document.getElementById('summaryResult');
    
    // Bilingual messages
    const messages = {
        en: {
            emptyText: 'Please enter text to summarize',
            summarizing: 'Summarizing...',
            summary: 'Summary'
        },
        ar: {
            emptyText: 'الرجاء إدخال النص للتلخيص',
            summarizing: 'جاري التلخيص...',
            summary: 'الملخص'
        }
    };
    
    const currentMessages = messages[currentLanguage];
    
    if (!text.trim()) {
        alert(currentMessages.emptyText);
        return;
    }
    
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `<div class="loading"><div class="spinner"></div><span>${currentMessages.summarizing}</span></div>`;
    
    setTimeout(() => {
        const summary = generateMockSummary(text, length);
        resultDiv.innerHTML = `
            <div>
                <strong>${currentMessages.summary} (${length}):</strong>
                <p style="margin-top: 1rem; line-height: 1.6;">${summary}</p>
            </div>
        `;
    }, 2000);
}

function generateMockSummary(text, length) {
    const summaries = {
        brief: 'This text discusses key concepts and provides insights on the main topic, highlighting important points and conclusions.',
        short: 'The passage explores the central theme through various examples and explanations, presenting a comprehensive overview of the subject matter. It addresses multiple perspectives and offers valuable insights for understanding the topic.',
        medium: 'This comprehensive text examines the subject from multiple angles, providing detailed analysis and context. The author presents various arguments and evidence to support their claims, while also considering alternative viewpoints. The discussion progresses logically from foundational concepts to more complex applications, making it accessible to readers with different levels of expertise. Key themes emerge throughout the text, including the importance of context, the role of analysis, and the practical implications of the findings.',
        detailed: 'The text provides an in-depth examination of the subject matter, beginning with foundational concepts and progressively building toward more advanced topics. The author employs a systematic approach, first establishing the theoretical framework before moving into practical applications. Multiple case studies and examples are presented to illustrate key points, making complex ideas more accessible to readers. The analysis considers various perspectives and acknowledges potential limitations or alternative interpretations. Throughout the text, the author emphasizes the importance of critical thinking and evidence-based reasoning. The conclusion synthesizes the main points and suggests directions for future research or application, demonstrating the ongoing relevance and evolution of the topic.'
    };
    
    return summaries[length] || summaries.medium;
}

// Sentiment Analysis
function analyzeSentiment() {
    const text = document.getElementById('sentimentText').value;
    const resultDiv = document.getElementById('sentimentResult');
    
    // Bilingual messages
    const messages = {
        en: {
            emptyText: 'Please enter text to analyze',
            analyzing: 'Analyzing sentiment...'
        },
        ar: {
            emptyText: 'الرجاء إدخال النص للتحليل',
            analyzing: 'جاري تحليل المشاعر...'
        }
    };
    
    const currentMessages = messages[currentLanguage];
    
    if (!text.trim()) {
        alert(currentMessages.emptyText);
        return;
    }
    
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `<div class="loading"><div class="spinner"></div><span>${currentMessages.analyzing}</span></div>`;
    
    setTimeout(() => {
        const analysis = analyzeSentimentMock(text);
        resultDiv.innerHTML = analysis;
    }, 1500);
}

function analyzeSentimentMock(text) {
    // Simple mock sentiment analysis based on keywords
    const positiveWords = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'happy', 'joy', 'best'];
    const negativeWords = ['bad', 'terrible', 'awful', 'horrible', 'hate', 'worst', 'sad', 'angry', 'disappointed', 'poor'];
    
    const lowerText = text.toLowerCase();
    let positiveScore = 0;
    let negativeScore = 0;
    
    positiveWords.forEach(word => {
        if (lowerText.includes(word)) positiveScore++;
    });
    
    negativeWords.forEach(word => {
        if (lowerText.includes(word)) negativeScore++;
    });
    
    let sentiment, sentimentClass, sentimentIcon, sentimentColor;
    
    if (positiveScore > negativeScore) {
        sentiment = 'Positive';
        sentimentClass = 'positive';
        sentimentIcon = 'fa-smile';
        sentimentColor = '#10b981';
    } else if (negativeScore > positiveScore) {
        sentiment = 'Negative';
        sentimentClass = 'negative';
        sentimentIcon = 'fa-frown';
        sentimentColor = '#ef4444';
    } else {
        sentiment = 'Neutral';
        sentimentClass = 'neutral';
        sentimentIcon = 'fa-meh';
        sentimentColor = '#f59e0b';
    }
    
    const confidence = Math.min(95, Math.max(60, 70 + (positiveScore + negativeScore) * 5));
    
    return `
        <div style="text-align: center;">
            <div style="font-size: 3rem; color: ${sentimentColor}; margin-bottom: 1rem;">
                <i class="fas ${sentimentIcon}"></i>
            </div>
            <h3 style="color: ${sentimentColor}; margin-bottom: 0.5rem;">${sentiment} Sentiment</h3>
            <p style="color: var(--text-secondary); margin-bottom: 1rem;">Confidence: ${confidence}%</p>
            
            <div style="display: flex; justify-content: space-around; margin-top: 2rem;">
                <div style="text-align: center;">
                    <div style="font-size: 1.5rem; color: #10b981;">${positiveScore}</div>
                    <div style="color: var(--text-secondary); font-size: 0.9rem;">Positive Indicators</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 1.5rem; color: #ef4444;">${negativeScore}</div>
                    <div style="color: var(--text-secondary); font-size: 0.9rem;">Negative Indicators</div>
                </div>
            </div>
            
            <div style="margin-top: 2rem; padding: 1rem; background: var(--dark-bg); border-radius: 8px;">
                <strong>Analysis:</strong>
                <p style="margin-top: 0.5rem; color: var(--text-secondary);">
                    The text shows a ${sentiment.toLowerCase()} emotional tone with ${confidence}% confidence. 
                    ${positiveScore > negativeScore ? 'The language used suggests positive feelings and attitudes.' : 
                      negativeScore > positiveScore ? 'The language indicates negative emotions or criticisms.' :
                      'The text maintains a neutral, objective tone.'}
                </p>
            </div>
        </div>
    `;
}

// Keyword Extractor
function extractKeywords() {
    const text = document.getElementById('keywordsText').value;
    const count = parseInt(document.getElementById('keywordCount').value);
    const resultDiv = document.getElementById('keywordsResult');
    
    // Bilingual messages
    const messages = {
        en: {
            emptyText: 'Please enter text to extract keywords from',
            extracting: 'Extracting keywords...',
            topKeywords: 'Top Keywords:'
        },
        ar: {
            emptyText: 'الرجاء إدخال النص لاستخراج الكلمات المفتاحية',
            extracting: 'جاري استخراج الكلمات المفتاحية...',
            topKeywords: 'أهم الكلمات المفتاحية:'
        }
    };
    
    const currentMessages = messages[currentLanguage];
    
    if (!text.trim()) {
        alert(currentMessages.emptyText);
        return;
    }
    
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `<div class="loading"><div class="spinner"></div><span>${currentMessages.extracting}</span></div>`;
    
    setTimeout(() => {
        const keywords = extractMockKeywords(text, count);
        resultDiv.innerHTML = `
            <div>
                <strong>${currentMessages.topKeywords} ${count}:</strong>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1rem;">
                    ${keywords.map(keyword => `
                        <span style="background: var(--primary-color); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem;">
                            ${keyword.word} (${keyword.score}%)
                        </span>
                    `).join('')}
                </div>
            </div>
        `;
    }, 1500);
}

function extractMockKeywords(text, count) {
    // Simple mock keyword extraction
    const words = text.toLowerCase().match(/\b\w+\b/g) || [];
    const wordFreq = {};
    
    words.forEach(word => {
        if (word.length > 3) { // Filter out very short words
            wordFreq[word] = (wordFreq[word] || 0) + 1;
        }
    });
    
    const sortedWords = Object.entries(wordFreq)
        .sort((a, b) => b[1] - a[1])
        .slice(0, count);
    
    return sortedWords.map(([word, freq], index) => ({
        word: word.charAt(0).toUpperCase() + word.slice(1),
        score: Math.max(60, 95 - index * 5)
    }));
}

// Math Solver
function solveMath() {
    const problem = document.getElementById('mathProblem').value;
    const type = document.getElementById('mathType').value;
    const resultDiv = document.getElementById('mathResult');
    
    // Bilingual messages
    const messages = {
        en: {
            emptyProblem: 'Please enter a math problem',
            solving: 'Solving problem...'
        },
        ar: {
            emptyProblem: 'الرجاء إدخال مسألة رياضية',
            solving: 'جاري حل المسألة...'
        }
    };
    
    const currentMessages = messages[currentLanguage];
    
    if (!problem.trim()) {
        alert(currentMessages.emptyProblem);
        return;
    }
    
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `<div class="loading"><div class="spinner"></div><span>${currentMessages.solving}</span></div>`;
    
    setTimeout(() => {
        const solution = solveMockMath(problem, type);
        resultDiv.innerHTML = solution;
    }, 2000);
}

function solveMockMath(problem, type) {
    const solutions = {
        algebra: `
            <div>
                <h4>Problem:</h4>
                <p style="background: var(--dark-bg); padding: 1rem; border-radius: 8px; margin: 1rem 0;">${problem}</p>
                
                <h4>Solution:</h4>
                <div style="background: var(--dark-bg); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <p><strong>Step 1:</strong> Identify the equation structure</p>
                    <p><strong>Step 2:</strong> Isolate the variable</p>
                    <p><strong>Step 3:</strong> Solve for x</p>
                    <p><strong>Answer:</strong> x = 5</p>
                </div>
                
                <h4>Verification:</h4>
                <p style="color: var(--text-secondary);">Substituting x = 5 back into the original equation confirms the solution is correct.</p>
            </div>
        `,
        calculus: `
            <div>
                <h4>Problem:</h4>
                <p style="background: var(--dark-bg); padding: 1rem; border-radius: 8px; margin: 1rem 0;">${problem}</p>
                
                <h4>Solution:</h4>
                <div style="background: var(--dark-bg); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <p><strong>Step 1:</strong> Apply the power rule</p>
                    <p><strong>Step 2:</strong> Integrate term by term</p>
                    <p><strong>Step 3:</strong> Add constant of integration</p>
                    <p><strong>Answer:</strong> F(x) = (1/3)x³ + C</p>
                </div>
                
                <h4>Explanation:</h4>
                <p style="color: var(--text-secondary);">Using the fundamental theorem of calculus, we find the antiderivative of the given function.</p>
            </div>
        `,
        geometry: `
            <div>
                <h4>Problem:</h4>
                <p style="background: var(--dark-bg); padding: 1rem; border-radius: 8px; margin: 1rem 0;">${problem}</p>
                
                <h4>Solution:</h4>
                <div style="background: var(--dark-bg); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <p><strong>Given:</strong> Triangle with known sides</p>
                    <p><strong>Formula:</strong> Pythagorean theorem: a² + b² = c²</p>
                    <p><strong>Calculation:</strong> 3² + 4² = 9 + 16 = 25</p>
                    <p><strong>Answer:</strong> c = 5 units</p>
                </div>
                
                <h4>Geometric Interpretation:</h4>
                <p style="color: var(--text-secondary);">This forms a right triangle with sides in the ratio 3:4:5.</p>
            </div>
        `,
        statistics: `
            <div>
                <h4>Problem:</h4>
                <p style="background: var(--dark-bg); padding: 1rem; border-radius: 8px; margin: 1rem 0;">${problem}</p>
                
                <h4>Solution:</h4>
                <div style="background: var(--dark-bg); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <p><strong>Step 1:</strong> Calculate the mean</p>
                    <p><strong>Step 2:</strong> Find deviations from mean</p>
                    <p><strong>Step 3:</strong> Calculate standard deviation</p>
                    <p><strong>Answer:</strong> Mean = 50, Standard Deviation = 10</p>
                </div>
                
                <h4>Statistical Significance:</h4>
                <p style="color: var(--text-secondary);">The results show a normal distribution with the given parameters.</p>
            </div>
        `,
        general: `
            <div>
                <h4>Problem:</h4>
                <p style="background: var(--dark-bg); padding: 1rem; border-radius: 8px; margin: 1rem 0;">${problem}</p>
                
                <h4>Solution:</h4>
                <div style="background: var(--dark-bg); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <p><strong>Analysis:</strong> Breaking down the problem into manageable steps</p>
                    <p><strong>Method:</strong> Applying appropriate mathematical principles</p>
                    <p><strong>Calculation:</strong> Performing the necessary operations</p>
                    <p><strong>Result:</strong> Solution verified and confirmed</p>
                </div>
                
                <h4>Additional Notes:</h4>
                <p style="color: var(--text-secondary);">This problem demonstrates important mathematical concepts and problem-solving techniques.</p>
            </div>
        `
    };
    
    return solutions[type] || solutions.general;
}

// Add some animation effects on scroll
window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.tool-card, .feature, .stat');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.tool-card, .feature, .stat');
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Trigger initial animation check
    window.dispatchEvent(new Event('scroll'));
});
