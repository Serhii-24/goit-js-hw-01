function getElementWidth(content, padding, border) {
    const elementContent = Number.parseInt(content);
    const elementPadding = Number.parseFloat(padding);
    const elementborder = Number.parseFloat(border);
    const totalElementWitth = elementContent + (elementPadding * 2) + (elementborder * 2);
    return totalElementWitth;
}

console.log(getElementWidth("50px", "8px", "4px")); // 74
console.log(getElementWidth("60px", "12px", "8.5px")); // 101
console.log(getElementWidth("200px", "0px", "0px")); // 200