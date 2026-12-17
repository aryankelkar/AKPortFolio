const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: fs.createReadStream('C:/Users/aryan/.gemini/antigravity/brain/e7ebe58f-d59b-459f-9461-6a84e169d0de/.system_generated/logs/transcript_full.jsonl')
});

rl.on('line', (line) => {
  try {
    const obj = JSON.parse(line);
    if (obj.tool_calls) {
      for (const t of obj.tool_calls) {
        if (t.name === 'write_file' && t.args.Path && t.args.Path.includes('BotanicalBloom.tsx')) {
          console.log('Step', obj.step_index, 'wrote BotanicalBloom.tsx, length:', t.args.Content.length);
          if (obj.step_index < 7070) {
            fs.writeFileSync('scratch/BotanicalBloom_before7070.tsx', t.args.Content);
            console.log('Saved scratch/BotanicalBloom_before7070.tsx from step', obj.step_index);
          }
        }
      }
    }
  } catch(e){}
});

