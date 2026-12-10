# Nutrition Source Register

## Method

All values in `products.json` are stored per 100 g or 100 ml. Source links below are lookup paths; a query can return multiple product variants and is not itself proof that every stored value matches a specific current label. Values without a pinned exact record are representative estimates, rounded to the per-100 basis, and need label-level rechecking before a future nutrition-accuracy release. Package sizes, preparation, market, recipe, and product reformulation can change values. These are educational approximations, not medical or laboratory measurements.

USDA describes its Branded Foods dataset as label information from manufacturers and updates it monthly. Generic-food records use USDA Foundation, Survey, or SR Legacy data as appropriate. The app does not fetch these sources at runtime; product data remains static JSON.

- [USDA FoodData Central data types](https://fdc.nal.usda.gov/data-documentation)
- [USDA FoodData Central Branded Foods documentation](https://fdc.nal.usda.gov/GBFPD_Documentation)
- [USDA FoodData Central API and source guide](https://fdc.nal.usda.gov/api-guide)
- [FoodData Central search](https://fdc.nal.usda.gov/food-search)

## M09 Additions

| Product IDs | Nutrition reference |
|---|---|
| `starbucks-pike-place-240`, `starbucks-caffe-latte-240` | [Starbucks nutrition and menu](https://www.starbucks.com/menu/nutrition/); [USDA branded search: Pike Place coffee](https://fdc.nal.usda.gov/food-search?query=Starbucks%20Pike%20Place%20coffee); [USDA branded search: Caffe Latte](https://fdc.nal.usda.gov/food-search?query=Starbucks%20Caffe%20Latte) |
| `arizona-green-tea-500` | USDA Branded Foods record **FDC 2042392**, UPC `613008743734`, “ARIZONA, GREEN TEA WITH GINSENG AND HONEY”; [record search](https://fdc.nal.usda.gov/food-search?query=AriZona%20Green%20Tea%20Ginseng%20Honey). Stored values are normalized to 100 ml: 25 kcal, 6.67 g sugar, and 7.08 g carbohydrate. |
| `celsius-orange-355` | [CELSIUS product range](https://www.celsius.com/products/). The USDA query did not yield an exact CELSIUS Orange record; energy and caffeine values are estimates from the named product's package/reference values, not a confirmed FDC match. |
| `peach-mango-energy-drink-473` | Generic reference: [USDA search for sugar-free peach mango energy drink](https://fdc.nal.usda.gov/food-search?query=sugar-free%20peach%20mango%20energy%20drink). |
| `guayaki-yerba-mate-473` | [Yerba Madre energy range](https://yerbamadre.com/collections/yerba-mate-energy); [USDA branded search: Guayaki Yerba Mate](https://fdc.nal.usda.gov/food-search?query=Guayaki%20Yerba%20Mate%20Original) |
| `fanta-orange-330` | Coca-Cola [Fanta product information](https://www.coca-cola.com/us/en/brands/fanta); USDA Branded Foods record **FDC 1595632**, UPC `049000068641`; [record search](https://fdc.nal.usda.gov/food-search?query=Fanta%20Orange). Stored per 100 ml: 45 kcal and 12.6 g carbohydrate/sugar. |
| `dr-pepper-330` | USDA Branded Foods record **FDC 2109522**, UPC `078000003130`; [record search](https://fdc.nal.usda.gov/food-search?query=Dr%20Pepper%20soda). Stored per 100 ml: 42 kcal and 11.2 g carbohydrate/sugar. Caffeine is a rounded package-reference estimate. |
| `pepsi-zero-sugar-330` | PepsiCo [Product Facts](https://www.pepsicoproductfacts.com/); USDA Branded Foods record **FDC 1458533**, UPC `00012000018770`; [record search](https://fdc.nal.usda.gov/food-search?query=Pepsi%20Zero%20Sugar). |
| `mountain-dew-330`, `gatorade-zero-591` | PepsiCo [Product Facts](https://www.pepsicoproductfacts.com/); [USDA branded search: Mountain Dew](https://fdc.nal.usda.gov/food-search?query=Mountain%20Dew); [Gatorade Zero](https://fdc.nal.usda.gov/food-search?query=Gatorade%20Zero). |
| `mcdonalds-big-mac-215`, `mcdonalds-chicken-mcnuggets-96` | [McDonald's U.S. nutrition calculator](https://www.mcdonalds.com/us/en-us/about-our-food/nutrition-calculator.html); [USDA branded search: Big Mac](https://fdc.nal.usda.gov/food-search?query=McDonald%27s%20Big%20Mac); [Chicken McNuggets](https://fdc.nal.usda.gov/food-search?query=McDonald%27s%20Chicken%20McNuggets) |
| `flat-white-240`, `cafe-mocha-240` | [USDA search: flat white coffee](https://fdc.nal.usda.gov/food-search?query=flat%20white%20coffee); [cafe mocha](https://fdc.nal.usda.gov/food-search?query=cafe%20mocha) |
| `jasmine-green-tea-250`, `english-breakfast-tea-250` | [USDA search: jasmine green tea](https://fdc.nal.usda.gov/food-search?query=jasmine%20green%20tea%20brewed); [black tea](https://fdc.nal.usda.gov/food-search?query=black%20tea%20brewed) |
| `root-beer-330` | [USDA search: root beer](https://fdc.nal.usda.gov/food-search?query=root%20beer) |
| `pineapple-juice-250`, `cranberry-juice-cocktail-250`, `carrot-juice-250` | [USDA search: pineapple juice](https://fdc.nal.usda.gov/food-search?query=pineapple%20juice); [cranberry juice cocktail](https://fdc.nal.usda.gov/food-search?query=cranberry%20juice%20cocktail); [carrot juice](https://fdc.nal.usda.gov/food-search?query=carrot%20juice) |
| `lentil-soup-300`, `tomato-soup-300`, `vegetable-curry-rice-300`, `chicken-rice-bowl-300`, `macaroni-cheese-250` | [USDA search: lentil soup](https://fdc.nal.usda.gov/food-search?query=lentil%20soup); [tomato soup](https://fdc.nal.usda.gov/food-search?query=tomato%20soup); [vegetable curry with rice](https://fdc.nal.usda.gov/food-search?query=vegetable%20curry%20rice); [chicken and rice bowl](https://fdc.nal.usda.gov/food-search?query=chicken%20rice%20bowl); [macaroni and cheese](https://fdc.nal.usda.gov/food-search?query=macaroni%20and%20cheese) |
| `strawberries-100`, `orange-130`, `red-grapes-100`, `watermelon-100` | [USDA search: strawberries](https://fdc.nal.usda.gov/food-search?query=strawberries%20raw); [orange](https://fdc.nal.usda.gov/food-search?query=orange%20raw); [red grapes](https://fdc.nal.usda.gov/food-search?query=grapes%20red); [watermelon](https://fdc.nal.usda.gov/food-search?query=watermelon%20raw) |
| `carrot-raw-100`, `avocado-100`, `sweet-potato-baked-100`, `cucumber-100` | [USDA search: carrot](https://fdc.nal.usda.gov/food-search?query=carrot%20raw); [avocado](https://fdc.nal.usda.gov/food-search?query=avocado%20raw); [baked sweet potato](https://fdc.nal.usda.gov/food-search?query=sweet%20potato%20baked); [cucumber](https://fdc.nal.usda.gov/food-search?query=cucumber%20with%20peel%20raw) |
| `turkey-breast-roasted-100`, `lean-ground-beef-cooked-100`, `pork-tenderloin-roasted-100` | [USDA search: roasted turkey breast](https://fdc.nal.usda.gov/food-search?query=turkey%20breast%20roasted); [cooked lean ground beef](https://fdc.nal.usda.gov/food-search?query=lean%20ground%20beef%20cooked); [roasted pork tenderloin](https://fdc.nal.usda.gov/food-search?query=pork%20tenderloin%20roasted) |
| `plain-bagel-95`, `cinnamon-roll-100`, `blueberry-scone-100` | [USDA search: plain bagel](https://fdc.nal.usda.gov/food-search?query=plain%20bagel); [cinnamon roll with icing](https://fdc.nal.usda.gov/food-search?query=cinnamon%20roll%20icing); [blueberry scone](https://fdc.nal.usda.gov/food-search?query=blueberry%20scone) |
| `mayonnaise-15`, `ketchup-17`, `peanut-butter-32` | [USDA search: mayonnaise](https://fdc.nal.usda.gov/food-search?query=mayonnaise); [ketchup](https://fdc.nal.usda.gov/food-search?query=tomato%20ketchup); [peanut butter](https://fdc.nal.usda.gov/food-search?query=peanut%20butter) |
| `hummus-30`, `rice-cake-9`, `tortilla-chips-28` | [USDA search: hummus](https://fdc.nal.usda.gov/food-search?query=hummus); [plain rice cake](https://fdc.nal.usda.gov/food-search?query=rice%20cake%20plain); [tortilla chips](https://fdc.nal.usda.gov/food-search?query=tortilla%20chips) |
| `gummy-bears-30`, `jelly-beans-30`, `caramel-toffee-30` | [USDA search: gummy bears](https://fdc.nal.usda.gov/food-search?query=gummy%20bears); [jelly beans](https://fdc.nal.usda.gov/food-search?query=jelly%20beans); [caramel toffee](https://fdc.nal.usda.gov/food-search?query=caramel%20toffee) |
| `pepperoni-pizza-107` | [USDA search: pepperoni pizza](https://fdc.nal.usda.gov/food-search?query=pepperoni%20pizza) |

## Legacy Data Note

The first 50 products predate this register. Their macro values are now explicit in JSON and use representative nutrient values, but they have not been independently re-audited against a product-specific source in M09. Keep that distinction when updating nutrition data; do not treat the values as exact label declarations.
