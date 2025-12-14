import Decimal from './lib/decimal.mjs';


const mainDivElem = document.getElementById("mainDiv");

const resultElem = document.getElementById("result");
const input1Elem = document.getElementById("input1");
const input2Elem = document.getElementById("input2");
const backInput1Btn = document.getElementById("backInput1");
const backInput2Btn = document.getElementById("backInput2");
const lockInput1Btn = document.getElementById("lockInput1");
const lockInput2Btn = document.getElementById("lockInput2");

const acc01Radio = document.getElementById("acc01");
const acc02Radio = document.getElementById("acc02");
const acc03Radio = document.getElementById("acc03");
const accMaxRadio = document.getElementById("accMax");
const customAccInput = document.getElementById("customAcc");

const mode1Radio = document.getElementById("mode1");
const mode2Radio = document.getElementById("mode2");

const percentBtn = document.getElementById("percent");
const xSupNBtn = document.getElementById("xSupN");
const nRootNBtn = document.getElementById("nRoot");
const canselBtn = document.getElementById("cansel");

const oneOnXBtn = document.getElementById("1onX");
const xSquaredXBtn = document.getElementById("xSquared");
const squareRootBtn = document.getElementById("squareRoot");
const divBtn = document.getElementById("division");

const sevenBtn = document.getElementById("seven");
const eightBtn = document.getElementById("eight");
const nineBtn = document.getElementById("nine");
const multiBtn = document.getElementById("multiplication");

const fourBtn = document.getElementById("four");
const fiveBtn = document.getElementById("five");
const sixBtn = document.getElementById("six");
const minusBtn = document.getElementById("minus");

const oneBtn = document.getElementById("one");
const twoBtn = document.getElementById("two");
const threeBtn = document.getElementById("three");
const plusBtn = document.getElementById("plus");

const invertBtn = document.getElementById("invert");
const zeroBtn = document.getElementById("zero");
const dotBtn = document.getElementById("dot");
const calculateBtn = document.getElementById("calculate");

const resultChainElem = document.getElementById("resultChain");
const cleanHistoryBtn = document.getElementById("cleanHistory");
const saveHistoryBtn = document.getElementById("saveHistory");
const loadHistoryBtn = document.getElementById("loadHistory");
const openFile = document.getElementById("openFile");


let action = "";
let accuracy = "max";
const maxAccuracy = 15;
const maxLengthInput = 21;
const maxLengthResultView = 21;
let lockInput1 = false;
let lockInput2 = false;
let activeInputElement = null;
let number1 = null;
let number2 = null;
let lastResult = null;
let useLastResult = true;
let oneInputMode = true;
let number1Entered = false;
let percent = null;
let percentAction = "";
let resultChain = "";
let resultChainHistory = "";
let resultView;


calculateBtn.onclick = function () {
    if (oneInputMode) {
        if (number1Entered) {
            number2 = new Decimal(input1Elem.value.replace(",", "."));
        }
    }
    calculate();
}

function calculate() {
    let num1;
    let num2;
    let result;

    resultElem.style.fontSize = "28px";

    if (oneInputMode) {
        if (lastResult !== null && useLastResult) {
            num1 = lastResult;
            console.log("resultChain01: " + resultChain)
        } else {
            num1 = number1;
            resultChain = num1;
            resultChainElem.innerHTML = resultChain;
            console.log("resultChain02: " + resultChain)
        }
        num2 = number2;
        resultChain = resultChain + " " + action + " " + num2;
        resultChainElem.innerHTML = resultChain;
        console.log("resultChain03: " + resultChain)
        input1Elem.value = "";
        input1Elem.focus();
    } else {
        if (input1Elem.value !== "") {
            num1 = new Decimal(input1Elem.value.replace(",", "."));
        }
        if (input2Elem.value !== "") {
            num2 = new Decimal(input2Elem.value.replace(",", "."));
        }
        resultChain = num1 + " " + action + " " + num2;
    }

    if (action === "+") {
        result = num1.plus(num2);
    } else if (action === "-") {
        result = num1.minus(num2);
    } else if (action === "/") {
        if (num2.equals(0)) {
            resultElem.style.fontSize = "20px";
            resultElem.textContent = "Деление на ноль невозможно";
            return;
        }
        result = num1.dividedBy(num2);
    } else if (action === "*") {
        result = num1.times(num2);
    } else if (action === "1/x") {
        const num = new Decimal(1);
        result = num.dividedBy(num1);
    } else if (action === "x2") {
        result = num1.times(num1);
    } else if (action === "squareRoot") {
        result = num1.sqrt();
    } else if (action === "xSupN") {
        result = num1.pow(num2);
    } else if (action === "nRoot") {
        const n = new Decimal(1).dividedBy(num2);
        result = num1.pow(n);
    } else if (action === "percent") {
        percent = num1.times(num2.dividedBy(100));
        if (percentAction === "*") {
            console.log("step1: ");
            result = percent;
        } else if (percentAction === "+") {
            console.log("step2: ");
            result = num1.plus(percent);
        } else {
            console.log("step3: ");
            result = num1.minus(percent);
        }
        number1Entered = false;
    }
    console.log("result00: " + result);
    lastResult = result;
    resultView = getResultView(result);

    if (oneInputMode) {
        resultChainElem.innerHTML = resultChainHistory + resultChain + " =";
    } else {
        resultChainHistory = resultChainElem.innerHTML;
        resultChainHistory = resultChainHistory + resultChain + " =" + " " + "<span class=\"resultValue\">" + resultView + "</span>" + " " + "<br>";
        resultChainElem.innerHTML = resultChainHistory;
    }
    resultElem.textContent = resultView;
}

