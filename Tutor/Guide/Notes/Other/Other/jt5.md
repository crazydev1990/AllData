
🚀 JavaScript Mega Master Guide: Zero to Architect Level


📦 Module 1: Advanced Arrays & Data Methods


1. map(), filter(), reduce() & Chaining

• map(): એરેના દરેક એલિમેન્ટ પર લૂપ ફેરવી, તેમાં ફેરફાર કરીને તેટલી જ લંબાઈનો તદ્દન નવો એરે આપે છે [mozilla.org].
• filter(): આપેલી શરત (Condition) ચેક કરીને જે એલિમેન્ટ સાચો (Truthy) ઠરે તેને જ નવા એરેમાં રાખે છે [mozilla.org].
• reduce(): આખા એરેની બધી કિંમતોને accumulator (ગલ્લા) માં જોડીને એક સિંગલ ફાઇનલ વેલ્યુ રિટર્ન કરે છે [mozilla.org].
• Chaining: આ ત્રણેય મેથડ્સને એક જ લાઈનમાં ફેક્ટરી એસેમ્બલી લાઈનની જેમ લાઈનસર કનેક્ટ કરવાની રીત.
javascript
const numbers = [1, 2, 3, 4, 5];
const result = numbers
  .filter(num => num > 2)
  .map(num => num * 10)
  .reduce((acc, num) => acc + num, 0);
console.log(result); // Output: 120
Use code with caution.
🔗 Official Ref: MDN Array Methods

2. forEach() & Loop Control

એરેના દરેક એલિમેન્ટ પર લૂપ ફેરવીને ડાયરેક્ટ કોઈ એક્શન (જેમ કે પ્રિન્ટ કરવું) કરવા માટે વપરાય છે. આ કોઈ નવો એરે રિટર્ન નથી કરતું.
javascript
const fruits = ["Apple", "Banana"];
fruits.forEach((item, index) => {
    console.log(index + ": " + item);
});
Use code with caution.
🔗 Official Ref: MDN forEach

3. Object Transformations (Object.keys, values, entries, fromEntries)

• Object.keys(): ઓબ્જેક્ટના બધા હેડિંગ્સ/પ્રોપર્ટીના નામ (Keys) નો એરે આપે [mozilla.org].
• Object.values(): ઓબ્જેક્ટની અંદરના ડેટા/કિંમતો (Values) નો એરે આપે [mozilla.org].
• Object.entries(): ઓબ્જેક્ટને 2D એરે [[key, value]] માં ફેરવે [mozilla.org].
• Object.fromEntries(): 2D એરેને પાછો નોર્મલ ઓબ્જેક્ટ બનાવી દે [mozilla.org].
javascript
const user = { name: "Alex", age: 25 };
const entries = Object.entries(user);
console.log(entries); // [["name", "Alex"], ["age", 25]]
const backObj = Object.fromEntries(entries);
console.log(backObj); // { name: "Alex", age: 25 }
Use code with caution.
🔗 Official Ref: MDN Object

4. Mutability Controls (Object.freeze vs Object.seal)

• Object.freeze(): ઓબ્જેક્ટ સાવ જામી જાય. નવું એડ ના થાય, ડીલીટ ના થાય, વેલ્યુ બદલાય પણ નહીં [mozilla.org].
• Object.seal(): ઓબ્જેક્ટ સીલ થઈ જાય. નવું એડ કે ડીલીટ ના થાય, પણ જૂની વેલ્યુઝને અપડેટ કરી શકાય [mozilla.org].
javascript
const lock = { score: 10 };
Object.freeze(lock);
lock.score = 20; // Ignored silently
Use code with caution.
🔗 Official Ref: MDN Freeze

5. .flat() & Iterable Concept

• .flat(): મલ્ટિ-ડાયમેન્શનલ (Nested) એરેને તોડીને સાદો 1D એરે બનાવી દે છે [mozilla.org].
• Iterable: એવા ડેટા ટાઇપ્સ (જેમ કે Array, String) જેના પર ડાયરેક્ટ for...of લૂપ ચલાવી શકાય [mozilla.org].
javascript
const deepArr = [1, [2, [3]]];
console.log(deepArr.flat(Infinity)); // [1, 2, 3]
Use code with caution.
🔗 Official Ref: MDN Array Flat

