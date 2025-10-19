import { getPath } from './getPath.js';

describe('getPath', () => {
    document.body.innerHTML = `
    <div id="root">
        <ul class="list">
            <li class="item">Иан</li>
            <li class="item">рубил</li>
            <li class="item special">дрова</li>
        </ul>
    </div>`;
    
    test('возвращает селектор по id', () => {
        const el = document.getElementById('root');
        expect(getPath(el)).toBe('#root');
    });

    test('возвращает уникальный селектор для элемента с классами', () => {
        const el = document.querySelector('.special');
        const path = getPath(el);
        expect(document.querySelector(path)).toBe(el);
    })

    test('селектор уникален', () => {
        const el = document.querySelector('.item:first-child');
        const path = getPath(el);
        const found = document.querySelectorAll(path);
        expect(found.length).toBe(1);
        expect(found[0]).toBe(el);
    });

    test('возвращает ошибку если не является элементом DOM', () => {
        expect(() => getPath(null)).toThrow();
        expect(() => getPath(undefined)).toThrow();
        expect(() => getPath(123)).toThrow();
        expect(() => getPath('string')).toThrow();
    });
})