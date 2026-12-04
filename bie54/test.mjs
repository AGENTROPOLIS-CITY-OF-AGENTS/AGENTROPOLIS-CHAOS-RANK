import assert from 'node:assert/strict';
import {evaluate} from './engine.mjs';
const fixture={
  "mode": "synthetic",
  "evidenceId": "fixture-1",
  "gates": {
    "claimsVerified": true,
    "rightsCleared": true,
    "noFabrication": true,
    "noManipulation": true,
    "privacyCleared": true
  },
  "features": {
    "trend": 85,
    "novelty": 75,
    "humor": 65,
    "utility": 80,
    "discourse": 60,
    "alignment": 90
  },
  "metrics": {
    "views": 2500000,
    "followers": 1600,
    "ageHours": 24
  }
};
assert.equal(evaluate(fixture).score,78.5);
assert.equal(evaluate(fixture).breakout,1562.5);
assert.equal(evaluate(fixture).publishAuthorized,false);
assert.equal(evaluate({...fixture,gates:{}}).status,'DENY');
assert.equal(evaluate({...fixture,metrics:{...fixture.metrics,followers:0}}).breakout,null);
assert.equal(evaluate({...fixture,features:{...fixture.features,novelty:NaN}}).status,'DENY');
assert.equal(evaluate({...fixture,mode:'observed'}).status,'DENY');
assert.equal(evaluate({...fixture,metrics:{...fixture.metrics,views:-1}}).status,'DENY');
assert.equal(evaluate(null).status,'DENY');
console.log('BIE54 offline smoke tests passed');
