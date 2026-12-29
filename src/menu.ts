export interface Item { id: string; category: string; name: string; description: string; price: number }

// Transcrito do cardápio impresso do Biro's. Formato: nome | preço | descrição
const source: Record<string, string> = {
  'Carne': `
Hamburguer|15|Hamburguer e Pão.
X-Maionese|22|Hamburguer, Queijo e Maionese.
X-Burg|22|Hamburguer e Queijo.
X-Milho|27|Hamburguer, Queijo, Milho, Maionese, Tomate e Alface.
X-Salada|24|Hamburguer, Queijo, Maionese, Tomate e Alface.
X-Egg|28|Hamburguer, Queijo, Ovo, Maionese, Tomate e Alface.
X-Bacon|28|Hamburguer, Queijo, Bacon, Maionese, Tomate e Alface.
X-Tudo|32|Hamburguer, Queijo, Presunto, Ovo, Milho, Maionese, Tomate e Alface.
X-Biro|37|Hamburguer duplo, Queijo, Presunto, Ovo, Milho, Maionese, Tomate e Alface.
Supremo|42|Hamburguer alto, Queijo Cheddar, Bacon, Alho laminado, Cebola cremosa, Tomate e Alface.`,
  'Frango': `
X-Frango|26|Frango, Queijo Duplo e Maionese.
Baitacão|27|Frango, Queijo, Maionese, Tomate e Alface.
Ki-Lanche|32|Frango, Queijo, Bacon, Maionese, Tomate e Alface.
Ki-Frango|32|Frango, Queijo, Ovo, Maionese, Tomate e Alface.
Especial|32|Frango, Queijo, Milho, Maionese, Tomate e Alface.
Ki-Galo|35|Frango, Queijo, Presunto, Ovo, Milho, Maionese, Tomate e Alface.
Frangão|40|Frango duplo, Queijo, Presunto, Ovo, Milho, Maionese, Tomate e Alface.
Ki-Delícia|40|Frango, Hamburguer, Queijo, Presunto, Ovo, Milho, Maionese, Tomate e Alface.`,
  'Lombo': `
Lombo Salada|35|Lombo, Queijo, Maionese, Tomate e Alface.
Bauru|35|Lombo, Queijo, Tomate e Pão Francês (Opção: Cebola).
Lombo Tudo|40|Lombo, Queijo, Presunto, Ovo, Milho, Maionese, Tomate e Alface.
Ki-Divino|42|Lombo, Queijo, Tomate, Alho laminado, Cebola cremosa, Alface e Pão Francês.`,
  'Contra-filé': `
Salada de Contrafile|37|Contra-filé, Queijo, Maionese, Tomate e Alface.
Bauru de Contrafile|37|Contra-filé, Queijo, Tomate e Pão Francês.
Tudo de Contra-filé|42|Contra-filé, Queijo, Presunto, Ovo, Milho, Maionese, Tomate e Alface.`,
  'Outros': `
Misto Quente|26|Queijo, Presunto, Maionese e Tomate.
Americano|26|Queijo, Presunto, Ovo, Maionese, Tomate e Alface.
Vegetariano|26|Queijo, Ovo, Milho, Maionese, Tomate e Alface.
Beirute Simples|46|Frango ou Lombo ou Contra-filé, Queijo, Maionese, Tomate e Alface.
Beirute Especial|55|Frango ou Lombo ou Contra-filé, Bacon, Queijo, Ovo, Presunto, Maionese, Catupiry, Tomate e Alface.`,
  'Adicionais': `
Hamburguer/Frango|7|
Hamburguer alto|12|
Lombo|6|
Contrafilé|10|
Milho/Alface/Tomate|3|
Outros adicionais|5|`,
}

export const items: Item[] = Object.entries(source).flatMap(([category, rows]) =>
  rows.trim().split('\n').map(row => {
    const [name, price, description] = row.split('|')
    return { id: `${category}:${name}`, category, name, description, price: Number(price) }
  }))

export const drinks = ['Refrigerante lata', 'Cerveja lata', 'Suco', 'Cerveja longneck', 'Cervejas artesanais']
