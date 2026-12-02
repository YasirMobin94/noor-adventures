/* Content pack, version 0.1.0. NOTHING HERE IS APPROVED.
   Every record is a draft awaiting a named, qualified reviewer, so the child build shows none of it.
   Original Arabic text is deliberately empty: it is entered from the reviewer's chosen edition, never from memory.
   "placeholder" is plain non-religious stand-in text used only so the mechanics can be tested. */
(function (root) {
  'use strict';
  function draft(id, type, fields) {
    var base = {
      id: id, type: type, status: 'draft', version: 0,
      original: { text: '', edition: '' },
      transliteration: '',
      translation: { text: '', translator: '', licence: '' },
      childExplanation: '',
      source: { reference: '', grading: '', notes: '' },
      rights: { text: 'not cleared', audio: 'not recorded', art: 'drawn in code for this prototype' },
      reviewer: { name: '', credentials: '', approvedAt: '' },
      history: [{ version: 0, date: '2026-12-02', note: 'Drafted for review. Not approved.' }]
    };
    Object.keys(fields).forEach(function (k) { base[k] = fields[k]; });
    return base;
  }
  var pack = [
    draft('g1', 'greeting', {
      title: 'Greeting used by the friends', transliteration: 'Assalamu alaikum',
      translation: { text: 'Peace be upon you (draft wording)', translator: '', licence: '' },
      placeholder: 'Hello'
    }),
    draft('d1', 'dhikr', {
      title: 'Phrase 1', transliteration: 'Subhan Allah',
      translation: { text: 'Glory be to Allah (draft wording)', translator: '', licence: '' },
      childExplanation: 'Draft: a way of saying how perfect Allah is.',
      placeholder: 'Phrase A'
    }),
    draft('d2', 'dhikr', {
      title: 'Phrase 2', transliteration: 'Alhamdulillah',
      translation: { text: 'All praise is for Allah (draft wording)', translator: '', licence: '' },
      childExplanation: 'Draft: a way of saying thank you to Allah.',
      placeholder: 'Phrase B'
    }),
    draft('d3', 'dhikr', {
      title: 'Phrase 3', transliteration: 'Allahu Akbar',
      translation: { text: 'Allah is the Greatest (draft wording)', translator: '', licence: '' },
      childExplanation: 'Draft: a way of remembering that Allah is greater than everything.',
      placeholder: 'Phrase C'
    }),
    draft('l1', 'lesson', {
      title: 'Caring for plants and living things',
      childExplanation: 'Draft topic only. The reviewer chooses and verifies the narration, wording and explanation.',
      source: { reference: '', grading: '', notes: 'Proposed topic for the watering quest. No text selected yet.' }
    }),
    draft('l2', 'lesson', {
      title: 'Sharing fairly',
      childExplanation: 'Draft topic only. The reviewer chooses and verifies the narration, wording and explanation.',
      source: { reference: '', grading: '', notes: 'Proposed topic for the seed-sharing quest. No text selected yet.' }
    }),
    draft('l3', 'lesson', {
      title: 'Kindness to neighbours',
      childExplanation: 'Draft topic only. The reviewer chooses and verifies the narration, wording and explanation.',
      source: { reference: '', grading: '', notes: 'Proposed topic for the lantern quest. No text selected yet.' }
    }),
    draft('l4', 'lesson', {
      title: 'Surah al-Ikhlas ten times (supplied claim)', status: 'withheld',
      source: {
        reference: 'Musnad Ahmad 15610 (not Sunan an-Nasa\'i 998, which is about recitation length in Isha)',
        grading: 'Disputed: graded weak by Shu\'ayb al-Arna\'ut; other gradings reported',
        notes: 'Withheld from every build until a qualified scholar rules.'
      }
    })
  ];
  var api = { version: '0.1.0', pack: pack, withdrawn: [] };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GardenContent = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
