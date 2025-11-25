//Create an array of css-styles (color, font size, alignment, underline etc.) Each element of the array is an object consisting of two properties: style name and style value, Write a function that accepts the style array and a text and puts out this text via document.write() in the <p></p> tags, adding the style attribute with all the styles in the array to the opening tag.

const stylearray = [
    {name: "color", value: "red"},
    {name: "font-size", value: "20px"},
    {name: "font-family", value: "sans-serif"},
    {name: "text-align", value: "center"},
    {name: "text-decoration", value: "underline"},
]

function writestyledtext(StyleSheet, text) {
    let styleString = StyleSheet.map(style => `${style.name}:${style.value};`).join("");
    const p = document.createElement("p");
    p.style.cssText = styleString;
    p.textContent = text;
    document.body.appendChild(p);
}

writestyledtext(stylearray, "Hello!This is my text!");

