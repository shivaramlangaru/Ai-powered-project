function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
}

function analyzeCode() {
    const code = document.getElementById('codeInput').value;
    const resultDiv = document.getElementById('analysisResult');

    if (!code.trim()) {
        resultDiv.textContent = 'Please enter some code to analyze.';
        return;
    }

    let explanation = 'Code Analysis:\n\n';

    // Simple analysis based on keywords
    if (code.includes('console.log')) {
        explanation += '- Uses console.log() for output\n';
    }
    if (code.includes('function')) {
        explanation += '- Defines a function\n';
    }
    if (code.includes('let ') || code.includes('const ') || code.includes('var ')) {
        explanation += '- Declares variables\n';
    }
    if (code.includes('for ') || code.includes('while ')) {
        explanation += '- Contains loops for iteration\n';
    }
    if (code.includes('if ') || code.includes('else')) {
        explanation += '- Includes conditional statements\n';
    }
    if (code.includes('class ')) {
        explanation += '- Defines a class\n';
    }
    if (code.includes('return')) {
        explanation += '- Returns values from functions\n';
    }

    if (explanation === 'Code Analysis:\n\n') {
        explanation += 'No recognizable JavaScript patterns found. Please check your code syntax.';
    }

    resultDiv.textContent = explanation;
}

function debugCode() {
    const code = document.getElementById('codeInput').value;
    const resultDiv = document.getElementById('debugResult');

    if (!code.trim()) {
        resultDiv.textContent = 'Please enter some code to debug.';
        return;
    }

    let errors = [];
    let suggestions = [];

    // Simple syntax checks
    const lines = code.split('\n');
    lines.forEach((line, index) => {
        const trimmed = line.trim();
        if (trimmed.includes('console.log(') && !trimmed.includes(')')) {
            errors.push(Line ${ index + 1}: Missing closing parenthesis in console.log);
    suggestions.push('Add ) at the end of the console.log statement');
}
if (trimmed.startsWith('let ') || trimmed.startsWith('const ') || trimmed.startsWith('var ')) {
    if (!trimmed.includes('=')) {
        suggestions.push(Line ${ index + 1}: Variable declared but not assigned.Consider initializing it.);
}
        }
if (trimmed.includes('function ') && !trimmed.includes('{')) {
    errors.push(Line ${ index + 1}: Function declaration missing opening brace);
suggestions.push('Add { after function parameters');
        }
if (trimmed.includes('if ') && !trimmed.includes('{')) {
    errors.push(Line ${ index + 1}: If statement missing opening brace);
suggestions.push('Add { after if condition');
        }
    });

// Check for balanced braces
const openBraces = (code.match(/\{/g) || []).length;
const closeBraces = (code.match(/\}/g) || []).length;
if (openBraces !== closeBraces) {
    errors.push('Unbalanced braces: number of { does not match number of }');
    suggestions.push('Check that every { has a corresponding }');
}

let result = 'Debug Results:\n\n';
if (errors.length === 0) {
    result += 'No obvious errors detected. Your code looks syntactically correct!\n\n';
} else {
    result += 'Errors Found:\n';
    errors.forEach(error => result += - ${ error }\n);
    result += '\nSuggestions:\n';
    suggestions.forEach(suggestion => result += - ${ suggestion }\n);
}

resultDiv.innerHTML = result.replace(/\n/g, '<br>');
}

function generateExercise() {
    const difficulty = document.getElementById('difficulty').value;
    const resultDiv = document.getElementById('exerciseResult');

    const exerciseList = exercises[difficulty];
    const randomExercise = exerciseList[Math.floor(Math.random() * exerciseList.length)];

    resultDiv.innerHTML = `
        <div class="exercise">
            <strong>Problem:</strong><br>
            ${randomExercise.problem}<br><br>
            <strong>Hint:</strong><br>
            ${randomExercise.hint}<br><br>
            <strong>Sample Solution:</strong><br>
            <pre>${randomExercise.solution}</pre>
        </div>
    `;
}

function startTutorial() {
    const topic = document.getElementById('tutorialTopic').value;
    const resultDiv = document.getElementById('tutorialContent');

    const steps = tutorials[topic];

    let html = <h3>${topic.charAt(0).toUpperCase() + topic.slice(1)} Tutorial</h3>;
    steps.forEach((step, index) => {
        html += <div class="tutorial-step"><strong>Step ${index + 1}:</strong> ${step}</div>;
    });

    resultDiv.innerHTML = html;
}

// Show editor section by default
showSection('editor');