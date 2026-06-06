async function generateNotes() {

  let input =
    document.getElementById("user-input").value;

  let output =
    document.getElementById("output");

  let loading =
    document.getElementById("loading");

  if (input === "") {
    alert("Please enter some notes");
    return;
  }

  loading.style.display = "block";

  output.innerHTML = "";

  try {

    let response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",

        headers: {
          "Authorization":
            "Bearer YOUR_API_KEY_HERE",

          "Content-Type":
            "application/json"
        },

        body: JSON.stringify({

          model: "openai/gpt-3.5-turbo",

          messages: [
            {
              role: "user",

              content:
                `Summarize these notes in simple bullet points:\n${input}`
            }
          ]
        })
      }
    );

    let data = await response.json();

    let notes =
      data.choices[0].message.content;

    output.innerHTML = notes;

  }

  catch (error) {

    output.innerHTML =
      "Something went wrong.";

    console.log(error);
  }

  loading.style.display = "none";
}