function getResultView(result) {
    let strResult = result.toString();
    if (result.isInteger()) {
        //для целых чисел
        if (strResult.length > 20) {
            result = result.toExponential(14);
            console.log("result01: " + result);
        }
    } else {
        //для дробных чисел
        if (result.lessThan(0)) {
            if (strResult.includes("e")) {
                result = result.toExponential(14);
                console.log("result02: " + result);
            } else {
                result = result.toFixed(getAccuracy());
                console.log("result03: " + result);
            }
        } else {
            if (strResult.includes("e")) {
                result = result.toExponential(14);
                console.log("result04: " + result);
            } else {
                let arr;
                strResult = result.toFixed(getAccuracy());
                if (strResult.length > maxLengthResultView) {
                    arr = strResult.split(".")
                    const wholePart = arr[0];
                    if (wholePart.length > 5 && wholePart.length < 17) {
                        result = result.toFixed(maxAccuracy - wholePart.length);
                        console.log("result05: " + result);
                    }
                } else {
                    strResult = result.toString();
                    arr = strResult.split(".");
                    const fractionalPart = arr[1];
                    if (fractionalPart.length > getAccuracy()) {
                        result = result.toFixed(getAccuracy());
                        console.log("result06: " + result);
                    }
                    console.log("result07: " + result);
                }
            }
        }
    }
    console.log(typeof result);
    return result;
}

function getAccuracy() {
    let result;
    const customAcc = customAccInput.value;
    if (customAcc !== null && customAcc !== "") {
        result = Number(customAcc);
        if (typeof result === 'number') {
            if (result >= 0 && result < maxAccuracy) {
                return result
            } else {
                return maxAccuracy;
            }
        } else {
            return maxAccuracy;
        }
    } else if (accuracy === "max") {
        return maxAccuracy;
    } else {
        return Number(accuracy);
    }
}

function calculateOneInputMode() {
    if (oneInputMode) {
        if (!number1Entered) {
            number1 = new Decimal(input1Elem.value.replace(",", "."));
            number1Entered = true;
            input1Elem.value = "";
        } else {
            if (input1Elem.value !== "") {
                number2 = new Decimal(input1Elem.value.replace(",", "."));
                calculate();
            }
        }
        useLastResult = true;
        input1Elem.focus();
    }
}

plusBtn.onclick = function () {
    action = "+";
    calculateOneInputMode();
}

minusBtn.onclick = function () {
    action = "-";
    calculateOneInputMode();
}

divBtn.onclick = function () {
    action = "/";
    calculateOneInputMode();
}

multiBtn.onclick = function () {
    action = "*";
    calculateOneInputMode();
}

oneOnXBtn.onclick = function () {
    action = "1/x";
    number1 = new Decimal(input1Elem.value.replace(",", "."));
    if (number1.equals(0)) {
        resultElem.style.fontSize = "20px";
        resultElem.textContent = "Деление на ноль невозможно";
        input1Elem.value = "";
        input1Elem.focus();
        return;
    }
    useLastResult = false;
    calculate();
}

xSquaredXBtn.onclick = function () {
    action = "x2";
    number1 = new Decimal(input1Elem.value.replace(",", "."));
    useLastResult = false;
    calculate();
}

