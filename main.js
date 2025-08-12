let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

function updateProgress() {
	const progress = ((currentSlide + 1) / totalSlides) * 100;
	document.getElementById("progressBar").style.width = `${progress}%`;
}

function showSlide(n) {
	slides[currentSlide].classList.remove("active");
	currentSlide = (n + totalSlides) % totalSlides;
	slides[currentSlide].classList.add("active");
	document.getElementById("slideCounter").textContent =
		`${currentSlide + 1} / ${totalSlides}`;
	updateProgress();
}

function nextSlide() {
	showSlide(currentSlide + 1);
}

function prevSlide() {
	showSlide(currentSlide - 1);
}

document.getElementById("nextBtn").addEventListener("click", nextSlide);
document.getElementById("prevBtn").addEventListener("click", prevSlide);

// Keyboard navigation
document.addEventListener("keydown", (e) => {
	if (e.key === "ArrowRight") nextSlide();
	if (e.key === "ArrowLeft") prevSlide();
});

// Activity functions
function checkActivity1() {
	const selects = document.querySelectorAll(".answer-select");
	let correct = 0;
	const total = selects.length;

	selects.forEach((select) => {
		const parent = select.parentElement;
		if (select.value === select.dataset.correct) {
			parent.classList.remove("bg-red-100");
			parent.classList.add("bg-mint-100");
			correct++;
		} else if (select.value !== "") {
			parent.classList.remove("bg-mint-100");
			parent.classList.add("bg-red-100");
		}
	});

	const result = document.getElementById("activity1Result");
	result.classList.remove("hidden");

	if (correct === total) {
		result.className =
			"mt-6 p-6 rounded-2xl bg-mint-100 border-2 border-mint-500";
		result.innerHTML = `
            <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-mint-500 text-white rounded-full flex items-center justify-center">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                </div>
                <div>
                    <h4 class="font-semibold text-mint-800">🎉 Perfeito!</h4>
                    <p class="text-mint-700">Todas as respostas estão corretas!</p>
                </div>
            </div>
        `;
	} else {
		result.className =
			"mt-6 p-6 rounded-2xl bg-yellow-100 border-2 border-yellow-500";
		result.innerHTML = `
            <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-yellow-500 text-white rounded-full flex items-center justify-center">
                    <span class="font-bold">${correct}/${total}</span>
                </div>
                <div>
                    <h4 class="font-semibold text-yellow-800">Continue tentando!</h4>
                    <p class="text-yellow-700">Você acertou ${correct} de ${total} respostas.</p>
                </div>
            </div>
        `;
	}
}

function checkDeMorgan() {
	const inputs = ["deMorgan1", "deMorgan2", "deMorgan3", "deMorgan4"];
	let correct = 0;

	inputs.forEach((id) => {
		const input = document.getElementById(id);
		const value = input.value.trim().replace(/\s+/g, "");
		const expected = input.dataset.correct.replace(/\s+/g, "");

		if (value === expected) {
			input.classList.remove("border-red-500");
			input.classList.add("border-mint-500", "bg-mint-50");
			correct++;
		} else if (value !== "") {
			input.classList.remove("border-mint-500", "bg-mint-50");
			input.classList.add("border-red-500", "bg-red-50");
		}
	});

	const result = document.getElementById("deMorganResult");
	result.classList.remove("hidden");

	if (correct === inputs.length) {
		result.className =
			"mt-6 p-6 rounded-2xl bg-mint-100 border-2 border-mint-500";
		result.innerHTML = `
            <div class="text-center">
                <div class="w-16 h-16 bg-mint-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                </div>
                <h4 class="font-bold text-mint-800 text-lg mb-2">🎉 Excelente!</h4>
                <p class="text-mint-700">Você dominou as Leis de De Morgan!</p>
            </div>
        `;
	} else {
		result.className =
			"mt-6 p-6 rounded-2xl bg-sage-100 border-2 border-sage-500";
		result.innerHTML = `
            <h4 class="font-semibold text-sage-800 mb-4">📚 Respostas Corretas:</h4>
            <div class="grid md:grid-cols-2 gap-4">
                <div class="space-y-2">
                    <p class="text-sage-700"><strong>1.</strong> ¬p ∨ ¬q</p>
                    <p class="text-sage-700"><strong>2.</strong> ¬p ∧ ¬q</p>
                </div>
                <div class="space-y-2">
                    <p class="text-sage-700"><strong>3.</strong> p ∨ ¬q</p>
                    <p class="text-sage-700"><strong>4.</strong> ¬p ∧ q</p>
                </div>
            </div>
        `;
	}
}

function showAccessSolution() {
	document.getElementById("accessSolution").classList.remove("hidden");
}

function showVoteSolution() {
	document.getElementById("voteSolution").classList.remove("hidden");
}

// Simulator Variables
let simulatorP = true;
let simulatorQ = true;
let currentExpr = "p && q";

// Simulator Functions
function setP(value) {
	simulatorP = value;
	updateSimulatorDisplay();
	updateButtonStates();
}

function setQ(value) {
	simulatorQ = value;
	updateSimulatorDisplay();
	updateButtonStates();
}

function updateExpression() {
	currentExpr = document.getElementById("expressionSelect").value;
	updateSimulatorDisplay();
}

