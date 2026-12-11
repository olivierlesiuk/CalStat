import { translate, translateProductName } from "./locale.js";

const FOOD_ICON_CODES = {
    "apple-with-skin-180": "1f34e",
    "oatmeal-berries-300": "oatmeal-berries",
    "banana-118": "1f34c",
    "steamed-broccoli-100": "1f966",
    "grilled-chicken-breast-150": "grilled-chicken-breast",
    "croissant-60": "1f950",
    "glazed-donut-65": "1f369",
    "olive-oil-15": "olive-oil",
    "butter-14": "1f9c8",
    "potato-chips-28": "potato-chips",
    "almonds-28": "1f95c",
    "milk-chocolate-40": "1f36b",
    "cheeseburger-215": "1f354",
    "french-fries-117": "1f35f",
    "greek-yogurt-berry-bowl-200": "yogurt-berries",
    "blueberries-100": "1fad0",
    "spinach-raw-100": "1f96c",
    "grilled-salmon-150": "salmon-fillet",
    "blueberry-muffin-113": "blueberry-muffin",
    "honey-21": "1f36f",
    "air-popped-popcorn-24": "1f37f",
    "dark-chocolate-40": "1f36b",
    "grilled-chicken-wrap-250": "1f32f",
    "vegetable-curry-rice-300": "1f35b",
    "chicken-rice-bowl-300": "chicken-rice-bowl",
    "macaroni-cheese-250": "mac-and-cheese",
    "strawberries-100": "1f353",
    "orange-130": "1f34a",
    "red-grapes-100": "1f347",
    "watermelon-100": "1f349",
    "carrot-raw-100": "1f955",
    "avocado-100": "1f951",
    "sweet-potato-baked-100": "1f360",
    "cucumber-100": "1f952",
    "turkey-breast-roasted-100": "turkey-breast",
    "lean-ground-beef-cooked-100": "ground-beef",
    "pork-tenderloin-roasted-100": "pork-tenderloin",
    "plain-bagel-95": "1f96f",
    "cinnamon-roll-100": "cinnamon-roll",
    "blueberry-scone-100": "blueberry-scone",
    "mayonnaise-15": "mayonnaise",
    "ketchup-17": "ketchup",
    "peanut-butter-32": "peanut-butter",
    "hummus-30": "hummus",
    "rice-cake-9": "1f358",
    "tortilla-chips-28": "tortilla-chips",
    "gummy-bears-30": "gummy-bears",
    "jelly-beans-30": "jelly-beans",
    "caramel-toffee-30": "caramel-toffee",
    "mcdonalds-big-mac-215": "1f354",
    "mcdonalds-chicken-mcnuggets-96": "chicken-nuggets",
    "pepperoni-pizza-107": "1f355"
};
const SOUP_PRODUCT_IDS = new Set([
    "chicken-noodle-soup-300",
    "zurek-soup-350",
    "chicken-ramen-soup-400",
    "lentil-soup-300",
    "tomato-soup-300"
]);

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
    const isSoup = SOUP_PRODUCT_IDS.has(product.id);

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
            addFoodShape(vesselContainer, product, baseAmount);
            break;
        case "bowl":
            vesselContainer.classList.add("shape-bowl");
            if (isSoup) {
                vesselContainer.classList.add("soup-bowl");
            } else {
                addFoodShape(vesselContainer, product, baseAmount);
            }
            break;
        default: {
            const message = document.createElement("p");
            message.textContent = translate("This product has an unsupported vessel type.");
            if (replayButton) replayButton.disabled = true;
            stage.append(message);
            return;
        }
    }

    if (product.vesselType === "mug" || product.vesselType === "glass" || isSoup) {
        const liquid = document.createElement("div");
        liquid.classList.add(isSoup ? "food-liquid-fill" : "liquid-fill");
        liquid.style.setProperty("--liquid-color", product.paletteColor);

        const fillLevel = isSoup
            ? getSoupFillLevel(product, baseAmount)
            : Math.min(Math.max(baseAmount / 1000, 0), 1);
        liquid.style.setProperty("--fill-level", String(fillLevel));
        liquidContainer.append(liquid);
    }

    let stream;
    if (replay && baseAmount > 0
        && (product.vesselType === "mug" || product.vesselType === "glass" || isSoup)) {
        stream = document.createElement("div");
        stream.classList.add("pour-stream");
        if (isSoup) stream.classList.add("pour-stream-soup");
        stream.style.setProperty("--liquid-color", product.paletteColor);
        // The stream is a stage child, before the clipped vessel, so it can start above the rim.
        stage.append(stream);
    }

    stage.append(vesselContainer);
    if (replay) startEntranceWhenVisible(stage, vesselContainer, stream);
}

function startEntranceWhenVisible(stage, vessel, stream) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const start = () => {
        if (!stage.contains(vessel)) return;
        vessel.querySelector(".liquid-fill")?.classList.add("liquid-rise");
        vessel.querySelector(".food-liquid-fill")?.classList.add("liquid-rise");
        vessel.querySelector(".dish-visualizer")?.classList.add("dish-enter");
        stream?.classList.add("pour-active");
    };

    if (!("IntersectionObserver" in window)) {
        start();
        return;
    }

    const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        start();
    }, { threshold: 0.15 });
    observer.observe(stage);
}

export function getFoodScale(product, baseAmount) {
    const defaultAmount = product.defaultServing.amount;
    if (baseAmount <= 0 || defaultAmount <= 0) return 0;
    return Math.min(Math.sqrt(baseAmount / defaultAmount), 1.5);
}

export function getSoupFillLevel(product, baseAmount) {
    const defaultAmount = product.defaultServing.amount;
    if (baseAmount <= 0 || defaultAmount <= 0) return 0;
    return Math.min(baseAmount / defaultAmount, 1);
}

function addFoodShape(container, product, baseAmount) {
    const iconCode = FOOD_ICON_CODES[product.id];
    if (!iconCode) {
        throw new Error(`No food illustration is configured for product "${product.id}".`);
    }

    const illustration = document.createElement("img");
    illustration.classList.add("dish-visualizer");
    illustration.src = `assets/food-icons/${iconCode}.svg`;
    illustration.alt = "";
    illustration.setAttribute("aria-hidden", "true");
    illustration.draggable = false;
    illustration.style.setProperty("--serving-scale", String(getFoodScale(product, baseAmount)));
    container.append(illustration);
}
