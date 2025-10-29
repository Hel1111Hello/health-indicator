import getHealthStatus from '../src/index.js';

test.each([
  [{ name: 'Маг', health: 90 }, 'healthy'],
  [{ name: 'Воин', health: 40 }, 'wounded'],
  [{ name: 'Рыцарь', health: 15 }, 'wounded'],
  [{ name: 'Скелет', health: 5 }, 'critical'],
])('health %i → %s', (char, expected) => {
  expect(getHealthStatus(char)).toBe(expected);
});