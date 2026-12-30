const test=require('node:test');const assert=require('node:assert/strict');const S=require('../engine.js');
test('Arabic letters and diacritics normalize',()=>assert.equal(S.normalize('كِتابُ عَلِيّ'), 'کتاب علی'));
test('search finds variants and preserves original text',()=>{const docs=[{id:'a',title:'Test',text:'نصّ\nكِتابُ عَلِيّ'}];assert.deepEqual(S.search(docs,'کتاب علی'),[{id:'a',title:'Test',reference:'',line:2,text:'كِتابُ عَلِيّ'}]);});
test('all terms can be separated',()=>assert.equal(S.search([{id:'a',title:'Test',text:'اصل در بحث عملی'}],'اصل عملی','all').length,1));
test('exact phrase is not all-term search',()=>assert.equal(S.search([{id:'a',title:'Test',text:'اصل در بحث عملی'}],'اصل عملی').length,0));
test('blank query has no hits',()=>assert.deepEqual(S.search([],'   '),[]));
test('csv quotes escaped',()=>assert.ok(S.csv([{title:'A"B',line:1,text:'x'}]).includes('"A""B"')));
