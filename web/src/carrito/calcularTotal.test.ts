import { describe, expect, it } from 'vitest';
import { calcularTotal } from './calcularTotal';

describe('calcularTotal', () => {
  it('devuelve 0 para un carrito vacío', () => {
    expect(calcularTotal([])).toBe(0);
  });

  it('calcula el total de un producto con descuento redondeado a 2 decimales', () => {
    expect(calcularTotal([{ precio: 100, cantidad: 2, descuento: 0.15 }])).toBe(170);
    expect(calcularTotal([{ precio: 19.99, cantidad: 3, descuento: 0.15 }])).toBe(50.97);
  });

  it('calcula el total con varios productos con y sin descuento', () => {
    const items = [
      { precio: 50, cantidad: 2 },
      { precio: 33.33, cantidad: 1, descuento: 0.1 },
    ];

    expect(calcularTotal(items)).toBe(130);
  });

  it('lanza un error si alguna cantidad es negativa', () => {
    expect(() => calcularTotal([{ precio: 100, cantidad: -1 }])).toThrow('Cantidad inválida');
  });
});
