// Pure proof rules and parser. Only the editor sees the raw command language.
// Arrays model theories as [operator, ...arguments]. A chain alternates vertices
// and edges (null for unlocked). Item triples are [vertex, singleUse, keyId].
(function (PY) {
  'use strict';

  const unlock = {
    a1: 101, r11: 102, r12: 102, r13: 102, r21: 202, r22: 205, r23: 205,
    a2: 301, as: 303, r31: 303, r32: 306, r33: 306, a3: 401,
    r41: 403, r42: 403, r43: 403, r44: 410, a4: 501, r51: 504, r52: 507,
    r53: 512, r54: 515, r55: 519, r56: 521, a5: 612, r61: 613
  };
  const position = id => PY.levels[id].chapter * 100 + PY.levels[id].level;

  function available(id) {
    const n = position(id);
    return Object.keys(unlock).filter(name =>
      n >= unlock[name] &&
      !(name === 'r11' && n >= 606 && n <= 608) &&
      !(name === 'a3' && n >= 609 && n <= 610));
  }

  class InvalidStep extends Error {
    constructor(code, data) {
      super(code);
      this.code = code;
      this.data = data;
    }
  }
  function check(ok, code = 'syntax', data) {
    if (!ok) throw new InvalidStep(code, data);
  }

  // A decision diagram and a one-use-key search can still be exponential.
  // Bound actual work, not the number of variables or keys. Exhaustion
  // rejects the input and never counts as a negative mathematical result.
  function workMeter() {
    let remaining = 2 ** 20;
    return (cost) => {
      remaining -= cost;
      check(remaining >= 0, 'limit');
    };
  }

  // Split only at separators outside all nested arguments.
  function parts(s) {
    if (s === '') return [];
    const close = {'(': ')', '[': ']', '{': '}', '<': '>'};
    const stack = [], out = [];
    let from = 0;
    for (let i = 0; i < s.length; ++i) {
      const c = s[i];
      if (close[c]) stack.push(close[c]);
      else if (')]}>'.includes(c)) check(stack.pop() === c);
      else if (c === ',' && !stack.length) {
        check(i > from);
        out.push(s.slice(from, i));
        from = i + 1;
      }
    }
    check(!stack.length && from < s.length);
    out.push(s.slice(from));
    return out;
  }
  function inside(s, pair) {
    check(s[0] === pair[0] && s.at(-1) === pair[1]);
    return parts(s.slice(1, -1));
  }
  function call(s) {
    const match = /^([A-Za-z0-9.]+)\((.*)\)$/.exec(s);
    check(match);
    return [match[1], match[2]];
  }
  function count(args, min, max = min) {
    check(args.length >= min && args.length <= max);
  }
  function number(s, positive = false) {
    check(/^\d+$/.test(s) && Number.isSafeInteger(+s) && (!positive || +s > 0));
    return +s;
  }
  function flag(s) {
    if (['true', '1', 't', 'T'].includes(s)) return true;
    check(['false', '0', 'f', 'F'].includes(s));
    return false;
  }

  // Constants 0,1,...; w is -1 and x(n) is -1-n. Number sets and chain
  // vertices intentionally use different comparison orders in the original.
  function vertex(s, n) {
    if (s === 'w' || s === 'W' || s === 'ω') return -1;
    const m = /^x\((\d+)\)$/.exec(s);
    if (!m) return number(s);
    check(n >= 400, 'unavailable');
    const x = -1 - number(m[1], true);
    check(Number.isSafeInteger(x));
    return x;
  }
  const vText = x => x >= 0 ? String(x) : x === -1 ? 'w' : 'x(' + (-1 - x) + ')';
  const vCompare = (a, b) => (a < 0) - (b < 0) || Math.abs(a) - Math.abs(b);
  const setGroup = x => x < -1 ? 0 : x === -1 ? 2 : 1;
  const vSet = xs => [...new Set(xs)].sort((a, b) =>
    setGroup(a) - setGroup(b) || Math.abs(a) - Math.abs(b));
  const itemCompare = (a, b) => vCompare(a[0], b[0]) || a[1] - b[1] || a[2] - b[2];
  const concrete = x => x >= -1;
  const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  function parseChain(s, n) {
    const raw = s.split('-');
    check(raw.length % 2 === 1);
    return raw.map((field, i) => {
      if (i % 2 === 0) return vertex(field, n);
      if (field === '') return null;
      check(n >= 200, 'unavailable');
      const m = /^[Ll]\((\d+)\)$/.exec(field);
      check(m);
      return number(m[1]);
    });
  }
  function parseMap(s, n) {
    check(n >= 200, 'unavailable');
    const items = [];
    for (const entry of inside(s, '<>')) {
      const pair = entry.split('~');
      count(pair, 2);
      const v = vertex(pair[0], n);
      const keys = inside(pair[1], '{}');
      // Empty image on the board denotes a vertex without keys.
      for (const key of keys) {
        const m = /^[Kk](\*?)\((\d+)\)$/.exec(key);
        check(m);
        items.push([v, m[1] === '*' ? 1 : 0, number(m[2])]);
      }
    }
    return items.sort(itemCompare);
  }
  function parseLevel(s, n) {
    // The original accepts [{...},<...>], {...},<...> or bare chains.
    if (!s.startsWith('[') && !s.startsWith('{'))
      return [parts(s).map(a => parseChain(a, n)), []];
    const args = s.startsWith('[') ? inside(s, '[]') : parts(s);
    count(args, 1, 2);
    const chains = inside(args[0], '{}').map(a => parseChain(a, n));
    return [chains, args.length === 2 ? parseMap(args[1], n) : []];
  }

  const opposite = {beatable: 'unbeatable', unbeatable: 'beatable', in: 'out', out: 'in'};
  const graph = t => t[0] === 'beatable' || t[0] === 'unbeatable';
  const membership = t => t[0] === 'in' || t[0] === 'out';
  const quantified = t => t[0] === 'any' || t[0] === 'exist';
  const logical = op => ['and', 'or', 'not', 'imp'].includes(op);

  function theory(s, ctx) {
    const {n, state} = ctx;
    ctx.spend(s.length);
    let [op, arg] = call(s);
    if (op === 'bt') op = 'beatable';
    if (op === 'ubt') op = 'unbeatable';
    if (op === 'beatable' || op === 'unbeatable') {
      check(op === 'beatable' || n >= 300, 'unavailable');
      return [op, ...parseLevel(arg, n)];
    }
    const args = parts(arg);
    if (op === 'in' || op === 'out') {
      check(n >= 400, 'unavailable');
      count(args, 2);
      return [op, vertex(args[0], n), vSet(inside(args[1], '{}').map(a => vertex(a, n)))];
    }
    if (logical(op)) {
      check(n >= 500, 'unavailable');
      count(args, op === 'not' ? 1 : 2);
      return [op, ...args.map(a => theory(a, ctx))];
    }
    if (op === 'any' || op === 'exist') {
      check(n >= 515, 'unavailable');
      count(args, 2);
      const v = vertex(args[0], n);
      check(!concrete(v), 'variable');
      return [op, v, theory(args[1], ctx)];
    }
    if (op === 'op' || op === 'operand') {
      check(n >= 500, 'unavailable');
      count(args, 1, 2);
      const source = theory(args[0], ctx);
      const k = number(args[1] ?? '1', true);
      check(logical(source[0]), 'type');
      check(k < source.length, 'index');
      return source[k];
    }
    if (op === 'scope') {
      check(n >= 515, 'unavailable');
      count(args, 1);
      const source = theory(args[0], ctx);
      check(quantified(source), 'type');
      return source[2];
    }
    if (op === 'goal') {
      count(args, 0);
      return theory(PY.levels[state.id].goal, ctx);
    }
    if (op === 'step') {
      count(args, 1);
      // This copies an expression, not a deduction. It may copy the text
      // of a closed branch, but no inference can use that branch as fact.
      return readStep(ctx, resolveNumber(state, arg));
    }
    check(false);
  }

  function chainCompare(a, b) {
    if (a.length !== b.length) return a.length - b.length;
    for (let i = 0; i < a.length; ++i) {
      if (a[i] === b[i]) continue;
      if (i % 2 === 0) return vCompare(a[i], b[i]);
      return a[i] === null ? -1 : b[i] === null ? 1 : a[i] - b[i];
    }
    return 0;
  }
  function normalize(c) {
    const reverse = [...c].reverse();
    return chainCompare(c, reverse) <= 0 ? c : reverse;
  }
  function chainText(chain) {
    return chain.map((v, i) => i % 2 === 0 ? vText(v) : v === null ? '' : 'L(' + v + ')').join('-');
  }
  function mapText(items) {
    const groups = new Map();
    for (const [v, single, m] of items) {
      if (!groups.has(v)) groups.set(v, []);
      groups.get(v).push((single ? 'K*(' : 'K(') + m + ')');
    }
    return '<' + [...groups].map(([v, keys]) => vText(v) + '~{' + keys.join(',') + '}').join(',') + '>';
  }
  function print(t, canonical = false) {
    let content;
    if (graph(t)) {
      const chains = canonical ? t[1].map(normalize).sort(chainCompare) : t[1];
      const items = t[2].length ? ',' + mapText(t[2]) : '';
      content = '[{' + chains.map(chainText).join(',') + '}' + items + ']';
    } else if (membership(t)) {
      content = vText(t[1]) + ',{' + t[2].map(vText).join(',') + '}';
    } else if (quantified(t)) {
      content = vText(t[1]) + ',' + print(t[2], canonical);
    } else {
      content = t.slice(1).map(x => print(x, canonical)).join(',');
    }
    return t[0] + '(' + content + ')';
  }
  const same = (a, b) => print(a, true) === print(b, true);

  // Vertices and labels are interleaved, so only even indices are vertices.
  const vertices = c => c.filter((_, i) => i % 2 === 0);
  const unlocked = c => c.every((v, i) => i % 2 === 0 || v === null);
  function road(c, a, b) {
    check(unlocked(c), 'key');
    check((c[0] === a && c.at(-1) === b) || (c[0] === b && c.at(-1) === a), 'chain');
  }
  function subchain(child, parent) {
    function direct(chain) {
      for (let i = 0; i <= parent.length - chain.length; i += 2)
        if (chain.every((x, j) => x === parent[i + j])) return true;
      return false;
    }
    return direct(child) || direct([...child].reverse());
  }
  function graphVertices(chains, items) {
    return [...chains.flatMap(vertices), ...items.map(item => item[0])];
  }

  // Axiom 5. Every reached vertex is still accessible along unlocked edges.
  // Saturate free paths and permanent keys first. A spendable key creates
  // one branch per remaining boundary edge. Equal states share the search.
  function beatable(chains, items) {
    const spend = workMeter();
    check(graphVertices(chains, items).every(concrete), 'variable');
    const edges = [];
    for (const c of chains)
      for (let i = 1; i < c.length; i += 2) edges.push([c[i - 1], c[i + 1], c[i]]);
    // Optimistic reachability treats every collected key as permanent.
    // If even that cannot reach the finish, no key-spending search is needed.
    function close(visited, unlimited) {
      const permanent = new Set();
      let oldSize;
      do {
        spend(edges.length + items.length + 1);
        oldSize = visited.size;
        for (const [v, single, k] of items)
          if ((unlimited || !single) && visited.has(v)) permanent.add(k);
        for (const [u, v, k] of edges) {
          if (k !== null && !permanent.has(k)) continue;
          if (visited.has(u)) visited.add(v);
          if (visited.has(v)) visited.add(u);
        }
      } while (!visited.has(-1) && visited.size !== oldSize);
      return visited.has(-1);
    }
    if (!close(new Set([0]), true)) return false;
    if (!items.some(item => item[1])) return true;
    const seen = new Set();
    const todo = [[new Set([0]), new Map()]];
    while (todo.length) {
      const [visited, spent] = todo.pop();
      if (close(visited, false)) return true;
      const signature = JSON.stringify([vSet(visited), [...spent].sort((a, b) => a[0] - b[0])]);
      if (seen.has(signature)) continue;
      seen.add(signature);
      const supply = new Map();
      for (const [v, single, k] of items) {
        if (single && visited.has(v)) supply.set(k, (supply.get(k) || 0) + 1);
      }
      const frontier = new Set();
      for (const [u, v, k] of edges) {
        if (visited.has(u) === visited.has(v)) continue;
        const used = spent.get(k) || 0;
        const choice = (visited.has(u) ? v : u) + ':' + k;
        if (!frontier.has(choice) && used < (supply.get(k) || 0)) {
          spend(8 + visited.size + spent.size);
          frontier.add(choice);
          todo.push([new Set(visited).add(u).add(v), new Map(spent).set(k, used + 1)]);
        }
      }
    }
    return false;
  }

  // Rule 4.3 permits changing any subset of occurrences in an atomic
  // conclusion. A perfect matching handles reordering and duplicates without
  // enumerating permutations of a multiset.
  function matches(xs, ys, compatible) {
    if (xs.length !== ys.length) return false;
    const spend = workMeter();
    const owner = ys.map(() => -1);
    function connect(i, seen) {
      for (let j = 0; j < ys.length; ++j) {
        spend(1);
        if (seen.has(j) || !compatible(xs[i], ys[j])) continue;
        seen.add(j);
        if (owner[j] === -1 || connect(owner[j], seen)) {
          owner[j] = i;
          return true;
        }
      }
      return false;
    }
    return xs.every((_, i) => connect(i, new Set()));
  }
  function partialReplacement(a, b, oldV, newV) {
    if (a[0] !== b[0]) return false;
    const allowed = (v, w) => v === w || (v === oldV && w === newV);
    if (membership(a)) {
      const changed = vSet(a[2].map(x => x === oldV ? newV : x));
      return allowed(a[1], b[1]) && (equal(a[2], b[2]) || equal(changed, b[2]));
    }
    const chainOK = (x, y) => x.length === y.length &&
      x.every((v, i) => i % 2 === 0 ? allowed(v, y[i]) : v === y[i]);
    return matches(a[1], b[1], (x, y) => chainOK(x, y) || chainOK(x, [...y].reverse())) &&
      matches(a[2], b[2], (x, y) => allowed(x[0], y[0]) && x[1] === y[1] && x[2] === y[2]);
  }

  function free(t, v) {
    if (graph(t)) return graphVertices(t[1], t[2]).includes(v);
    if (membership(t)) return t[1] === v || t[2].includes(v);
    if (quantified(t)) return t[1] !== v && free(t[2], v);
    return t.slice(1).some(x => free(x, v));
  }
  function substitute(t, oldV, newV) {
    const change = v => v === oldV ? newV : v;
    if (membership(t)) return [t[0], change(t[1]), vSet(t[2].map(change))];
    if (graph(t)) {
      const chains = t[1].map(c => c.map((v, i) => i % 2 === 0 ? change(v) : v));
      const items = t[2].map(([v, single, k]) => [change(v), single, k]).sort(itemCompare);
      return [t[0], chains, items];
    }
    if (quantified(t)) {
      if (t[1] === oldV) return t;
      check(t[1] !== newV || !free(t[2], oldV), 'free');
      return [t[0], t[1], substitute(t[2], oldV, newV)];
    }
    return [t[0], ...t.slice(1).map(x => substitute(x, oldV, newV))];
  }

  // Axiom 4. Reduce the propositional pattern to a shared decision diagram.
  // Its two leaves mean false and true. A path to false supplies a concrete
  // counterexample. Substitution uses the original p(n) indices.
  function tautology(s, replacements) {
    const spend = workMeter();
    const nodes = [{v: Infinity}, {v: Infinity}], interned = new Map(), memo = new Map();
    const used = new Map();
    function node(v, low, high) {
      if (low === high) return low;
      const key = [v, low, high].join(',');
      if (!interned.has(key)) {
        spend(16);
        interned.set(key, nodes.length);
        nodes.push({v, low, high});
      }
      return interned.get(key);
    }
    function apply(op, left, right = 0) {
      spend(3);
      if (left <= 1 && right <= 1) {
        if (op === 'and') return left & right;
        if (op === 'or') return left | right;
        if (op === 'not') return 1 - left;
        return (1 - left) | right;
      }
      const key = [op, left, right].join(',');
      if (memo.has(key)) return memo.get(key);
      const a = nodes[left], b = nodes[right], v = Math.min(a.v, b.v);
      const branch = k => apply(op, a.v === v ? a[k] : left, b.v === v ? b[k] : right);
      const result = node(v, branch('low'), branch('high'));
      memo.set(key, result);
      return result;
    }
    function build(s) {
      spend(s.length);
      const [op, body] = call(s);
      if (op === 'p' || op === 'P') {
        const index = number(body, true);
        check(index <= replacements.length, 'index');
        // First-appearance order keeps related symbols together even for
        // pairs with widely separated numeric subscripts.
        if (!used.has(index)) used.set(index, used.size);
        return [node(used.get(index), 0, 1), replacements[index - 1]];
      }
      check(logical(op), 'type');
      const args = parts(body);
      count(args, op === 'not' ? 1 : 2);
      const children = args.map(build);
      return [apply(op, ...children.map(c => c[0])), [op, ...children.map(c => c[1])]];
    }
    let [id, result] = build(s);
    if (id !== 1) {
      const symbols = [...used.keys()];
      const counterexample = Object.fromEntries(symbols.map(v => [v, false]));
      while (id > 1) {
        const {v, low, high} = nodes[id];
        counterexample[symbols[v]] = low === 1;
        id = low === 1 ? high : low;
      }
      check(false, 'tautology', {counterexample});
    }
    return result;
  }

  function resolveNumber(state, text) {
    check(/^-?\d+$/.test(text), 'reference');
    const n = +text < 0 ? state.steps.length + 1 + (+text) : +text;
    check(n > 0 && n <= state.steps.length, 'reference');
    return n;
  }
  function canRefer(state, n) {
    const steps = state.steps;
    if (!Number.isInteger(n) || n < 1 || n > steps.length) return false;
    const depth = steps[n - 1].depth;
    if (depth === 0) return true;
    // Depth alone is insufficient. A sibling assumption may have reopened
    // the same depth since this line was discharged.
    for (let i = n; i < steps.length; ++i) if (steps[i].depth < depth) return false;
    return true;
  }
  function currentAssumption(state) {
    const depth = state.steps.at(-1)?.depth || 0;
    if (depth === 0) return 0;
    for (let i = state.steps.length - 1; i >= 0; --i) {
      const step = state.steps[i];
      if (step.assumption && step.depth === depth) return i + 1;
    }
    return 0;
  }

  // Store only printable strings on public steps. The cached syntax trees
  // are immutable across inferences, and are not needed in browser storage.
  const trees = new WeakMap();
  function readStep(ctx, n) {
    const step = ctx.state.steps[n - 1];
    if (!trees.has(step)) trees.set(step, theory(step.statement, ctx));
    return trees.get(step);
  }

  function derive(ctx, name, body) {
    const {n, state, refs} = ctx;
    const args = parts(body);
    const arity = (min, max) => count(args, min, max);
    const v = i => vertex(args[i], n);
    const label = i => number(args[i]);
    function index(i, list) {
      const k = number(args[i], true) - 1;
      check(k < list.length, 'index');
      return k;
    }
    function ref(i, kind) {
      const line = resolveNumber(state, args[i]);
      check(canRefer(state, line), 'scope');
      const t = readStep(ctx, line);
      if (kind) check(t[0] === kind, 'type');
      refs.push(line);
      return t;
    }
    function copyGraph(kind = 'beatable') {
      const t = ref(0, kind);
      return [t[0], t[1].map(c => c.slice()), t[2].map(item => item.slice())];
    }

    switch (name) {
      case 'a1': {
        arity(1, n < 200 ? 1 : 2);
        const c = parseChain(args[0], n);
        road(c, 0, -1);
        return ['beatable', [c], args.length === 2 ? parseMap(args[1], n) : []];
      }
      case 'r11': {
        arity(2);
        const t = ref(0, 'beatable');
        return [t[0], [parseChain(args[1], n), ...t[1]], t[2]];
      }
      case 'r12': {
        arity(3);
        const t = copyGraph(), chains = t[1];
        const p = index(1, chains), q = index(2, chains);
        check(p !== q && subchain(chains[p], chains[q]), 'chain');
        chains.splice(p, 1);
        return t;
      }
      case 'r13': {
        arity(3);
        const t = copyGraph(), chains = t[1];
        const p = index(1, chains), c = chains[p], k = 2 * number(args[2], true);
        check(k < c.length - 1, 'index');
        chains.splice(p, 1, c.slice(0, k + 1), c.slice(k));
        return t;
      }
      case 'r21':
      case 'r23': {
        arity(name === 'r21' ? 6 : 5);
        const t = copyGraph(), chains = t[1], items = t[2];
        const k = v(1), m = label(2), p = index(3, chains), q = index(4, chains);
        check(p !== q, 'chain');
        road(chains[p], 0, k);
        const c = chains[q];
        if (name === 'r21') {
          const i = 2 * number(args[5], true) - 1;
          check(i < c.length, 'index');
          check(c[i] === null && items.some(([u, once, id]) => u === k && !once && id === m), 'key');
          c[i] = m;
        } else {
          check(c.length === 3 && (c[0] === k || c[2] === k), 'chain');
          check(c[1] === null, 'key');
          c[1] = m;
          items.push([k, 1, m]);
          items.sort(itemCompare);
        }
        return t;
      }
      case 'r22': {
        arity(5);
        const t = copyGraph(), [_, chains, items] = t;
        const from = v(1), to = v(2), m = label(3);
        road(chains[index(4, chains)], from, to);
        const item = items.find(([u, single, id]) => u === from && single && id === m);
        check(item, 'key');
        item[0] = to;
        items.sort(itemCompare);
        return t;
      }
      case 'a2': {
        arity(2, 3);
        const chains = args.slice(0, 2).map(x => parseChain(x, n));
        const sets = chains.map(vertices);
        check(sets.every(xs => xs.every(concrete)), 'variable');
        check(sets.every(xs => !(xs.includes(0) && xs.includes(-1))) &&
          !sets[0].some(x => sets[1].includes(x)), 'chain');
        return ['unbeatable', chains, args.length === 3 ? parseMap(args[2], n) : []];
      }
      case 'as': {
        arity(1);
        return theory(body, ctx);
      }
      case 'r31':
      case 'r52': {
        arity(3);
        const assumed = ref(0), a = ref(1), b = ref(2);
        check(currentAssumption(state) === refs[0], 'assumption');
        if (name === 'r52') {
          check(b[0] === 'not' && same(a, b[1]), 'contradiction');
          return ['not', assumed];
        }
        check(opposite[assumed[0]], 'type');
        check(opposite[a[0]] === b[0] && same([b[0], ...a.slice(1)], b), 'contradiction');
        if (refs[1] > refs[2]) [refs[1], refs[2]] = [refs[2], refs[1]];
        return [opposite[assumed[0]], ...assumed.slice(1)];
      }
      case 'r32': {
        arity(4);
        const t = ref(0, 'unbeatable'), m = label(3);
        check(!t[2].some(item => item[2] === m), 'key');
        return [t[0], [[v(1), m, v(2)], ...t[1]], t[2]];
      }
      case 'r33': {
        arity(4, 5);
        const t = ref(0, 'unbeatable'), k = v(1);
        road(t[1][index(3, t[1])], k, -1);
        const single = args.length === 5 && !flag(args[4]) ? 1 : 0;
        return [t[0], t[1], [...t[2], [k, single, label(2)]].sort(itemCompare)];
      }
      case 'a3': {
        arity(2);
        const [, k, xs] = theory('in(' + body + ')', ctx);
        check(concrete(k) && xs.every(concrete), 'variable');
        return [xs.includes(k) ? 'in' : 'out', k, xs];
      }
      case 'r41': {
        arity(2);
        const a = ref(0, 'in');
        return ['in', a[1], vSet([...a[2], v(1)])];
      }
      case 'r42': {
        arity(2);
        let a = ref(0), b = ref(1);
        check(membership(a) && membership(b), 'type');
        check(a[1] === b[1], 'mismatch');
        if (b[0] === 'in') [a, b] = [b, a];
        check(b[0] === 'out', 'type');
        refs.sort((x, y) => x - y);
        if (a[0] === 'out') return ['out', a[1], vSet([...a[2], ...b[2]])];
        return ['in', a[1], a[2].filter(x => !b[2].includes(x))];
      }
      case 'r43': {
        arity(2, 3);
        const eq = ref(0, 'in'), source = ref(1);
        check(eq[2].length === 1 && (graph(source) || membership(source)), 'type');
        const oldV = eq[1], newV = eq[2][0];
        if (args.length === 2) return substitute(source, oldV, newV);
        const proposed = theory(args[2], ctx);
        check(partialReplacement(source, proposed, oldV, newV), 'substitution');
        return proposed;
      }
      case 'r44': {
        arity(4, Infinity);
        const a = ref(0, 'unbeatable'), b = ref(1, 'beatable'), k = v(2), l = v(3);
        check(equal(a[2], b[2]) && b[1].length === a[1].length + 1, 'mismatch');
        const target = vSet([0, -1, ...graphVertices(a[1], a[2])]);
        const allowed = new Set([k, l]);
        for (let i = 4; i < args.length; ++i) {
          const exclusion = ref(i, 'out');
          check(equal(exclusion[2], target), 'mismatch');
          allowed.add(exclusion[1]);
        }
        const remaining = b[1].map(normalize);
        for (const c of a[1]) {
          const normalized = normalize(c);
          const i = remaining.findIndex(other => chainCompare(normalized, other) === 0);
          check(i >= 0, 'mismatch');
          remaining.splice(i, 1);
        }
        const extra = vertices(remaining[0]);
        check(extra.includes(k) && extra.includes(l) && extra.every(x => allowed.has(x)), 'chain');
        refs.push(...vSet(refs.splice(2)));
        return ['in', k, target];
      }
      case 'a4': {
        arity(2, Infinity);
        return tautology(args[0], args.slice(1).map(a => theory(a, ctx)));
      }
      case 'r51': {
        arity(2);
        const a = ref(0), implication = ref(1, 'imp');
        check(same(a, implication[1]), 'mismatch');
        return implication[2];
      }
      case 'r53': {
        arity(1);
        const a = ref(0, 'out');
        return ['not', ['in', a[1], a[2]]];
      }
      case 'r54': {
        arity(2);
        const a = ref(0), k = v(1);
        check(k !== 0 && k !== -1, 'variable');
        const x = k > 0 ? -1 - k : k;
        check(Number.isSafeInteger(x));
        // Chapter 5 deliberately allows unsound generalization (5.24).
        if (n >= 600) {
          state.steps.forEach((step, i) => {
            if (step.premise || (step.assumption && canRefer(state, i + 1)))
              check(!free(readStep(ctx, i + 1), x), 'free');
          });
        }
        return ['any', x, a];
      }
      case 'r55': {
        arity(1);
        const a = ref(0);
        if (a[0] === 'exist') return ['not', ['any', a[1], ['not', a[2]]]];
        check(a[0] === 'not' && a[1][0] === 'any' && a[1][2][0] === 'not', 'type');
        return ['exist', a[1][1], a[1][2][1]];
      }
      case 'r56': {
        arity(2);
        const a = ref(0, 'any');
        return substitute(a[2], a[1], v(1));
      }
      case 'a5': {
        const [chains, items] = parseLevel(body, n);
        return [beatable(chains, items) ? 'beatable' : 'unbeatable', chains, items];
      }
      case 'r61': {
        arity(2);
        const a = ref(0), b = ref(1, 'out');
        check(graph(a), 'type');
        check(equal(vSet(a[1].flatMap(vertices)), b[2]), 'mismatch');
        return [a[0], a[1], a[2].filter(x => x[0] !== b[1])];
      }
      default:
        check(false, 'unavailable');
    }
  }

  // A short command can duplicate an arbitrarily large earlier expression.
  // Measure the expanded output before serializing the shared subtrees.
  const weights = new WeakMap();
  function outputWeight(t) {
    if (weights.has(t)) return weights.get(t);
    let weight = 1;
    if (graph(t)) weight += t[1].reduce((sum, c) => sum + c.length, 0) + 3 * t[2].length;
    else if (membership(t)) weight += 1 + t[2].length;
    else if (quantified(t)) weight += 1 + outputWeight(t[2]);
    else for (const child of t.slice(1)) weight += outputWeight(child);
    weights.set(t, weight);
    return weight;
  }
  function append(ctx, t, reason, command) {
    const {state, refs} = ctx;
    const premise = reason === 'premise', assumption = reason === 'as';
    let depth = state.steps.at(-1)?.depth || 0;
    if (assumption) depth++;
    if (reason === 'r31' || reason === 'r52') depth--;
    ctx.spend(32 * outputWeight(t));
    const statement = print(t), canonical = print(t, true);
    const solved = depth === 0 && canonical === PY.levels[state.id].goal;
    const step = {command, statement, canonical, depth, premise, assumption, reason, refs, solved};
    trees.set(step, t);
    state.steps.push(step);
    if (solved) state.won = true;
    return step;
  }

  function submit(state, input) {
    try {
      const ctx = {state, n: position(state.id), refs: [], spend: workMeter()};
      check(ctx.n !== 611 || state.steps.length < 5, 'limit');
      check(typeof input === 'string');
      ctx.spend(input.length);
      const command = input.replace(/\s+/g, '').replace(/;$/, '');
      const [op, body] = call(command);
      const name = op.replace(/^assumption$/, 'as').replace(/^axiom(\d)$/, 'a$1')
        .replace(/^rule(\d)\.(\d)$/, 'r$1$2');
      check(available(state.id).includes(name), 'unavailable');
      const result = derive(ctx, name, body);
      return {ok: true, step: append(ctx, result, name, command)};
    } catch (error) {
      if (error instanceof InvalidStep) return {ok: false, code: error.code, ...error.data};
      if (error instanceof RangeError) return {ok: false, code: 'limit'};
      throw error;
    }
  }

  function create(id, commands = []) {
    check(Object.hasOwn(PY.levels, id) && Array.isArray(commands));
    const state = {id, steps: [], won: false};
    for (const text of PY.levels[id].premises) {
      const ctx = {state, n: position(id), refs: [], spend: workMeter()};
      append(ctx, theory(text, ctx), 'premise', '');
    }
    for (const command of commands) {
      const result = submit(state, command);
      check(result.ok, result.code, result);
    }
    return state;
  }
  function undo(state) {
    if (!state.steps.length || state.steps.at(-1).premise) return false;
    state.steps.pop();
    state.won = state.steps.some(step => step.solved);
    return true;
  }

  Object.assign(PY, {available, create, submit, undo, canRefer, currentAssumption});
})(globalThis.PY ||= {});