6. Object to Primitive Conversion

જાવાસ્ક્રિપ્ટ જ્યારે ઓબ્જેક્ટને કોઈ સાદા ડેટા (String/Number) માં ફેરવે ત્યારે તે બેકએન્ડમાં Symbol.toPrimitive નો નિયમ ચેક કરે છે [mozilla.org].
javascript
const obj = {
    val: 42,
    [Symbol.toPrimitive](hint) {
        return hint === "string" ? `Value: ${this.val}` : this.val;
    }
};
console.log(+obj); // 42 (Number hint)
Use code with caution.
🔗 Official Ref: MDN Symbol.toPrimitive

🛠️ Module 2: Modern JavaScript (ES6+ Architecture)


1. Arrow Functions Lexical Binding

Arrow Functions ટૂંકા લખાય છે અને તેમની પાસે પોતાનું this નથી હોતું, તેઓ બહારના સ્કોપમાંથી this ઉધાર લે છે (Lexical Binding) [mozilla.org].
javascript
const calc = (a, b) => a + b;
Use code with caution.
🔗 Official Ref: MDN Arrow Functions

2. Spread Operator & Rest Parameter (...)

• Spread (...arr): એરે કે ઓબ્જેક્ટના કૌંસ તોડીને વેલ્યુઝને બહાર ફેલાવવા/કોપી કરવા વપરાય છે [mozilla.org].
• Rest (...args): ફંક્શન બ્રેકેટમાં બધી છૂટીછવાઈ કિંમતોને ભેગી કરીને એક એરે બનાવવા વપરાય છે.
javascript
const copy = [...[1, 2]]; // Spread
const sum = (...all) => all.length; // Rest
Use code with caution.
🔗 Official Ref: MDN Rest Parameters

3. Array & Object Destructuring

એરે કે ઓબ્જેક્ટની અંદરથી ડાયરેક્ટ વેરિએબલના નામે વેલ્યુ બહાર ખેંચવાની સ્માર્ટ રીત [mozilla.org].
javascript
const [x, y] = [10, 20];
const { name } = { name: "Alex" };
Use code with caution.
🔗 Official Ref: MDN Destructuring

4. Optional Chaining (?.)

જો ઓબ્જેક્ટની અંદર રહેલો બીજો ઓબ્જેક્ટ ગાયબ હોય, તો મોટી લાલ કલરની ક્રેશ એરર આપવાના બદલે શાંતિથી undefined આપીને કોડ સેફ રાખે છે [mozilla.org].
javascript
const client = { profile: null };
console.log(client.profile?.age); // undefined (No Crash)
Use code with caution.
🔗 Official Ref: MDN Optional Chaining

5. ES6 Modules (export, export default, import)

• Named Export (export): ફાઇલમાંથી બહુ બધી વસ્તુઓ બ્રેકેટ્સ {} નો ઉપયોગ કરીને મોકલવી [mozilla.org].
• Default Export (export default): ફાઇલમાંથી કોઈ ૧ જ મેઈન વસ્તુ મોકલવી (બ્રેકેટ્સ વગર ઇમ્પોર્ટ થાય) [mozilla.org].
javascript
// Inside services.js: export const age = 20; export default login;
// Inside app.js: import userLogin, { age } from './services.js';
Use code with caution.
🔗 Official Ref: MDN Modules

🧠 Module 3: Core Engine & Memory Architecture


1. Call Stack (Primitive, LIFO) & Memory Heap (Non-Primitive)

• Call Stack: બધા જ Primitive ડેટા સેવ કરે છે અને LIFO (Last In, First Out) ઓર્ડર પર ફંક્શન્સ રન કરે છે [mozilla.org].
• Memory Heap: બધા જ મોટા Non-Primitive ડેટા (Objects, Arrays) સેવ કરે છે [mozilla.org]. Stack માં માત્ર તેનો રેફરન્સ એડ્રેસ (Pointer) હોય છે [mozilla.org].
🔗 Official Ref: MDN Memory Management

