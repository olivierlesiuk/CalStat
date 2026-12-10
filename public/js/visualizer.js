import { translate, translateProductName } from "./locale.js";

// The visualizer replaces the placeholder inside #visualizer-stage.
// product is one product object from products.json.
// baseAmount is the current amount in g for food or ml for drinks.
// replay=true means a newly selected product should restart its entrance effect.
export function renderVisualizer(product, baseAmount, { replay = false } = {}) {
    const stage = document.querySelector("#visualizer-stage");
    if (!stage || !product) return;

    const replayButton = stage.querySelector("#replay-visualizer");
    [...stage.childNodes].forEach((child) => {
        if (child !== replayButton) child.remove();
    });
    const vesselContainer = document.createElement("div");
    vesselContainer.setAttribute("role", "img");
    vesselContainer.setAttribute("aria-label", translate("{product}, served in a {vessel}", {
        product: translateProductName(product),
        vessel: translate(product.vesselType)
    }));
    vesselContainer.classList.add(
        "vessel-container",
        `vessel-${product.vesselType}`
    );
    let liquidContainer = vesselContainer;

    switch (product.vesselType) {
        case "glass":
            vesselContainer.classList.add("shape-glass");
            break;
        case "mug": {
            vesselContainer.classList.add("shape-mug");
            const handle = document.createElement("div");
            handle.classList.add("mug-handle");
            const mugBody = document.createElement("div");
            mugBody.classList.add("mug-body");
            vesselContainer.append(handle, mugBody);
            liquidContainer = mugBody;
            break;
        }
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
            message.textContent = translate("This product has an unsupported vessel type.");
            if (replayButton) replayButton.disabled = true;
            stage.append(message);
            return;
        }
    }

    if (product.vesselType === "mug" || product.vesselType === "glass") {
        const liquid = document.createElement("div");
        liquid.classList.add("liquid-fill");
        if (replay) liquid.classList.add("liquid-rise");
        liquid.style.setProperty("--liquid-color", product.paletteColor);

        // Convert the serving amount into a 0-to-1 fill level for the CSS scaleY rule.
        const rawLevel = (baseAmount / 1000);
        const fillLevel = Math.min(Math.max(rawLevel, 0), 1);
        liquid.style.setProperty("--fill-level", String(fillLevel));
        liquidContainer.append(liquid);
    }

    if (replay && (product.vesselType === "mug" || product.vesselType === "glass")) {
        const stream = document.createElement("div");
        stream.classList.add("pour-stream");
        stream.style.setProperty("--liquid-color", product.paletteColor);
        // The stream is a stage child, before the clipped vessel, so it can start above the rim.
        stage.append(stream);
    }

    stage.append(vesselContainer);
}

function addFoodShape(container, product) {
    // TODO (M07 step 2): Use the serving amount to scale this dish shape, within the visual cap.
    const food = document.createElement("div");
    food.classList.add("dish-visualizer");
    food.textContent = translateProductName(product);
    food.style.setProperty("--liquid-color", product.paletteColor);
    container.append(food);
}
