function TimePicker({ times, value, onChange, error }) {
  if (times.length === 0) {
    return (
      <fieldset className="field">
        <legend>Time <span aria-hidden="true">*</span></legend>
        <p className="error" role="alert">{error}</p>
      </fieldset>
    );
  }

  return (
    <fieldset className="field" aria-describedby="time-hint">
      <legend>Time <span aria-hidden="true">*</span></legend>
      <div className="time-grid">
        {times.map((time, i) => (
          <div className="time-option" key={time}>
            <input
              type="radio"
              id={`time-${time}`}
              name="time"
              value={time}
              checked={value === time}
              required={i === 0}
              onChange={onChange}
            />
            <label htmlFor={`time-${time}`}>{time}</label>
          </div>
        ))}
      </div>
      <p id="time-hint" className="hint" aria-live="polite">{times.length} available times</p>
      {error && <p id="time-error" className="error" role="alert">{error}</p>}
    </fieldset>
  );
}

export default TimePicker;
