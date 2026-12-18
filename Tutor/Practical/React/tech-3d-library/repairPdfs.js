import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const libraryDir = './public/library';
let repairedCount = 0;
let fakeFiles = [];

function processFolder(currentDir) {
  const items = fs.readdirSync(currentDir);

  for (const item of items) {
    const fullPath = path.join(currentDir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      processFolder(fullPath);
    } else if (item.toLowerCase().endsWith('.pdf')) {
      // 1. તપાસો કે ફાઇલની શરૂઆત "%PDF" થી થાય છે કે નહીં? (અસલી PDF ની ઓળખ)
      const buffer = Buffer.alloc(5);
      const fd = fs.openSync(fullPath, 'r');
      fs.readSync(fd, buffer, 0, 5, 0);
      fs.closeSync(fd);

      const header = buffer.toString('utf8');
      if (!header.startsWith('%PDF')) {
        // આ ફાઇલ અસલી PDF નથી (HTML કે ખાલી ફાઇલ છે)
        fakeFiles.push(fullPath);
        continue;
      }

      // 2. QPDF દ્વારા ફાઇલને રિપેર અને અનલોક કરો
      const tempPath = fullPath + '.fixed.pdf';
      try {
        execSync(`qpdf --decrypt --linearize "${fullPath}" "${tempPath}"`, { stdio: 'ignore' });
        // જૂની ફાઇલ હટાવીને રિપેર થયેલી નવી ફાઇલ મૂકો
        fs.unlinkSync(fullPath);
        fs.renameSync(tempPath, fullPath);
        repairedCount++;
        console.log(`🔧 રિપેર અને અનલોક થઈ: ${item}`);
      } catch (err) {
        if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
        console.log(`⚠️ રિપેર ન થઈ શકી (કદાચ યુઝર પાસવર્ડ છે): ${item}`);
      }
    }
  }
}

console.log('⏳ બધી PDF ફાઇલોની તપાસ અને રિપેરિંગ શરૂ થાય છે...');
processFolder(libraryDir);

console.log(`\n✅ કુલ ${repairedCount} PDF ફાઇલો રિપેર અને અનલોક થઈ ગઈ!`);
if (fakeFiles.length > 0) {
  console.log(`\n❌ નીચેની ${fakeFiles.length} ફાઇલો અસલી PDF નથી (વેબપેજ/કરપ્ટ ફાઇલ છે):`);
  fakeFiles.forEach((f) => console.log('   - ' + f));
}
