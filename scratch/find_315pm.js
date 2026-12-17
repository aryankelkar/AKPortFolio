const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: fs.createReadStream('C:/Users/aryan/.gemini/antigravity/brain/e7ebe58f-d59b-459f-9461-6a84e169d0de/.system_generated/logs/transcript_full.jsonl')
});

rl.on('line', (line) => {
  try {
    const obj = JSON.parse(line);
    if (obj.step_index >= 7065 && obj.step_index <= 7075) {
      console.log('Step:', obj.step_index, obj.type, obj.source);
      if (obj.tool_calls) {
        obj.tool_calls.forEach(t => console.log('  Tool:', t.name, JSON.stringify(t.args).substring(0, 150)));
      }
    }
  } catch(e){}
});

