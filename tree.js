const fs = require('fs/promises');
const path = require('path');

async function tree(dir, depth = Infinity, prefix = '') {
  if (depth < 0) return;
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch (err) {
    console.error(`Ошибка чтения директории ${dir}: ${err.message}`);
    return;
  }

  const lastIndex = entries.length - 1;
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const isLast = i === lastIndex;
    const pointer = isLast ? '└── ' : '├── ';
    console.log(prefix + pointer + entry.name);

    if (entry.isDirectory()) {
      const newPrefix = prefix + (isLast ? '    ' : '│   ');
      await tree(path.join(dir, entry.name), depth - 1, newPrefix);
    }
  }
}

function parseArgs() {
  const args = process.argv.slice(2);
  let dir = '.';
  let depth = Infinity;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--depth' || args[i] === '-d') {
      const d = args[i + 1];
      if (d && !isNaN(d)) {
        depth = Number(d);
        i++;
      } else {
        console.error('Ошибка: после --depth или -d нужно указать число.');
        process.exit(1);
      }
    } else {
      dir = args[i];
    }
  }

  return { dir, depth };
}

async function main() {
  const { dir, depth } = parseArgs();
  console.log(dir);
  await tree(dir, depth);
}

main();