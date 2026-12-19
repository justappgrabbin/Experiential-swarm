// Extracted from supplied MorphOS v35. Source heuristics are separate from native addressing.
const RelationshipEngine = {
  extractLinks(text='', det={}) {
    const code = String(text || '').toLowerCase();
    const links = [];
    const add = (source, target, type, evidence) => links.push({ source, target, type, evidence: evidence || type });

    if (/(addeventlistener|onclick|onchange|onsubmit|ontouch|pointerdown|button)/.test(code))
      add('Input/Interaction', 'Event Router', 'CAUSAL_TRIGGER', 'event handler / user action');

    if (/(emit\(|dispatch\(|postmessage|customevent|message)/.test(code))
      add('Event Router', 'Message Bus', 'MESSAGE_FLOW', 'emit / dispatch / postMessage');

    if (/(fetch\(|axios|supabase|websocket|indexeddb|localstorage|filereader)/.test(code)) {
      add('External/File Source', 'Data Ingest', 'DATA_STREAM', 'fetch/storage/file reader');
      if (/(await|\.then\(|async|json\(|text\(|arraybuffer)/.test(code))
        add('Data Ingest', 'Transform/Parser', 'MUTATION_STEP', 'async parser chain');
    }

    if (/(setstate|state\.|this\.state|store\.|cache|registry|map\(|new map|localstorage|sessionstorage)/.test(code))
      add('Transform/Parser', 'State Store', 'STATE_MUTATION', 'state/cache/registry terms');

    if (/(innerhtml|appendchild|queryselector|getelementbyid|render\(|canvas|getcontext|webgl|three|svg)/.test(code))
      add('State Store', 'DOM/Render Tree', 'MATERIALIZATION', 'render/dom/canvas terms');

    if (/(try\s*\{|catch\s*\(|throw new|console\.error|onerror|reject)/.test(code))
      add('Runtime', 'Error Field', 'ERROR_TOPOLOGY', 'error handling');

    if (/(class\s+\w+|function\s+\w+|const\s+\w+\s*=|=>)/.test(code))
      add('Named Logic Units', 'Callable Behaviors', 'STRUCTURAL_DECLARATION', 'functions/classes');

    if ((det.sub === 'json') || (/^\s*[\[{]/.test(code) && !links.length))
      add('Static Matrix', 'Schema Constraint', 'DECLARATIVE', 'json/schema shape');

    if (!links.length)
      add('Immutable Seed', 'Generic Native Viewer', 'OBSERVATION_ONLY', 'no active causal loop detected');

    return links;
  },

  compute5DMetrics(text='', links=[]) {
    const code = String(text || '').toLowerCase();
    const count = rx => (code.match(rx) || []).length;
    const raw = {
      MOVEMENT:  count(/(fetch|emit|dispatch|click|input|stream|message|event|on|touch|pointer)/g) + links.filter(l => ['CAUSAL_TRIGGER','MESSAGE_FLOW','DATA_STREAM'].includes(l.type)).length * 3 + 1,
      EVOLUTION: count(/(update|morph|change|transform|transition|evolve|mutate|set|parse|await|then)/g) + links.filter(l => ['MUTATION_STEP','STATE_MUTATION'].includes(l.type)).length * 3 + 1,
      BEING:     count(/(const|let|state|cache|database|store|registry|map|this|self|localstorage)/g) + links.filter(l => l.type === 'STATE_MUTATION').length * 2 + 1,
      DESIGN:    count(/(function|class|div|style|css|layout|structure|component|canvas|render|template|html)/g) + links.filter(l => ['MATERIALIZATION','STRUCTURAL_DECLARATION'].includes(l.type)).length * 3 + 1,
      SPACE:     count(/(window|document|context|scope|ambient|environment|system|iframe|viewport|workspace)/g) + links.filter(l => ['ERROR_TOPOLOGY','OBSERVATION_ONLY'].includes(l.type)).length * 2 + 1
    };
    const max = Math.max(1, ...Object.values(raw));
    const norm = {};
    Object.keys(raw).forEach(k => norm[k] = +(raw[k] / max).toFixed(4));
    return norm;
  },

  inferPurpose(links, det, analysis) {
    const types = links.map(l => l.type);
    if (types.includes('CAUSAL_TRIGGER') && types.includes('MATERIALIZATION')) return 'interactive interface loop';
    if (types.includes('DATA_STREAM') && types.includes('MUTATION_STEP')) return 'data ingestion and transformation loop';
    if (types.includes('DECLARATIVE')) return 'declarative schema / structured data source';
    if (det.type === 'image' || det.type === 'audio' || det.type === 'video') return 'media object for observation/playback';
    if (analysis?.kind === 'style') return 'visual presentation rule-set';
    return 'structural artifact requiring native observation';
  },

  inferOrganismAnatomy(primitives, det, links, purpose) {
    const hasUI = links.some(l => l.type === 'MATERIALIZATION') || det.type === 'web';
    const hasData = links.some(l => ['DATA_STREAM','DECLARATIVE'].includes(l.type)) || det.type === 'data';
    if (hasUI) {
      return { taxonomy: 'Digital State Apparatus', centers: [
        { name:'Signal Ingest', value:primitives.MOVEMENT },
        { name:'Causal Router', value:(primitives.MOVEMENT + primitives.DESIGN)/2 },
        { name:'Memory Cache', value:primitives.BEING },
        { name:'Compute Core', value:primitives.EVOLUTION },
        { name:'UI Emitter', value:primitives.DESIGN },
        { name:'Feedback Loop', value:primitives.SPACE }
      ]};
    }
    if (hasData) {
      return { taxonomy: 'Functional Stream Lifecycle', centers: [
        { name:'Input Port', value:primitives.MOVEMENT },
        { name:'Transform', value:primitives.EVOLUTION },
        { name:'State Latent', value:primitives.BEING },
        { name:'Output Port', value:primitives.DESIGN },
        { name:'Error Field', value:primitives.SPACE }
      ]};
    }
    return { taxonomy: 'Native Observation Organ', centers: [
      { name:'Seed Receiver', value:primitives.MOVEMENT },
      { name:'Identity Core', value:primitives.BEING },
      { name:'Projection Surface', value:primitives.DESIGN },
      { name:'Context Field', value:primitives.SPACE }
    ]};
  },

  reconstruct(artifact) {
    const text = artifact.textContent || artifact.name || '';
    const relationships = this.extractLinks(text, artifact.det);
    const primitives = this.compute5DMetrics(text, relationships);
    const purpose = this.inferPurpose(relationships, artifact.det, artifact.analysis);
    const anatomy = this.inferOrganismAnatomy(primitives, artifact.det, relationships, purpose);
    return { relationships, primitives, purpose, anatomy, seedPolicy:'immutable' };
  }
};
export {RelationshipEngine}
