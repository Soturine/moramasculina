/** Cores da loja: a parede preta da loja, o azul-céu e o marinho do cartão. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        fundo: '#f4f5f8',
        tinta: '#1b1b1f',
        cinza: '#565a66',
        linha: '#cdd1dc',
        marinho: '#1c2f86',
        ceu: '#e3f1fa',
        placa: '#b0daf3',
        alerta: '#a62b1f',
        whats: '#17683f',
      },
      fontFamily: { sans: ['Archivo', 'Arial', 'sans-serif'] },
      maxWidth: { pagina: '84rem' },
    },
  },
  plugins: [],
};
