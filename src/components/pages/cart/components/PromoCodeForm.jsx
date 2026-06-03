const PromoCodeForm = ({ promoCode, onPromoCodeChange, onApplyPromoCode }) => {
  return (
    <div className="promo-code">
      <input
        type="text"
        value={promoCode}
        onChange={(event) => onPromoCodeChange(event.target.value)}
        placeholder="Промокод"
      />
      <button type="button" onClick={onApplyPromoCode}>
        Применить
      </button>
    </div>
  );
};

export default PromoCodeForm;
