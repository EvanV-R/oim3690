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

const pattern = new RegExp(
    "\\b(" + buzzwords.join("|") + ")\\b", "gi"
);

const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT
);

const nodes = [];
const counts = {};

let node;

while ((node = walker.nextNode())) {
    if (!node.parentElement.closest(
        "script, style, textarea, input, button"
    ) && !banner.contains(node)) {
        nodes.push(node);
    }
}

nodes.forEach(node => {
    const text = node.textContent;
    const matches = [...text.matchAll(pattern)];

    if (!matches.length) return;

    const fragment = document.createDocumentFragment();
    let last = 0;

    matches.forEach(match => {
        fragment.append(text.slice(last, match.index));

        const mark = document.createElement("mark");
        mark.textContent = match[0];
        mark.style.backgroundColor = "#fef08a";
        mark.style.color = "#000";

        fragment.append(mark);

        const word = match[0].toLowerCase();
        counts[word] = (counts[word] || 0) + 1;

        last = match.index + match[0].length;
    });

    fragment.append(text.slice(last));
    node.replaceWith(fragment);
});

banner.textContent += " | " +
    Object.entries(counts)
        .map(([word, count]) => word + ": " + count)
        .join(" | ");
