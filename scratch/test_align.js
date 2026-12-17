const fs = require('fs');
const path = require('path');

const html = `
<!DOCTYPE html>
<html>
<head>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@1,6..96,600&display=swap');
    body {
      background: #0d0614;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
      color: white;
    }
    .container {
      position: relative;
      font-family: 'Bodoni Moda', serif;
      font-style: italic;
      font-weight: 600;
      font-size: 7.2rem;
      line-height: 0.88;
      letter-spacing: -0.02em;
    }
    .line1 {
      color: #FFFFFF;
      letter-spacing: 0.05em;
      white-space: nowrap;
    }
    .line2 {
      color: #C4A1FF;
      letter-spacing: 0.04em;
      white-space: nowrap;
    }
    .botanical-overlay {
      position: absolute;
      /* We can adjust inset / top / left / width / height to test exact match */
      pointer-events: none;
    }
  </style>
</head>
<body>
  <div class="container" id="title">
    <div class="line1">ARYAN</div>
    <div class="line2">KELKAR.</div>
  </div>
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, 'test_align.html'), html);
console.log('test_align.html written');

