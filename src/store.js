export const initialStore = () => {
  return {
    message: null,
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ],
    products: [],
    cart: []

  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'add_task':

      const { id, color } = action.payload

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };
    case 'set_products':
      return {
        ...store,
        products: action.payload
      }
    case "add_to_cart": {
      const product = action.payload;

      const exists = store.cart.find((item) => item.id === product.id);

      if (exists) {
        return {
          ...store,
          cart: store.cart.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          ),
        };
      }

      return {
        ...store,
        cart: [...store.cart, { ...product, qty: 1 }],
      };
    }
    case "remove_from_cart": {
      const id = action.payload; 
      return {
        ...store,
        cart: store.cart.filter((item) => item.id !== id),
      };
    }
    default:
      throw Error('Unknown action.');
  }
}
