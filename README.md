# india-land-units

How big is a bigha? Depends where you ask. In Assam it's 14,400 sq ft, in Rajasthan 27,225, and in the hills of Uttarakhand about 6,800.

This is a small table of those sizes, as CSV and JSON, so you don't have to collect them again for your own app or sheet.

- `units-by-state.csv`: bigha, katha, biswa, dhur, lessa
- `fixed-units.csv`: acre, guntha, cent, kanal, marla and others
- `land-units.json`: both in one file

## Please read this first

I could not find one official list for the whole country. These are the values people commonly use, and every row has a link to where it came from (mostly Wikipedia). The size can change from one district to the next, so the `same_everywhere` column says whether you can trust a number across the state.

Fine for a calculator or a rough idea. **Not fine for buying, selling or registering land.** For that, check the local land record.

Punjab and Haryana are left out of the state table on purpose, because the bigha sizes I found for them don't agree with each other. Kanal and marla are the safer units there. If your state is missing, I just didn't find a number I was comfortable with.

## Bigha

| State | Which one | sq ft | acre | Note |
|---|---|--:|--:|---|
| Assam |   | 14,400 | 0.331 |  |
| Bihar |   | 27,225 | 0.625 | Patna value. Bettiah, Chhapra and Hajipur use bigger ones, up to about 65,000 |
| Gujarat |   | 17,424 | 0.400 | Also written vigha |
| Himachal Pradesh |   | 8,712 | 0.200 | 5 to an acre |
| Jharkhand |   | 14,400 | 0.331 | Ranchi value. Many places follow the Bihar size instead |
| Madhya Pradesh |   | 12,000 | 0.276 |  |
| Rajasthan | pakka | 27,225 | 0.625 |  |
| Rajasthan | kaccha | 17,424 | 0.400 |  |
| Uttar Pradesh | pakka | 27,225 | 0.625 | Purvanchal. Often rounded to 27,000 |
| Uttar Pradesh | western UP | 6,806.25 | 0.156 | 9,075 is also used in places |
| Uttarakhand | hills | 6,806.25 | 0.156 |  |
| Uttarakhand | plains | 17,424 | 0.400 |  |
| West Bengal |   | 14,400 | 0.331 |  |

## Katha, biswa, dhur, lessa

| State | Unit | sq ft | Note |
|---|---|--:|---|
| Assam | katha | 2,880 | 720 in parts of lower Assam |
| Assam | lessa | 144 |  |
| Bihar | katha | 1,361.25 | Patna value. 720 to 3,267 across the state |
| Bihar | dhur | 68.06 | Patna value |
| Jharkhand | katha | 720 | Ranchi value |
| Madhya Pradesh | katha | 600 |  |
| Uttar Pradesh | biswa | 1,361.25 | Often rounded to 1,350 |
| West Bengal | katha | 720 |  |

## Other units

| Unit | sq ft | Note |
|---|--:|---|
| Square yard (gaj) | 9 |  |
| Cent / decimal | 435.6 | 100 to an acre. Called cent in the south, decimal in the east |
| Guntha | 1,089 | 40 to an acre |
| Marla | 272.25 | 20 to a kanal. 225 is also quoted in some cities |
| Kanal | 5,445 | 8 to an acre |
| Ground | 2,400 | Tamil Nadu, mostly Chennai |
| Ankanam | 72 | 72 around Nellore, but 36 around Tirupati |
| Acre | 43,560 |  |
| Hectare | 107,639.1 | 10,000 sq m |

## Using it

```js
import fs from "node:fs";

const { by_state } = JSON.parse(fs.readFileSync("land-units.json", "utf8"));
const assam = by_state.find((u) => u.state === "Assam" && u.unit === "bigha");

console.log(3 * assam.sq_ft); // 43200
```

If you just need to convert something once, there's a [land area converter](https://toolbench.in/tools/land-area-converter) that does it.

## Is your district different?

Open an issue with the district, the size, and where it's written (a government page or land record is best). I'll add it.

## License

CC BY 4.0. Use it for anything, just give credit with a link: "Land unit data by [Toolbench](https://toolbench.in)".