2. Hoisting Mechanics (var, let, const, function)

• var હોઈસ્ટ થઈને સૌથી ઉપર જાય પણ વેલ્યુ ભૂલી જાય છે (undefined) [mozilla.org].
• let અને const ઉપર જાય છે પણ જ્યાં સુધી ડિક્લેર ન થાય ત્યાં સુધી લોક રહે છે, જેને Temporal Dead Zone (TDZ) કહેવાય [mozilla.org].
• નોર્મલ function આખેઆખું ઉપર હોઈસ્ટ થઈ જાય છે [mozilla.org].
🔗 Official Ref: MDN Hoisting

3. Scopes & Variable Shadowing

• Scopes: વેરિએબલ ક્યાં સુધી દેખાશે તેની હદ (Global, Local, Block, Script Scope) [mozilla.org].
• Shadowing: બહાર ગ્લોબલ વેરિએબલ હોય અને અંદર બ્લોકમાં એ જ નામનો નવો વેરિએબલ બનાવો, તો અંદરનો વેરિએબલ બહારના વેરિએબલને છુપાવી (Shadow) દે છે.
javascript
let val = "Global";
{
    let val = "Block"; // Shadows outer variable
    console.log(val); // "Block"
}
Use code with caution.
🔗 Official Ref: MDN Scope

4. Memory Leaks & Garbage Collection

જ્યારે કોઈ ડેટાનો ઉપયોગ પતી ગયો હોય છતાં બેકગ્રાઉન્ડમાં (જેમ કે કોઈ ભૂલી ગયેલું setInterval) મેમરી રોકી રાખે, તેને Memory Leak કહેવાય [mozilla.org]. Garbage Collector તેને સાફ ત્યારે જ કરી શકે જ્યારે વેરિએબલનો રેફરન્સ તૂટે (તેને null કરવામાં આવે) [mozilla.org].
🔗 Official Ref: JS Info Memory Management

⏳ Module 4: Asynchronous Flow & Concurrency Model


1. The Event Loop Architecture

જાવાસ્ક્રિપ્ટ એન્જિન બેકએન્ડમાં લાઈનો મેનેજ કરે છે [mozilla.org]:
• Microtask Queue (VIP લાઈન): આમાં Promises નો કોડ ઊભો રહે છે.
• Macrotask Queue (Normal લાઈન): આમાં setTimeout કે DOM ઇવેન્ટ્સ ઊભી રહે છે [mozilla.org].
• Event Loop: જ્યાં સુધી Call Stack અને VIP Microtask લાઈન સાવ ખાલી ન થાય [mozilla.org], ત્યાં સુધી તે નોર્મલ Macrotask લાઈનને હાથ પણ નથી લગાવતું.
🔗 Official Ref: MDN Event Loop

2. setTimeout vs setInterval

• setTimeout: આપેલા ટાઈમર પછી કોડ માત્ર ૧ જ વાર રન કરે [mozilla.org].
• setInterval: આપેલા સમયના અંતરે કોડ વારંવાર લૂપની જેમ ચલાવ્યા જ રાખે [mozilla.org].
🔗 Official Ref: MDN Timers

3. Callback Hell & Promise Chaining

• Callback Hell: એકની અંદર એક ઘણા બધા કોલબેક ફંક્શન્સ ઘૂસાડવાથી કોડ ત્રિકોણ (پિરામિડ) જેવો ગૂંચવાડાવાળો થઈ જાય છે.
• Promise Chaining: આ ગૂંચવાડાને દૂર કરવા માટે એક પ્રોમિસ પૂરો થાય પછી પાછો .then() લગાવીને સીધી લીટીમાં કોડ લખવાની રીત [mozilla.org].
🔗 Official Ref: MDN Using Promises

4. Async/Await & Stream Parsing

