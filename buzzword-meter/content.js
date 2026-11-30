const buzzwords = [
    "innovative",
    "dynamic",
    "fast-paced",
    "passionate",
    "collaborative",
    "strategic",
    "proactive",
    "driven",
    "results-oriented",
    "team player",
"next generation"
];

const text = document.body.innerText.toLowerCase();

let total = 0;

buzzwords.forEach(word => {
    const matches = text.match(
        new RegExp("\\b" + word + "\\b", "gi")
    );
    total += matches ? matches.length : 0;
});

const banner = document.createElement("div");

banner.textContent = "Buzzword Meter: " + total + " buzzwords found";

banner.style.cssText = `
    background: #1e3a8a;
    color: white;
    padding: 18px;
    text-align: center;
    font-size: 20px;
    font-weight: bold;
`;

document.body.prepend(banner);
