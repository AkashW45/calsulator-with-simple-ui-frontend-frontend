beforeEach(() => {
  // Set up the DOM with all required elements.
  document.body.innerHTML = `
    <div id="display">0</div>
    <button class="btn" data-value="1">1</button>
    <button class="btn" data-value="2">2</button>
    <button class="btn" data-value="3">3</button>
    <button class="btn" data-value="4">4</button>
    <button class="btn" data-value="5">5</button>
    <button class="btn" data-value="6">6</button>
    <button class="btn" data-value="7">7</button>
    <button class="btn" data-value="8">8</button>
    <button class="btn" data-value="9">9</button>
    <button class="btn" data-value="0">0</button>
    <button class="btn" data-value=".">.</button>
    <button class="operator" data-value="+">+</button>
    <button class="operator" data-value="-">-</button>
    <button class="operator" data-value="*">*</button>
    <button class="operator" data-value="/">/</button>
    <button id="equals">=</button>
    <button id="clear">C</button>
  `;

  // Reset module to ensure calculator state is fresh.
  jest.resetModules();
  require('./app');
});

test('displays entered number', () => {
  document.querySelector('.btn[data-value="5"]').click();
  expect(document.getElementById('display').textContent).toBe('5');

  document.querySelector('.btn[data-value="2"]').click();
  expect(document.getElementById('display').textContent).toBe('52');
});

test('handles decimal point input', () => {
  document.querySelector('.btn[data-value="5"]').click();
  document.querySelector('.btn[data-value="."]').click();
  document.querySelector('.btn[data-value="2"]').click();
  expect(document.getElementById('display').textContent).toBe('5.2');

  // Extra decimal point should be ignored.
  document.querySelector('.btn[data-value="."]').click();
  expect(document.getElementById('display').textContent).toBe('5.2');
});

test('performs addition and equals', () => {
  document.querySelector('.btn[data-value="2"]').click();
  document.querySelector('.operator[data-value="+"]').click();
  document.querySelector('.btn[data-value="3"]').click();
  document.getElementById('equals').click();
  expect(document.getElementById('display').textContent).toBe('5');
});

test('chained operators (10 - 2 * 3 = 24)', () => {
  document.querySelector('.btn[data-value="1"]').click();
  document.querySelector('.btn[data-value="0"]').click();
  document.querySelector('.operator[data-value="-"]').click();
  document.querySelector('.btn[data-value="2"]').click();
  document.querySelector('.operator[data-value="*"]').click();
  document.querySelector('.btn[data-value="3"]').click();
  document.getElementById('equals').click();
  expect(document.getElementById('display').textContent).toBe('24');
});

test('division by zero shows Error', () => {
  document.querySelector('.btn[data-value="5"]').click();
  document.querySelector('.operator[data-value="/"]').click();
  document.querySelector('.btn[data-value="0"]').click();
  document.getElementById('equals').click();
  expect(document.getElementById('display').textContent).toBe('Error');
});

test('clear button resets calculator', () => {
  document.querySelector('.btn[data-value="9"]').click();
  document.querySelector('.operator[data-value="+"]').click();
  document.querySelector('.btn[data-value="7"]').click();
  document.getElementById('clear').click();
  expect(document.getElementById('display').textContent).toBe('0');

  // Verify that state is fully reset.
  document.querySelector('.btn[data-value="1"]').click();
  document.querySelector('.btn[data-value="2"]').click();
  expect(document.getElementById('display').textContent).toBe('12');
});