import { TestBed } from '@angular/core/testing';
import { QuantityPipe } from './quantity.pipe';

describe('QuantityPipe', () => {
  let pipe: QuantityPipe;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    pipe = TestBed.runInInjectionContext(() => new QuantityPipe());
  });

  it.each([
    [0, '0 個'],
    [1, '1 個'],
    [999, '999 個'],
    [1000, '1,000 個'],
  ])('formats %s as %s', (value, expected) => {
    expect(pipe.transform(value, '個')).toBe(expected);
  });

  it('formats the value with its separate unit', () => {
    expect(pipe.transform(1200, '枚')).toBe('1,200 枚');
    expect(pipe.transform(5, '箱')).toBe('5 箱');
  });

  it.each([Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    'returns the explicit unknown result for non-finite value %s',
    (value) => {
      expect(pipe.transform(value, '枚')).toBe('不明');
    },
  );
});
