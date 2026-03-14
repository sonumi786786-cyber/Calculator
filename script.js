let expr = '';
let justEvaled = false;

function updateDisplay(val, ex) {
  document.getElementById('display').textContent = val || '0';
  document.getElementById('expr').textContent = ex || '\u00a0';
}

function calc(val) {
  if (val === 'AC') {
    expr = '';
    justEvaled = false;
    updateDisplay('0', '');
    return;
  }

  if (val === '=') {
    if (!expr) return;
    try {
      let evalExpr = expr.replace(/×/g, '*').replace(/÷/g, '/');
      let result = Function('"use strict"; return (' + evalExpr + ')')();
      result = Math.round(result * 1e10) / 1e10;
      updateDisplay(result, expr + ' =');
      expr = String(result);
      justEvaled = true;
    } catch {
      updateDisplay('Error', expr);
      expr = '';
    }
    return;
  }

  if (val === '%') {
    if (!expr) return;
    try {
      let result = Function('"use strict"; return (' + expr + ')')();
      result = Math.round((result / 100) * 1e10) / 1e10;
      expr = String(result);
      updateDisplay(result, '');
    } catch {}
    return;
  }

  const operators = ['+', '-', '*', '/'];

  if (justEvaled && !operators.includes(val)) {
    expr = '';
    justEvaled = false;
  }

  justEvaled = false;

  if (operators.includes(val)) {
    if (!expr) return;
    const last = expr[expr.length - 1];
    if (operators.includes(last)) {
      expr = expr.slice(0, -1);
    }
  }

  if (val === '.' && expr.split(/[\+\-\*\/]/).pop().includes('.')) return;

  expr += val;
  updateDisplay(expr, '');
}

document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') calc(e.key);
  else if (e.key === '+') calc('+');
  else if (e.key === '-') calc('-');
  else if (e.key === '*') calc('*');
  else if (e.key === '/') { e.preventDefault(); calc('/'); }
  else if (e.key === '%') calc('%');
  else if (e.key === '.') calc('.');
  else if (e.key === 'Enter' || e.key === '=') calc('=');
  else if (e.key === 'Backspace') {
    expr = expr.slice(0, -1);
    updateDisplay(expr || '0', '');
  }
  else if (e.key === 'Escape') calc('AC');
});