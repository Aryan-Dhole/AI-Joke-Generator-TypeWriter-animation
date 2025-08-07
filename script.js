document.getElementById("generateBtn").addEventListener("click", async () => {
    const topic = document.getElementById("topicInput").value.trim();
    const output = document.getElementById("output");
    const spinner = document.getElementById("spinner");

    if (!topic) {
        output.innerHTML = `<span class="text-danger">Please enter a topic.</span>`;
        return;
    }

    output.innerHTML = "";
    spinner.style.display = "block";

    try {
        const response = await fetch("https://api.cohere.ai/v1/generate", {
            method: "POST",
            headers: {
                "Authorization": "Bearer ",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "command",
                prompt: `Tell me a clear, properly spaced short joke about "${topic}". Ensure all words are separated and punctuation is correct.`,
                max_tokens: 60,
                temperature: 0.8,
            })
        });

        const data = await response.json();

        const rawText = data.generations[0].text.trim();
        const cleanedText = rawText.replace(/\s+/g, ' ').replace(/(\r\n|\n|\r)/gm, '');

        output.innerHTML = "";
        typeWriterEffect(cleanedText);



    } catch (err) {
        output.innerHTML = `<span class="text-danger">Error: ${err.message}</span>`;
    } finally {
        spinner.style.display = "none";
    }
});

function typeWriterEffect(text, index = 0) {
    const output = document.getElementById("output");
    if (index < text.length) {
        output.innerHTML += text.charAt(index);
        setTimeout(() => typeWriterEffect(text, index + 1), 30);
    }
}





