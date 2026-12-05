function GuestStepper({ value, min, max, onChange, onBlur, onStep, inputProps, error }) {
  const count = Number(value);

  return (
    <div className="field">
      <label htmlFor="guests">Number of guests <span aria-hidden="true">*</span></label>
      <div className="stepper">
        <button
          type="button"
          className="step-btn"
          aria-label="Fewer guests"
          aria-controls="guests"
          disabled={count <= min}
          onClick={() => onStep(-1)}
        >
          −
        </button>
        <input
          type="number"
          id="guests"
          name="guests"
          inputMode="numeric"
          min={min}
          max={max}
          step="1"
          value={value}
          required
          onChange={onChange}
          onBlur={onBlur}
          {...inputProps}
        />
        <button
          type="button"
          className="step-btn"
          aria-label="More guests"
          aria-controls="guests"
          disabled={count >= max}
          onClick={() => onStep(1)}
        >
          +
        </button>
      </div>
      <p id="guests-hint" className="hint">{min}–{max} guests</p>
      {error}
    </div>
  );
}

export default GuestStepper;
