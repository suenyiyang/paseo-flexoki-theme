import test from 'node:test';
import assert from 'node:assert/strict';
import { contrast, palette, defaults } from '../shared/palette.ts';
for (const [mode, paper, ink, rule, selection] of [
  ['light', '#FFFCF0', '#100F0F', '#E6E4D9', '#D2DCE1'],
  ['dark', '#100F0F', '#E6E4D9', '#343331', '#203547']
]) {
  test(mode + ': paper, ink, rule and selection follow DESIGN.md', () => {
    const p = palette(mode);
    assert.equal(p.sidebar, paper); assert.equal(p.background, paper);
    assert.equal(p.foreground, ink); assert.equal(p.border, rule);
    assert.equal(p.sidebarSelected, selection); assert.equal(p.accent, defaults[mode]);
    assert.ok(contrast(p.accent, paper) >= 4.5);
  });
  test(mode + ': readable labels on settings cards and navigation states', () => {
    for (const accent of [defaults[mode], '#000000', '#FFFFFF', '#00FF00', '#D14D41']) {
      const p = palette(mode, accent);
      for (const fg of [p.foreground, p.mutedForeground, p.foregroundExtraMuted])
        for (const bg of [p.background, p.raised, p.control, p.sidebarHover, p.sidebarSelected])
          assert.ok(contrast(fg, bg) >= 4.5, fg + ' on ' + bg);
      assert.equal(p.ring, accent); assert.equal(p.accent, accent);
      if (accent !== defaults[mode]) assert.notEqual(p.sidebarSelected, selection);
    }
  });
}
test('malformed color is refused', () => assert.throws(() => palette('light', '#abc')));