function updateButtonStates() {
	// Update P buttons
	const pTrue = document.getElementById("pTrue");
	const pFalse = document.getElementById("pFalse");

	if (pTrue && pFalse) {
		if (simulatorP) {
			pTrue.className =
				"px-4 py-2 bg-emerald-500 text-white rounded-lg font-medium transition-all duration-300 hover:bg-emerald-600";
			pFalse.className =
				"px-4 py-2 bg-gray-300 text-gray-700 rounded-lg font-medium transition-all duration-300 hover:bg-gray-400";
		} else {
			pTrue.className =
				"px-4 py-2 bg-gray-300 text-gray-700 rounded-lg font-medium transition-all duration-300 hover:bg-gray-400";
			pFalse.className =
				"px-4 py-2 bg-red-500 text-white rounded-lg font-medium transition-all duration-300 hover:bg-red-600";
		}
	}

	// Update Q buttons
	const qTrue = document.getElementById("qTrue");
	const qFalse = document.getElementById("qFalse");

	if (qTrue && qFalse) {
		if (simulatorQ) {
			qTrue.className =
				"px-4 py-2 bg-emerald-500 text-white rounded-lg font-medium transition-all duration-300 hover:bg-emerald-600";
			qFalse.className =
				"px-4 py-2 bg-gray-300 text-gray-700 rounded-lg font-medium transition-all duration-300 hover:bg-gray-400";
		} else {
			qTrue.className =
				"px-4 py-2 bg-gray-300 text-gray-700 rounded-lg font-medium transition-all duration-300 hover:bg-gray-400";
			qFalse.className =
				"px-4 py-2 bg-red-500 text-white rounded-lg font-medium transition-all duration-300 hover:bg-red-600";
		}
	}
}

function evaluateExpression(p, q, expr) {
	try {
		switch (expr) {
			case "p && q":
				return p && q;
			case "p || q":
				return p || q;
			case "!p":
				return !p;
			case "!(p && q)":
				return !(p && q);
			case "!(p || q)":
				return !(p || q);
			case "!p || !q":
				return !p || !q;
			case "!p && !q":
				return !p && !q;
			default:
				return false;
		}
	} catch (e) {
		return false;
	}
}

function getExpressionSymbol(expr) {
	const symbols = {
		"p && q": "p ∧ q",
		"p || q": "p ∨ q",
		"!p": "¬p",
		"!(p && q)": "¬(p ∧ q)",
		"!(p || q)": "¬(p ∨ q)",
		"!p || !q": "¬p ∨ ¬q",
		"!p && !q": "¬p ∧ ¬q",
	};
	return symbols[expr] || expr;
}

function getTip(expr, p, q, result) {
	const tips = {
		"p && q": result
			? "Conjunção é verdadeira quando AMBAS as proposições são verdadeiras!"
			: "Conjunção é falsa quando pelo menos uma proposição é falsa.",
		"p || q": result
			? "Disjunção é verdadeira quando pelo menos UMA proposição é verdadeira!"
			: "Disjunção só é falsa quando AMBAS as proposições são falsas.",
		"!p": result
			? "A negação de p é verdadeira porque p é falso."
			: "A negação de p é falsa porque p é verdadeiro.",
		"!(p && q)": result
			? "A negação da conjunção é verdadeira - nem ambas são verdadeiras!"
			: "A negação da conjunção é falsa porque ambas p e q são verdadeiras.",
		"!(p || q)": result
			? "A negação da disjunção é verdadeira porque ambas são falsas!"
			: "A negação da disjunção é falsa porque pelo menos uma é verdadeira.",
		"!p || !q": result
			? "Pelo menos uma das negações é verdadeira!"
			: "Ambas as negações são falsas.",
		"!p && !q": result
			? "Ambas as negações são verdadeiras!"
			: "Pelo menos uma das negações é falsa.",
	};
	return tips[expr] || "Experimente diferentes combinações!";
}

function updateSimulatorDisplay() {
	const pValueEl = document.getElementById("pValue");
	const qValueEl = document.getElementById("qValue");
	const resultEl = document.getElementById("result");
	const expressionEl = document.getElementById("currentExpression");
	const tipEl = document.getElementById("simulatorTip");

	if (!pValueEl || !qValueEl || !resultEl || !expressionEl || !tipEl) return; // Elements don't exist yet

	// Update values
	pValueEl.textContent = simulatorP ? "V" : "F";
	pValueEl.className = simulatorP
		? "text-2xl font-bold text-emerald-600"
		: "text-2xl font-bold text-red-600";

	qValueEl.textContent = simulatorQ ? "V" : "F";
	qValueEl.className = simulatorQ
		? "text-2xl font-bold text-emerald-600"
		: "text-2xl font-bold text-red-600";

	// Calculate result
	const result = evaluateExpression(simulatorP, simulatorQ, currentExpr);
	resultEl.textContent = result ? "V" : "F";
	resultEl.className = result
		? "text-4xl font-bold text-emerald-600"
		: "text-4xl font-bold text-red-600";

	// Update expression
	expressionEl.textContent = getExpressionSymbol(currentExpr);

	// Update tip
	tipEl.textContent = getTip(currentExpr, simulatorP, simulatorQ, result);
}

// Initialize
updateProgress();

// Initialize simulator when page loads
document.addEventListener("DOMContentLoaded", () => {
	setTimeout(() => {
		updateSimulatorDisplay();
		updateButtonStates();
	}, 500);
});
