import React from 'react';
import styles from './Carrinho.module.css';

const Carrinho = ({ itens }) => {
  // Cálculo do Grande Total usando .reduce()
  const totalCompra = itens.reduce((acumulador, item) => {
    return acumulador + (item.preco * item.quantidade);
  }, 0);

  return (
    <div className={styles.containerCarrinho}>
      <h2>🛒 Resumo da Compra</h2>
      
      <div className={styles.listaProdutos}>
        {itens.map((item) => (
          <div key={item.id} className={styles.cardItem}>
            <img src={item.imagem} alt={item.nome} className={styles.fotoProduto} />
            
            <div className={styles.infoProduto}>
              <h3>{item.nome}</h3>
              <p>Quantidade: {item.quantidade}</p>
              <p>Preço Unit.: R$ {item.preco.toFixed(2)}</p>
            </div>
            
            <div className={styles.precoBox}>
              R$ {(item.preco * item.quantidade).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <hr className={styles.linhaDivisoria} />

      <div className={styles.totalBox}>
        <h3>Total:</h3>
        <p className={styles.valorDestaque}>R$ {totalCompra.toFixed(2)}</p>
      </div>

      <button className={styles.botaoFinalizar}>Finalizar Compra</button>
    </div>
  );
};

export default Carrinho;