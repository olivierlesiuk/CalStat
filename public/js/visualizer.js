// The visualizer replaces the placeholder inside #visualizer-stage.
// product is one product object from products.json.
// baseAmount is the current amount in g for food or ml for drinks.
// replay=true means a newly selected product should restart its entrance effect.
export function renderVisualizer(product, baseAmount, { replay = false } = {}) {
    const stage = document.querySelector("#visualizer-stage");
    if (!stage || !product) return;

    stage.replaceChildren();
    const vesselContainer = document.createElement("div");
    vesselContainer.setAttribute("role", "img");
    vesselContainer.setAttribute("aria-label", `${product.name}, served in a ${product.vesselType}`);
    vesselContainer.classList.add(
        "vessel-container",
        `vessel-${product.vesselType}`
    );

    switch (product.vesselType) {
        case "glass":
            vesselContainer.classList.add("shape-glass");
            break;
        case "mug":
            vesselContainer.classList.add("shape-mug");
            break;
        case "plate":
            vesselContainer.classList.add("shape-plate");
            addFoodShape(vesselContainer, product);
            break;
        case "bowl":
            vesselContainer.classList.add("shape-bowl");
            addFoodShape(vesselContainer, product);
            break;
        default: {
            const message = document.createElement("p");
            message.textContent = "This product has an unsupported vessel type.";
            stage.replaceChildren(message);
            return;
        }
    }

    if (product.vesselType === "mug" || product.vesselType === "glass") {
        const liquid = document.createElement("div");
        liquid.classList.add("liquid-fill");
        liquid.style.setProperty("--liquid-color", product.paletteColor);
        vesselContainer.append(liquid);
    }

    stage.append(vesselContainer);
}

function addFoodShape(container, product) {
    const food = document.createElement("div");
    food.classList.add("dish-visualizer");
    food.textContent = product.name;
    food.style.setProperty("--liquid-color", product.paletteColor);
    container.append(food);
}
