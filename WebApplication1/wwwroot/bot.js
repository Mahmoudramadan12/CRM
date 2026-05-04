let step = 1;
let leadData = {
    lead_source: "manychat_real_estate",
    flow_version: "cp_realestate_v1",   
    confidence: "high",                 
    notes: ""
};

const questions = [
    "",
    "تمام، حضرتك المالك المباشر للعقار ولا وسيط؟",
    "حابب يكون في أنهي منطقة بالظبط؟",
    "ونوع الوحدة إيه؟ (شقة، فيلا، مكتب..)",
    "الميزانية في حدود كام تقريباً؟",
    "تشرفنا باسم حضرتك؟",
    "ممكن رقم الموبايل عشان نكلمك؟"
];

const fields = ["purpose", "lead_role", "area", "unit_type", "budget", "name", "phone"];

async function handleSend() {
    const input = document.getElementById('inputBox');
    const msg = input.value.trim();

    if (!msg) return;

    const currentField = fields[step - 1];

    if (currentField === "phone") {
        if (msg.length < 11 || isNaN(msg)) {
            appendMessage("CP Investments", "معلش الرقم ناقص أو فيه حاجة غلط، ممكن تكتبه تاني؟"); 
            return;
        }
    }

    appendMessage("أنا", msg);
    leadData[currentField] = msg;
    input.value = "";

    if ((currentField === "area" || currentField === "budget") &&
        (msg.includes("مش عارف") || msg.includes("أي مكان") || msg.includes("أي حاجة"))) {

        leadData.confidence = "low";
        setTimeout(() => {
            appendMessage("CP Investments", "ولا يهمك، لو لسه مش محدد التفاصيل عادي ابعتلي بس أقرب منطقة ليك."); 
        }, 400);
    }

    if (step < questions.length) {
        const delay = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
        setTimeout(() => {
            appendMessage("CP Investments", questions[step]);
            step++;
        }, delay);
    } else {
        setTimeout(() => {
            appendMessage("CP Investments", "تمام جداً، فريقنا هيراجع الطلب وهنكلم حضرتك في أقرب وقت."); 
            sendToApi();
        }, 1000);
        input.disabled = true;
    }
}

async function sendToApi() {
    try {
        await fetch('/leads', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(leadData)
        });
    } catch (e) {
        console.error("Error:", e);
    }
}

function appendMessage(sender, text) {
    const msgDiv = document.getElementById('messages');
    const newMsg = document.createElement('div');

    newMsg.className = sender === "CP Investments" ? "bot-msg" : "user-msg";
    newMsg.innerHTML = `<strong>${sender}:</strong> ${text}`;

    msgDiv.appendChild(newMsg);
    msgDiv.scrollTop = msgDiv.scrollHeight;
}

document.getElementById('inputBox').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});