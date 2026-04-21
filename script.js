const vals = {
  'tl-h': 50, 'tr-h': 50, 'br-h': 50, 'bl-h': 50,
  'tl-v': 50, 'tr-v': 50, 'br-v': 50, 'bl-v': 50,
};

const shape = document.getElementById('shape');
const cssOutput = document.getElementById('css-output');
const copyBtn = document.getElementById('copy-btn');

function update() {
  const { 'tl-h': tlH, 'tr-h': trH, 'br-h': brH, 'bl-h': blH,
          'tl-v': tlV, 'tr-v': trV, 'br-v': brV, 'bl-v': blV } = vals;

  shape.style.borderRadius =
    `${tlH}% ${trH}% ${brH}% ${blH}% / ${tlV}% ${trV}% ${brV}% ${blV}%`;

  cssOutput.textContent =
    `border-radius: ${tlH}% ${trH}% ${brH}% ${blH}% / ${tlV}% ${trV}% ${brV}% ${blV}%;`;

  document.getElementById('c-tl-h').textContent = `${tlH}%`;
  document.getElementById('c-tl-v').textContent = `${tlV}%`;
  document.getElementById('c-tr-h').textContent = `${trH}%`;
  document.getElementById('c-tr-v').textContent = `${trV}%`;
  document.getElementById('c-bl-h').textContent = `${blH}%`;
  document.getElementById('c-bl-v').textContent = `${blV}%`;
  document.getElementById('c-br-h').textContent = `${brH}%`;
  document.getElementById('c-br-v').textContent = `${brV}%`;

  history.replaceState(null, '',
    `#${tlH}.${trH}.${brH}.${blH}-${tlV}.${trV}.${brV}.${blV}`);
}

Object.keys(vals).forEach(id => {
  const input = document.getElementById(id);
  input.addEventListener('input', () => {
    vals[id] = Number(input.value);
    update();
  });
});

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(cssOutput.textContent).then(() => {
    copyBtn.textContent = 'Copied!';
    copyBtn.classList.add('copied');
    setTimeout(() => {
      copyBtn.textContent = 'Copy';
      copyBtn.classList.remove('copied');
    }, 2000);
  });
});

function loadFromHash() {
  const hash = location.hash.slice(1);
  const m = hash.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)-(\d+)\.(\d+)\.(\d+)\.(\d+)/);
  if (m) {
    const keys = ['tl-h', 'tr-h', 'br-h', 'bl-h', 'tl-v', 'tr-v', 'br-v', 'bl-v'];
    keys.forEach((key, i) => {
      const v = Math.min(100, Math.max(0, Number(m[i + 1])));
      vals[key] = v;
      document.getElementById(key).value = v;
    });
  }
  update();
}

loadFromHash();