• async/await: પ્રોમિસ હેન્ડલ કરવાની સૌથી ક્લીન અને સાદી રીત [mozilla.org].
• Stream Parsing: જ્યારે fetch() સર્વર પરથી બાઈનરી ટુકડા (ReadableStream) લાવે છે [mozilla.org], ત્યારે await response.json() તે પોટલી ઓગાળીને માણસ વાંચી શકે તેવા JSON ઓબ્જેક્ટમાં ફેરવવા સુધી તેની રાહ જુએ છે [mozilla.org].
javascript
const load = async () => {
    const res = await fetch("https://dummyjson.com");
    const json = await res.json();
    console.log(json.title);
};
load();
Use code with caution.
🔗 Official Ref: MDN Fetch API

5. Promise Combinators

• Promise.all(): બધા પાસ થાય તો જ જવાબ મળે, એક ફેલ તો આખું ફેલ [mozilla.org].
• Promise.race(): પાસ હોય કે ફેલ, જે સૌથી સ્પીડમાં પહેલું આવે તે સિકંદર [mozilla.org].
• Promise.allSettled(): બધાનો ફાઇનલ પાસ/ફેલ સ્ટેટસ વાળો રિપોર્ટ કાર્ડ આપે [mozilla.org].
• Promise.any(): જે સૌથી પહેલું સક્સેસફુલ (resolve) થાય તેનો જવાબ લઈ લે [mozilla.org].
🔗 Official Ref: MDN Promise Combinators

🌐 Module 5: DOM & Browser Web APIs


1. DOM Traversal & Manipulation Methods

• Traversal: parentElement [mozilla.org], nextElementSibling [mozilla.org] દ્વારા HTML ના પપ્પા કે ભાઈ-બહેનના ટેગ પકડવા.
• Manipulation: createElement() [mozilla.org], appendChild() [mozilla.org], remove() [mozilla.org] દ્વારા લાઈવ વેબપેજના એલિમેન્ટ્સ બદલવા/ડીલીટ કરવા.
🔗 Official Ref: MDN DOM Document

2. Event Architecture & Propagation Flows

• Propagation: ઈવેન્ટ કેવી રીતે ટ્રાવેલ કરે છે. પહેલા બહારથી અંદર જાય (Capturing), પછી લિસ્ટમાં છેલ્લે નીચેથી પરપોટાની જેમ ઉપર આવે (Bubbling) [mozilla.org].
• Event Object (e): આમાં ઈવેન્ટની બધી માહિતિ જેમ કે e.target ક્યાં ક્લિક થઈ તે સ્ટોર હોય છે [mozilla.org].
🔗 Official Ref: MDN Event Introduction

3. Event Delegation Pattern

૧૦૦ લિસ્ટ આઈટમ્સ પર અલગ-અલગ લિસનર લગાવવાના બદલે, તેના મેઈન પપ્પા (<ul> ટેગ) પર માત્ર ૧ જ લિસનર લગાવીને ડાયનેમિકલી બધું કંટ્રોલ કરવાની સ્માર્ટ ટ્રીક.
javascript
// shoppingList.addEventListener("click", (e) => { if(e.target.tagName === "LI") ... })
Use code with caution.
🔗 Official Ref: JS Info Event Delegation

4. Isolated Browser Environments

• LocalStorage: ડેટા કાયમ માટે બ્રાઉઝરમાં સેવ રહે (5MB) [mozilla.org].
• SessionStorage: ટેબ બંધ કરો એટલે ડેટા સાફ થઈ જાય (5MB) [mozilla.org].
• Cookies: નાનો ડેટા (4KB) જે દરેક API સાથે સર્વર પર ઓટોમેટિક ટ્રાવેલ કરે છે [mozilla.org].
• Query String: URL ની પાછળ જતું લખાણ (જેમ કે ?search=shoes) [mozilla.org].
🔗 Official Ref: MDN Web Storage API

5. Shadow DOM & Code Strictness

• Shadow DOM: વેબપેજની અંદર એક અલગ સિક્રેટ રૂમ બનાવવો જેના HTML/CSS બહારના પેજથી તદ્દન સુરક્ષિત રહે છે.
• defer: HTML પેજ આખું લોડ થયા પછી જ સ્ક્રિપ્ટ રન કરવાનો એટ્રિબ્યુટ.
• "use strict";: જાવાસ્ક્રિપ્ટને કડક મોડમાં ચલાવી બધી છુપી ભૂલો પર લાલ એરર આપવી [mozilla.org].
🔗 Official Ref: MDN Strict Mode