squareRootBtn.onclick = function () {
    action = "squareRoot";
    number1 = new Decimal(input1Elem.value.replace(",", "."));
    useLastResult = false;
    calculate();
}

percentBtn.onclick = function () {
    if (oneInputMode) {
        if (number1Entered) {
            number2 = new Decimal(input1Elem.value.replace(",", "."));
            if (action === "+" || action === "*" || action === "-") {
                percentAction = action;
                useLastResult = false;
            }
        }
    } else {
        if (action === "+" || action === "*" || action === "-") {
            percentAction = action;
        }
    }
    action = "percent";
}

xSupNBtn.onclick = function () {
    action = "xSupN";
    if (oneInputMode) {
        number1 = new Decimal(input1Elem.value.replace(",", "."));
        number1Entered = true;
        input1Elem.value = "";
        useLastResult = false;
        input1Elem.focus();
    }
}

nRootNBtn.onclick = function () {
    action = "nRoot";
    if (oneInputMode) {
        number1 = new Decimal(input1Elem.value.replace(",", "."));
        number1Entered = true;
        input1Elem.value = "";
        useLastResult = false;
        input1Elem.focus();
    }
}

canselBtn.onclick = function () {
    input1Elem.value = "";
    input2Elem.value = "";
    resultElem.textContent = "0";
    if (lastResult !== null && oneInputMode) {
        let text = resultChainElem.innerHTML;
        resultChainHistory = text + " " + "<span class=\"resultValue\">" + resultView + "</span>" + " " + "<br>";
        resultChainElem.innerHTML = resultChainHistory;
    }
    lastResult = null;
    resultChain = "";
}

acc01Radio.onclick = function () {
    accuracy = "1";
    customAccInput.value = "";
}

acc02Radio.onclick = function () {
    accuracy = "2";
    customAccInput.value = "";
}

acc03Radio.onclick = function () {
    accuracy = "3";
    customAccInput.value = "";
}

accMaxRadio.onclick = function () {
    accuracy = "max";
    customAccInput.value = "";
}

customAccInput.onclick = function () {
    acc01Radio.checked = false;
    acc02Radio.checked = false;
    acc03Radio.checked = false;
    accMaxRadio.checked = false;
}

mode1Radio.onclick = function () {
    oneInputMode = true;
    input1Elem.value = "";
    input2Elem.value = "";
    input1Elem.focus();
    lockInput2 = true;
    input2Elem.style.backgroundColor = "#E3E8EB";
    lockInput2Btn.innerHTML = "&#128274;";
    input2Elem.disabled = true;
    lastResult = null;
    number1 = null;
    number2 = null;
    number1Entered = false;
    resultElem.textContent = "0";
}

mode2Radio.onclick = function () {
    oneInputMode = false;
    lockInput2 = false;
    input1Elem.focus();
    input2Elem.disabled = false;
    input2Elem.style.backgroundColor = "#fafbfb";
    lockInput2Btn.innerHTML = "&#128275;";
    lastResult = null;
    number1 = null;
    number2 = null;
    number1Entered = false;
    resultElem.textContent = "0";
}

backInput1Btn.onclick = function () {
    if (!lockInput1) {
        backInput(input1Elem);
    }
}

backInput2Btn.onclick = function () {
    if (!lockInput2) {
        backInput(input2Elem);
    }
}

//блокировка поля ввода
lockInput1Btn.onclick = function () {
    if (lockInput1) {
        input1Elem.disabled = false;
        input1Elem.readOnly = false;
        lockInput1 = false;
        lockInput1Btn.innerHTML = "&#128275;";
        input1Elem.style.backgroundColor = "#fafbfb";
    } else if (!lockInput2) {
        if (input1Elem.value === null || input1Elem.value === "") {
            input1Elem.disabled = true;
        } else {
            input1Elem.readOnly = true;
        }
        lockInput1 = true;
        input1Elem.style.backgroundColor = "#E3E8EB";
        lockInput1Btn.innerHTML = "&#128274;";
    }
}

//блокировка поля ввода
lockInput2Btn.onclick = function () {
    if (oneInputMode) {
        return;
    }
    if (lockInput2) {
        input2Elem.disabled = false;
        input2Elem.readOnly = false;
        lockInput2 = false;
        lockInput2Btn.innerHTML = "&#128275;";
        input2Elem.style.backgroundColor = "#fafbfb";
    } else if (!lockInput1) {
        if (input2Elem.value === null || input2Elem.value === "") {
            input2Elem.disabled = true;
        } else {
            input2Elem.readOnly = true;
        }
        lockInput2 = true;
        input2Elem.style.backgroundColor = "#E3E8EB";
        lockInput2Btn.innerHTML = "&#128274;";
    }
}

