// src/__tests__/calculator.test.ts
import { merge } from '../index';

describe('Merge array sorted by asc functions', () => {
    test('', async () => {
        // Arrange (การเตรียมการ)
        const c1 = [6, 5, 4, 3, 2, 1];
        const c2 = [0, 1, 2, 3, 4, 5, 6];
        const c3 = [10, 11, 12, 13];

        // Act (การดำเนินการ)
        const result = await merge(c1, c2, c3);

        // Assert (การยืนยันผลลัพธ์)
        expect(result).toEqual([0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 10, 11, 12, 13]);
    });


});