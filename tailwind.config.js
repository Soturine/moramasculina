/** Cores da loja: a parede preta, o letreiro azul e o azul-marinho da placa. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        fundo: '#f4f5f8',
        tinta: '#1b1b1f',
        cinza: '#565a66',
        linha: '#cdd1dc',
        marinho: '#2a3063',
        ceu: '#dde5f6',
        placa: '#b7c9f0',
        alerta: '#a62b1f',
        whats: '#17683f',
      },
      fontFamily: { sans: ['Archivo', 'Arial', 'sans-serif'] },
      maxWidth: { pagina: '84rem' },
    },
  },
  plugins: [],
};