6. MutationObserver

બ્રાઉઝરનો ઇન-બિલ્ટ જાસૂસ જે HTML નોડ્સ અને ટેક્સ્ટમાં થતા લાઈવ ચેન્જીસ પર વોચ રાખે છે [mozilla.org].
🔗 Official Ref: MDN MutationObserver

🏗️ Module 6: Advanced Design Patterns & OOP


1. Currying & Higher-Order Functions (HOF)

• Currying: એક સાથે પેરામીટર્સ આપવાના બદલે ફંક્શનની અંદર ફંક્શન add(a)(b) કરીને એક સમયે એક જ પેરામીટર આપવાની રીત.
• HOF: એવા ફંક્શન્સ જે પોતાની અંદર બીજા ફંક્શનને આર્ગ્યુમેન્ટ તરીકે સ્વીકારે [mozilla.org].
javascript
const curryAdd = a => b => a + b;
console.log(curryAdd(5)(10)); // 15
Use code with caution.
🔗 Official Ref: MDN First-class Functions

2. Closures & Lexical Scopes

• Lexical Scope: અંદરના ફંક્શનને બહારના પપ્પા ફંક્શનના બધા વેરિએબલ્સ દેખાય.
• Closure: બહારનું ફંક્શન રન થઈને પૂરું થઈ ગયા પછી પણ અંદરનું ફંક્શન તેની જૂની મેમરી સાચવી રાખે છે [mozilla.org].
🔗 Official Ref: MDN Closures

3. arguments & debugger;

• arguments: ફંક્શનમાં આવતા બધા આર્ગ્યુમેન્ટ્સનો ઇન-બિલ્ટ એરે જેવો ઓબ્જેક્ટ.
• debugger;: કોડને વચ્ચે લાઈવ રોકીને ઇન્સ્પેક્ટ કન્સોલમાં બ્રેકપોઇન્ટ મારવા માટે.
🔗 Official Ref: MDN Debugger

4. Prototypes & __proto__ Inheritance

• prototype: પાયાના ફંક્શનનો ગલ્લો જેમાં નવું ફીચર ઉમેરી શકાય [mozilla.org].
• __proto__: ઓબ્જેક્ટ્સ વચ્ચે બેકએન્ડ કનેક્શન કે લિંક બનાવીને વારસો (Inheritance) મેળવવો [mozilla.org].
javascript
const parent = { eats: true };
const child = { __proto__: parent };
console.log(child.eats); // true
Use code with caution.
🔗 Official Ref: MDN Prototype Chain

5. ES6 Classes, OOP & Generators

• Classes: ઓબ્જેક્ટ બનાવવાની ફેક્ટરીનો નકશો (extends, super).
• Generators (* & yield): પ્લે/પોઝ (Play/Pause) કરીને ટુકડે-ટુકડે વેલ્યુ રિટર્ન કરી શકે તેવું ફંક્શન [mozilla.org*].
🔗 Official Ref: MDN Classes

6. High-Frequency Stabilization (Debouncing & Throttling)

• Debouncing: યુઝર સતત ક્લિક કે ટાઈપ કરવાનું બંધ કરે (Pause લે) ત્યારે જ છેલ્લે ૧ વાર રન થાય.
• Throttling: પાગલની જેમ ગમે એટલી વાર બટન દબાવો, પણ કોડ માત્ર "દર ૨ સેકન્ડે ૧ જ વાર" ફિક્સ સમયે રન થશે.
🔗 Official Ref: JS Info Dev Debounce/Throttle

7. Memory Duplication (Shallow vs Deep Copy)

• Shallow Copy ({...obj}): ઉપર-ઉપરથી નવું બને, પણ અંદરનો Nested ઓબ્જેક્ટ જૂના ઓબ્જેક્ટ સાથે લિંક જ રહે છે.
• Deep Copy (JSON.parse(JSON.stringify(obj))): અંદરની તિજોરી સહિત બધું જ આખેઆખું ૧૦૦% નવું ઝેરોક્સ કરી નાખે છે.
