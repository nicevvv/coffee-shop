export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  available: boolean
}

export class CoffeeService {
  private coffees: Coffee[] = [
    { id: 1, name: 'Espresso', price: 50, type: 'hot', available: true },
    { id: 2, name: 'Latte', price: 70, type: 'iced', available: true },
    { id: 3, name: 'Mocha', price: 70, type: 'frappe', available: false },
    { id: 4, name: 'Americano', price: 55, type: 'iced', available: true },
    { id: 5, name: 'Cappuccino', price: 60, type: 'hot', available: true },
  ]
  private nextId = 6

  getAll(): Coffee[] {
    return this.coffees
  }

  getById(id: number): Coffee | undefined {
    return this.coffees.find((item) => item.id === id)
  }

  create(data: { name: string; price: number; type: CoffeeType }): Coffee {
    const coffee: Coffee = {
      id: this.nextId++,
      name: data.name,
      price: data.price,
      type: data.type,
      available: true,
    }
    this.coffees.push(coffee)
    return coffee
  }

  update(id: number, data: Partial<Omit<Coffee, 'id'>>): Coffee | undefined {
    const index = this.coffees.findIndex((item) => item.id === id)
    if (index === -1) return undefined

    this.coffees[index] = {
      ...this.coffees[index],
      ...data,
    }
    return this.coffees[index]
  }
}