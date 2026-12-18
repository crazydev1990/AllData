# JavaScript Topic 2: Array.prototype.filter() Deep Dive

JavaScript માં **filter()** મેથડ નો ઉપયોગ એરે (Array) માંથી ચોક્કસ કન્ડિશન ના આધારે ડેટા ગાળવા (Filter કરવા) માટે થાય છે. આ મેથડ ઓરિજિનલ એરે માં કોઈ ફેરફાર કરતી નથી, પરંતુ એક નવો ફિલ્ટર થયેલો એરે રિટર્ન કરે છે.

## Engine & Memory Level Logic
1. **Call Stack**: જ્યારે આ મેથડ કોલ થાય છે ત્યારે તે કોલ સ્ટેક માં પોતાનો Execution Context ઉમેરે છે.
2. **Memory Heap**: તે ઓરિજિનલ એરે ને બદલ્યા વગર Memory Heap ની અંદર એક સાવ નવો એરે એલોકેટ કરે છે.
3. **Truthy/Falsy Evaluation**: દરેક એલિમેન્ટ માટે કન્ડિશન રન થાય છે, જો રિટર્ન ટ્રુ (`true`) આવે તો જ તે નવી આઇટમ ને નવા એરે માં પુશ કરે છે.

## 0-Level Pure English Code Example
```javascript
const numbers = [1, 2, 3, 4, 5];

const evenNumbers = numbers.filter(num => num % 2 === 0);

console.log(evenNumbers);
// Output: [2, 4]
```

## Official Documentation Link
[MDN Web Docs - Array.prototype.filter()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)