function setMode1() {
    oneInputMode = true;
    input2Elem.disabled = true;
    lockInput2 = true;
    input2Elem.style.backgroundColor = "#E3E8EB";
    lockInput2Btn.innerHTML = "&#128274;";
    activeInputElement = input1Elem;
    input1Elem.focus();
}

//Устанавливаем режим 1 при старте
setMode1();

function backInput(inputElem) {
    let result = inputElem.value;
    if (result !== null && result !== "") {
        result = result.substring(0, result.length - 1);
    }
    inputElem.value = result;
}

function setInput(number) {
    const inputElem = getActiveInputElementValue();
    if (inputElem !== null) {
        if ((inputElem === input1Elem && !lockInput1) || (inputElem === input2Elem && !lockInput2)) {
            let value = inputElem.value;
            if (value !== "0" && value.length < maxLengthInput) {
                inputElem.value = value + number;
                inputElem.focus();
            }
        }
    }
}

zeroBtn.onclick = function () {
    setInput("0");
}

oneBtn.onclick = function () {
    setInput("1");
}

twoBtn.onclick = function () {
    setInput("2");
}

threeBtn.onclick = function () {
    setInput("3");
}

fourBtn.onclick = function () {
    setInput("4");
}

fiveBtn.onclick = function () {
    setInput("5");
}

sixBtn.onclick = function () {
    setInput("6");
}

sevenBtn.onclick = function () {
    setInput("7");
}

eightBtn.onclick = function () {
    setInput("8");
}

nineBtn.onclick = function () {
    setInput("9");
}

dotBtn.onclick = function () {
    const inputElem = getActiveInputElementValue();
    if (inputElem === input1Elem || inputElem === input2Elem) {
        let result = inputElem.value;
        if (result !== "" && !result.includes(".") && !result.includes(",")) {
            if (inputElem === input1Elem && !lockInput1) {
                inputElem.value = result + ".";
                inputElem.focus();
            } else if (inputElem === input2Elem && !lockInput2) {
                inputElem.value = result + ".";
                inputElem.focus();
            }
        }
    }
}

invertBtn.onclick = function () {
    const inputElem = getActiveInputElementValue();
    if (inputElem === input1Elem || inputElem === input2Elem) {
        let value = inputElem.value;
        if (value !== "" && value !== "0") {
            if (value.startsWith("-")) {
                inputElem.value = value.substring(1, value.length);
            } else {
                inputElem.value = "-" + value;
            }
        }
    }
}

cleanHistoryBtn.onclick = function () {
    resultChainHistory = "";
    resultChainElem.innerHTML = resultChainHistory;
}

input1Elem.addEventListener("focus", () => {
    activeInputElement = input1Elem;
});

input1Elem.addEventListener("input", (event) => {
    const input = event.target;
    const value = input.value;
    input.value = value.replace(/[^0-9.,]/g, "");
});

input2Elem.addEventListener("focus", () => {
    activeInputElement = input2Elem;
});

//Блокировка ввода любых символов кроме цифр, точки и запятой
input2Elem.addEventListener("input", (event) => {
    const input = event.target;
    const value = input.value;
    input.value = value.replace(/[^0-9.,]/g, "");
});

customAccInput.addEventListener("focus", () => {
    activeInputElement = customAccInput;
});

function getActiveInputElementValue() {
    let result = null;

    if (activeInputElement !== null && (activeInputElement === input1Elem || activeInputElement === input2Elem || activeInputElement === customAccInput)) {
        result = activeInputElement;
    }
    return result;
}

//Обработка нажатий клавиатуры
document.addEventListener("keydown", (event) => {
    console.log('Key pressed:', event.key);
    const keyName = event.key;
    if (keyName === "Enter") {
        if (oneInputMode) {
            if (number1Entered) {
                number2 = new Decimal(input1Elem.value.replace(",", "."));
            }
        }
        calculate();
    }
});

document.addEventListener("keydown", (event) => {
    const keyName = event.key;
    if (keyName === "+") {
        action = "+";
        calculateOneInputMode();
    }
});

document.addEventListener("keydown", (event) => {
    const keyName = event.key;
    if (keyName === "-") {
        action = "-";
        calculateOneInputMode();
    }
});

document.addEventListener("keydown", (event) => {
    const keyName = event.key;
    if (keyName === "/") {
        action = "/";
        calculateOneInputMode();
    }
});

document.addEventListener("keydown", (event) => {
    const keyName = event.key;
    if (keyName === "*") {
        action = "*";
        calculateOneInputMode();
    }
});

document.addEventListener("keydown", (event) => {
    const keyName = event.key;
    if (keyName === "Escape") {
        const activeInput = getActiveInputElementValue();
        if (oneInputMode) {
            input1Elem.value = "";
            resultElem.textContent = "0";
            number1 = null;
            number2 = null;
            number1Entered = false;
            if (lastResult !== null) {
                let text = resultChainElem.innerHTML;
                resultChainHistory = text + " " + "<span class=\"resultValue\">" + resultView + "</span>" + " " + "<br>";
                resultChainElem.innerHTML = resultChainHistory;
                console.log("resultChain01: " + resultChainHistory)
            }
            lastResult = null;
        } else if ((activeInput === input1Elem && !lockInput1) || (activeInput === input2Elem && !lockInput2)) {
            activeInput.value = "";
            activeInput.focus();
        }
    }
});

//Блокировка ввода второй точки либо запятой
document.addEventListener("keydown", (event) => {
    const keyName = event.key;
    if (keyName === "." || keyName === ",") {
        const activeInput = getActiveInputElementValue();
        let value;
        if (activeInput === input1Elem) {
            value = input1Elem.value;
            if (value.includes(".") || value.includes(",")) {
                event.preventDefault();
            }
        } else if (activeInput === input2Elem) {
            value = input2Elem.value;
            if (value.includes(".") || value.includes(",")) {
                event.preventDefault();
            }
        }
    }
});

document.addEventListener("keydown", (event) => {
    const keyName = event.key;
    if (keyName === "Backspace") {
        const activeInput = getActiveInputElementValue();
        if (activeInput === input1Elem) {
            if (!lockInput1) {
                backInput(input1Elem);
            }
        } else if (activeInput === input2Elem) {
            if (!lockInput2) {
                backInput(input2Elem);
            }
        }
    }
});

//Переключение между окнами ввода
document.addEventListener("keydown", (event) => {
    const keyName = event.key;
    if (keyName === "Tab") {
        event.preventDefault();
        const activeInput = getActiveInputElementValue();
        if (activeInput === null) {
            input1Elem.focus();
        } else if (activeInput === input1Elem && !lockInput2) {
            input2Elem.focus();
        } else if (activeInput === input2Elem && !lockInput1) {
            input1Elem.focus();
        } else if (!lockInput2) {
            input2Elem.focus();
        } else if (!lockInput1) {
            input1Elem.focus();
        }
    }
});

//Добавление результата из истории в поле ввода двойным кликом
document.addEventListener("dblclick", (event) => {
    const text = event.target.innerText;
    const activeInput = getActiveInputElementValue();
    if (event.target.toString() === "[object HTMLSpanElement]" && !text.includes("=")) {
        activeInput.value = text;
        activeInput.focus();
    }
});

//Сохранение истории расчетов
saveHistoryBtn.onclick = function () {
    if (resultChainHistory !== "") {
        saveAndDownload(getFileName(), resultChainHistory);
    }
}

function saveAndDownload(filename, text) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

function getFileName() {
    let date = new Date().toLocaleDateString('en-CA');
    return `calculate_${date}`;
}

//Отключение поведения по умолчанию для перетаскивания файлов в окно
document.addEventListener('dragover', (event) => event.preventDefault())
document.addEventListener('drop', (event) => event.preventDefault())

mainDivElem.addEventListener("dragover", (event) => {
    //event.preventDefault();
    let file;
    console.log("file: " + event.dataTransfer)
    console.log("file: " + event.dataTransfer.files)
    file = event.dataTransfer.files[0]
    console.log("file: " + file)
})

loadHistoryBtn.onclick = function () {
    openFile.click();
}

openFile.addEventListener("input", (event) => {
    console.log("getFile01: " + event.dataTransfer)
    const reader = new FileReader();
    reader.readAsText(event.target.files[0]);
    reader.addEventListener("load", () => {
        resultChainHistory = reader.result;
        resultChainElem.innerHTML = resultChainHistory;
    })
    //изменияем значение для вызова события, при повторном открытии одного и того же файла подряд
    openFile.value = "";
})

